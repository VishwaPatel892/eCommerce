import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/lib/auth";
import { connectToDatabase } from "@/lib/mongodb";
import OrderModel from "@/models/Order";

// Zod schema to validate checkout order input
const createOrderSchema = z.object({
  items: z
    .array(
      z.object({
        productId: z.string().min(1),
        name: z.string().min(1),
        price: z.number().nonnegative(),
        image: z.string().optional(),
        quantity: z.number().int().min(1),
      })
    )
    .min(1, "Cart cannot be empty"),
  shippingAddress: z.object({
    fullName: z.string().min(2, "Full name is required"),
    address: z.string().min(5, "Street address is required"),
    city: z.string().min(2, "City is required"),
    postalCode: z.string().min(3, "Postal code is required"),
    phone: z.string().min(7, "Phone number is required"),
  }),
  paymentMethod: z.enum(["Cash on Delivery", "Card (Demo)"]),
});

// GET /api/orders
// Returns all orders placed by the currently logged-in user.
export async function GET() {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectToDatabase();
    const orders = await OrderModel.find({ userId: session.user.id }).sort({
      createdAt: -1,
    });

    return NextResponse.json({ orders }, { status: 200 });
  } catch (error) {
    console.error("Error fetching orders:", error);
    return NextResponse.json(
      { error: "Failed to fetch orders" },
      { status: 500 }
    );
  }
}

// POST /api/orders
// Places a new order for the currently logged-in user.
export async function POST(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json(
        { error: "Please login before placing an order" },
        { status: 401 }
      );
    }

    const body = await request.json();
    const parsed = createOrderSchema.safeParse(body);

    if (!parsed.success) {
      const firstError =
        parsed.error.issues[0]?.message || "Invalid order data";
      return NextResponse.json({ error: firstError }, { status: 400 });
    }

    const { items, shippingAddress, paymentMethod } = parsed.data;

    // Calculate totalAmount on the server for security
    const totalAmount = items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    await connectToDatabase();

    const newOrder = await OrderModel.create({
      userId: session.user.id,
      items,
      shippingAddress,
      paymentMethod,
      totalAmount: Number(totalAmount.toFixed(2)),
      status: "Pending",
    });

    return NextResponse.json({ order: newOrder }, { status: 201 });
  } catch (error) {
    console.error("Error creating order:", error);
    return NextResponse.json(
      { error: "Failed to place order" },
      { status: 500 }
    );
  }
}
