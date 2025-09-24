"use client";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { getProductById } from "@/api/product";
import Image from "next/image";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState<any>(null);

  useEffect(() => {
    if (id) {
      (async () => {
        const data = await getProductById(id);
        setProduct(data[0]); // backend se array aa raha hai
      })();
    }
  }, [id]);

  if (!product) {
    return <h2 className="mt-10 mb-10 text-center text-gray-600">Loading product...</h2>;
  }

  return (
    <div className="max-w-2xl mx-auto mt-10 border rounded-lg shadow-lg p-6 bg-white">
      {/* Product Image */}
      <div className="w-full h-64 relative mb-4">
        <Image
          src={product.product_image}
          alt={product.name}
          fill
          className="object-contain rounded-lg"
        />
      </div>

      {/* Basic Info */}
      <h1 className="text-2xl font-bold mb-2">{product.name}</h1>
      <p className="text-gray-500 mb-2">{product.title}</p>
      <p className="text-gray-600 mb-2">Brand: {product.brand}</p>
      <p className="text-gray-600 mb-2">Weight: {product.weight}</p>
      <p className="text-gray-700 mb-4">{product.description}</p>
      <p className="text-xl font-semibold mb-6 text-green-600">₹ {product.price}</p>

      {/* Specifications */}
      {product.ProductSpecifications?.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lg font-semibold mb-3">Specifications:</h2>
          <ul className="space-y-2">
            {product.ProductSpecifications.map((spec: any) => (
              <li
                key={spec.spec_id}
                className="flex justify-between border-b pb-1 text-gray-700"
              >
                <span className="font-medium capitalize">{spec.key}</span>
                <span>{spec.value}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Buttons */}
      <div className="flex gap-4">
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
          Order
        </button>
        <button className="bg-gray-200 px-4 py-2 rounded-lg hover:bg-gray-300 transition">
          Add to Cart
        </button>
      </div>
    </div>
  );
}
