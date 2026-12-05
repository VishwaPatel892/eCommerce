import Image from "next/image";
import Link from "next/link";
import { Product } from "@/types";

interface ProductCardProps {
  product: Product;
}

// Reusable card component to display a single product in a grid.
export default function ProductCard({ product }: ProductCardProps) {
  const isInStock = product.stock > 0;

  return (
    <div className="flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-xs transition-shadow hover:shadow-md">
      <Link href={`/products/${product._id}`} className="block bg-gray-100">
        <Image
          src={product.image}
          alt={product.name}
          width={400}
          height={300}
          className="h-48 w-full object-cover"
        />
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-medium text-blue-700">
            {product.category}
          </span>

          <span
            className={
              isInStock
                ? "text-xs font-medium text-green-600"
                : "text-xs font-medium text-red-600"
            }
          >
            {isInStock ? "In Stock" : "Out of Stock"}
          </span>
        </div>

        <Link
          href={`/products/${product._id}`}
          className="mt-2 text-base font-semibold text-gray-900 hover:text-blue-600"
        >
          {product.name}
        </Link>

        <p className="mt-1 line-clamp-2 text-sm text-gray-600">
          {product.description}
        </p>

        <div className="mt-auto flex items-center justify-between pt-4">
          <span className="text-lg font-bold text-gray-900">
            ${product.price.toFixed(2)}
          </span>

          <Link
            href={`/products/${product._id}`}
            className="rounded-lg bg-blue-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-blue-700"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
}
