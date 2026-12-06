"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Product } from "@/types";
import { formatINR } from "@/lib/formatPrice";

const productSchema = z.object({
  name: z.string().min(2, "Product name is required"),
  description: z.string().min(5, "Description must be at least 5 characters"),
  price: z.coerce.number().min(1, "Price must be greater than 0"),
  category: z.enum(["Rings", "Necklaces", "Earrings", "Bracelets", "Sets"]),
  metal: z.enum(["Gold", "Platinum", "Rose Gold", "Silver"]),
  stone: z.enum(["Diamond", "Moissanite", "Pearl"]),
  stock: z.coerce.number().int().min(0, "Stock cannot be negative"),
  image: z.string().min(1, "Image path is required"),
});

type ProductFormValues = z.infer<typeof productSchema>;

interface AdminProductManagerProps {
  initialProducts: Product[];
}

export default function AdminProductManager({
  initialProducts,
}: AdminProductManagerProps) {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ProductFormValues>({
    resolver: zodResolver(productSchema) as never,
    defaultValues: {
      name: "",
      description: "",
      price: 79999,
      category: "Rings",
      metal: "Gold",
      stone: "Diamond",
      stock: 10,
      image: "/images/jewellery/solitaire-ring.jpg",
    },
  });

  function startEdit(product: Product) {
    setEditingId(product._id);
    setStatusMessage("");
    setErrorMessage("");
    reset({
      name: product.name,
      description: product.description,
      price: product.price,
      category: (product.category as ProductFormValues["category"]) || "Rings",
      metal: (product.metal as ProductFormValues["metal"]) || "Gold",
      stone: (product.stone as ProductFormValues["stone"]) || "Diamond",
      stock: product.stock,
      image: product.image,
    });
  }

  function cancelEdit() {
    setEditingId(null);
    reset({
      name: "",
      description: "",
      price: 79999,
      category: "Rings",
      metal: "Gold",
      stone: "Diamond",
      stock: 10,
      image: "/images/jewellery/solitaire-ring.jpg",
    });
  }

  async function onSubmit(data: ProductFormValues) {
    setIsSaving(true);
    setStatusMessage("");
    setErrorMessage("");

    try {
      const url = editingId ? `/api/products/${editingId}` : "/api/products";
      const method = editingId ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        setErrorMessage(result.error || "Failed to save product");
        setIsSaving(false);
        return;
      }

      if (editingId) {
        setProducts(
          products.map((item) =>
            item._id === editingId ? result.product : item
          )
        );
        setStatusMessage("Jewellery item updated successfully!");
      } else {
        setProducts([result.product, ...products]);
        setStatusMessage("Jewellery item added successfully!");
      }

      cancelEdit();
    } catch {
      setErrorMessage("Network error. Please try again.");
    } finally {
      setIsSaving(false);
    }
  }

  async function handleDelete(productId: string) {
    setStatusMessage("");
    setErrorMessage("");

    try {
      const response = await fetch(`/api/products/${productId}`, {
        method: "DELETE",
      });

      const result = await response.json();

      if (!response.ok) {
        setErrorMessage(result.error || "Failed to delete product");
        return;
      }

      setProducts(products.filter((item) => item._id !== productId));
      setStatusMessage("Jewellery item deleted.");
    } catch {
      setErrorMessage("Network error while deleting product.");
    }
  }

  return (
    <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
      {/* Add / Edit Product Form */}
      <div className="h-fit rounded-2xl border border-[#E8DDD0] bg-[#FDFBF7] p-6 shadow-xs">
        <h2 className="font-serif-luxury text-xl font-semibold text-[#2C221E]">
          {editingId ? "Edit Jewellery Piece" : "Add New Piece"}
        </h2>

        {errorMessage && (
          <div className="mt-3 rounded-xl bg-red-50 p-3 text-sm text-red-700">
            {errorMessage}
          </div>
        )}

        {statusMessage && (
          <div className="mt-3 rounded-xl bg-green-50 p-3 text-sm text-green-700">
            {statusMessage}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="mt-4 space-y-3">
          <div>
            <label className="block text-xs font-semibold text-[#4A3B32]">
              Name
            </label>
            <input
              type="text"
              {...register("name")}
              className="mt-1 w-full rounded-xl border border-[#D8CBB8] bg-white px-3 py-2 text-sm text-[#2C221E]"
            />
            {errors.name && (
              <p className="mt-1 text-xs text-red-600">{errors.name.message}</p>
            )}
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#4A3B32]">
              Description
            </label>
            <textarea
              rows={3}
              {...register("description")}
              className="mt-1 w-full rounded-xl border border-[#D8CBB8] bg-white px-3 py-2 text-sm text-[#2C221E]"
            />
            {errors.description && (
              <p className="mt-1 text-xs text-red-600">
                {errors.description.message}
              </p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#4A3B32]">
                Price (₹)
              </label>
              <input
                type="number"
                {...register("price")}
                className="mt-1 w-full rounded-xl border border-[#D8CBB8] bg-white px-3 py-2 text-sm text-[#2C221E]"
              />
              {errors.price && (
                <p className="mt-1 text-xs text-red-600">
                  {errors.price.message}
                </p>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#4A3B32]">
                Stock
              </label>
              <input
                type="number"
                {...register("stock")}
                className="mt-1 w-full rounded-xl border border-[#D8CBB8] bg-white px-3 py-2 text-sm text-[#2C221E]"
              />
              {errors.stock && (
                <p className="mt-1 text-xs text-red-600">
                  {errors.stock.message}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#4A3B32]">
                Category
              </label>
              <select
                {...register("category")}
                className="mt-1 w-full rounded-xl border border-[#D8CBB8] bg-white px-3 py-2 text-sm text-[#2C221E]"
              >
                <option value="Rings">Rings</option>
                <option value="Necklaces">Necklaces</option>
                <option value="Earrings">Earrings</option>
                <option value="Bracelets">Bracelets</option>
                <option value="Sets">Sets</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#4A3B32]">
                Metal
              </label>
              <select
                {...register("metal")}
                className="mt-1 w-full rounded-xl border border-[#D8CBB8] bg-white px-3 py-2 text-sm text-[#2C221E]"
              >
                <option value="Gold">Gold</option>
                <option value="Platinum">Platinum</option>
                <option value="Rose Gold">Rose Gold</option>
                <option value="Silver">Silver</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#4A3B32]">
                Stone
              </label>
              <select
                {...register("stone")}
                className="mt-1 w-full rounded-xl border border-[#D8CBB8] bg-white px-3 py-2 text-sm text-[#2C221E]"
              >
                <option value="Diamond">Diamond</option>
                <option value="Moissanite">Moissanite</option>
                <option value="Pearl">Pearl</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#4A3B32]">
                Image
              </label>
              <select
                {...register("image")}
                className="mt-1 w-full rounded-xl border border-[#D8CBB8] bg-white px-3 py-2 text-sm text-[#2C221E]"
              >
                <option value="/images/jewellery/solitaire-ring.jpg">
                  Solitaire Ring
                </option>
                <option value="/images/jewellery/pearl-drop-earrings.jpg">
                  Pearl Earrings
                </option>
                <option value="/images/jewellery/gold-tennis-bracelet.jpg">
                  Gold Bracelet
                </option>
                <option value="/images/jewellery/teardrop-pendant.jpg">
                  Teardrop Pendant
                </option>
                <option value="/images/jewellery/halo-diamond-ring.jpg">
                  Halo Ring
                </option>
              </select>
            </div>
          </div>

          <div className="flex gap-2 pt-2">
            <button
              type="submit"
              disabled={isSaving}
              className="flex-1 rounded-xl bg-[#6E4E37] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#593D2A] disabled:bg-[#C6B4A4]"
            >
              {isSaving
                ? "Saving..."
                : editingId
                  ? "Update Piece"
                  : "Add Piece"}
            </button>

            {editingId && (
              <button
                type="button"
                onClick={cancelEdit}
                className="rounded-xl border border-[#D8CBB8] bg-white px-4 py-2.5 text-sm font-medium text-[#4A3B32]"
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Products Table */}
      <div className="rounded-2xl border border-[#E8DDD0] bg-[#FDFBF7] p-6 shadow-xs lg:col-span-2">
        <h2 className="font-serif-luxury text-xl font-semibold text-[#2C221E]">
          Manage Jewellery ({products.length})
        </h2>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-[#E8DDD0] text-[#7A6A5E]">
                <th className="py-2 pr-4 font-semibold">Name</th>
                <th className="py-2 pr-4 font-semibold">Category</th>
                <th className="py-2 pr-4 font-semibold">Price</th>
                <th className="py-2 pr-4 font-semibold">Stock</th>
                <th className="py-2 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product._id} className="border-b border-[#F2E9DD]">
                  <td className="py-3 pr-4 font-medium text-[#2C221E]">
                    {product.name}
                  </td>
                  <td className="py-3 pr-4 text-[#6B5B50]">
                    {product.category}
                  </td>
                  <td className="py-3 pr-4 text-[#2C221E]">
                    {formatINR(product.price)}
                  </td>
                  <td className="py-3 pr-4 text-[#6B5B50]">{product.stock}</td>
                  <td className="py-3">
                    <div className="flex gap-3">
                      <button
                        type="button"
                        onClick={() => startEdit(product)}
                        className="font-medium text-[#6E4E37] hover:underline"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(product._id)}
                        className="font-medium text-red-700 hover:underline"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
