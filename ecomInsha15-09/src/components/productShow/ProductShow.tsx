// app/products/page.jsx
import Link from "next/link";
import Image from "next/image";
import { allProduct } from "@/api/product";

const Products = async () => {
  const products = await allProduct();

  // console.log("products:", products); // ab yaha array aana chahiye

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 p-6">
      {products.map((item:any) => (
        <Link
          key={item.product_id}
          href={`/products/${item.product_id}`}
          className="border rounded-xl shadow-md p-4 hover:shadow-lg transition"
        >
          <div className="w-full h-48 relative mb-4">
            <Image
              src={item.product_image}
              alt={item.name}
              fill
              className="object-contain rounded-lg"
            />
          </div>
          <h2 className="text-lg font-semibold">{item.name}</h2>
          <h3>{item.product_id}</h3>
          <p className="text-gray-600">₹ {item.price}</p>
         
        </Link>
      ))}
    </div>
  );
};

export default Products;
