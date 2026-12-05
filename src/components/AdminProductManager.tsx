"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Product } from "@/types";

const productSchema = z.object({
  name: z.string().min(2, "Product name is required"),
  description: z.string().min(5, "Description must be at least 5 characters"),
  price: z.coerce.number().min(0.01, "Price must be greater than 0"),
  category: z.enum(["Electronics", "Clothing", "Accessories", "Home"]),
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
      price: 19.99,
      category: "Electronics",
      stock: 10,
      image: "/images/electronics.svg",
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
      category: product.category as ProductFormValues["category"],
      stock: product.stock,
      image: product.image,
    });
  }

  function cancelEdit() {
    setEditingId(null);
    reset({
      name: "",
      description: "",
      price: 19.99,
      category: "Electronics",
      stock: 10,
      image: "/images/electronics.svg",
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
        setStatusMessage("Product updated successfully!");
      } else {
        setProducts([result.product, ...products]);
        setStatusMessage("Product created successfully!");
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
      setStatusMessage("Product deleted successfully!");
    } catch {
      setErrorMessage("Network error while deleting product.");
    }
  }

  return (
    <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
      {/* Add / Edit Product Form */}
      <div className="h-fit rounded-2xl border border-gray-200 bg-white p-6 shadow-xs">
        <h2 className="text-lg font-bold text-gray-900">
          {editingId ? "Edit Product" : "Add New Product"}
        </h2>

        {errorMessage && (
          <div className="mt-3 rounded-lg bg-red-50 p-3 text-sm text-red-700">
            {errorMessage}
          </div>
        )}

        {statusMessage && (
          <div className="mt-3 rounded-lg bg-green-50 p-3 text-sm text-green-700">
            {statusMessage}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="mt-4 space-y-3">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Name
            </label>
            <input
              type="text"
              {...register("name")}
              className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
            />
            {errors.name && (
              <p className="mt-1 text-xs text-red-600">{errors.name.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Description
            </label>
            <textarea
              rows={3}
              {...register("description")}
              className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
            />
            {errors.description && (
              <p className="mt-1 text-xs text-red-600">
                {errors.description.message}
              </p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Price ($)
              </label>
              <input
                type="number"
                step="0.01"
                {...register("price")}
                className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
              />
              {errors.price && (
                <p className="mt-1 text-xs text-red-600">
                  {errors.price.message}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Stock
              </label>
              <input
                type="number"
                {...register("stock")}
                className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
              />
              {errors.stock && (
                <p className="mt-1 text-xs text-red-600">
                  {errors.stock.message}
                </p>
              )}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Category
            </label>
            <select
              {...register("category")}
              className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm"
            >
              <option value="Electronics">Electronics</option>
              <option value="Clothing">Clothing</option>
              <option value="Accessories">Accessories</option>
              <option value="Home">Home</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Image Path
            </label>
            <select
              {...register("image")}
              className="mt-1 w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm"
            >
              <option value="/images/electronics.svg">Electronics Image</option>
              <option value="/images/clothing.svg">Clothing Image</option>
              <option value="/images/accessories.svg">Accessories Image</option>
              <option value="/images/home.svg">Home Image</option>
            </select>
          </div>

          <div className="flex gap-2 pt-2">
            <button
              type="submit"
              disabled={isSaving}
              className="flex-1 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 disabled:bg-blue-300"
            >
              {isSaving
                ? "Saving..."
                : editingId
                  ? "Update Product"
                  : "Add Product"}
            </button>

            {editingId && (
              <button
                type="button"
                onClick={cancelEdit}
                className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100"
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Products Table */}
      <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-xs lg:col-span-2">
        <h2 className="text-lg font-bold text-gray-900">
          Manage Products ({products.length})
        </h2>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-gray-200 text-gray-600">
                <th className="py-2 pr-4 font-semibold">Name</th>
                <th className="py-2 pr-4 font-semibold">Category</th>
                <th className="py-2 pr-4 font-semibold">Price</th>
                <th className="py-2 pr-4 font-semibold">Stock</th>
                <th className="py-2 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product._id} className="border-b border-gray-100">
                  <td className="py-3 pr-4 font-medium text-gray-900">
                    {product.name}
                  </td>
                  <td className="py-3 pr-4 text-gray-600">
                    {product.category}
                  </td>
                  <td className="py-3 pr-4 text-gray-900">
                    ${product.price.toFixed(2)}
                  </td>
                  <td className="py-3 pr-4 text-gray-600">{product.stock}</td>
                  <td className="py-3">
                    <div className="flex gap-3">
                      <button
                        type="button"
                        onClick={() => startEdit(product)}
                        className="font-medium text-blue-600 hover:underline"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(product._id)}
                        className="font-medium text-red-600 hover:underline"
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
