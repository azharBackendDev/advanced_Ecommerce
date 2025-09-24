"use client";
import React, { useEffect, useState } from "react";
import ScrollRow from "./ScrollRow";
import { getProductByCategory } from "@/api/product";

interface Category {
  id: number;
  name: string;
  image: string;
  subcategories?: string[];
}

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  category?: string;
}

const categories: Category[] = [
  {
    id: 1,
    name: "Women",
    image:
      "https://rukminim2.flixcart.com/www/128/128/promos/27/05/2024/16d096e4-3425-4e2e-9781-6fb1ece1f3d7.jpg?q=60",
    subcategories: ["Sarees", "Party Wear", "Tops", "Dresses", "Shoes"],
  },
  {
    id: 2,
    name: "Men",
    image:
      "https://rukminim2.flixcart.com/www/128/128/promos/27/05/2024/9cd2872b-11ac-488d-ab4b-7d65d98b4c74.jpg?q=60",
    subcategories: ["Shirts", "Jeans", "T-Shirts", "Shoes", "Watches"],
  },
  {
    id: 3,
    name: "Kid",
    image:
      "https://rukminim2.flixcart.com/www/128/128/promos/27/05/2024/3ada2633-c930-4df4-8cc8-f21a9a4d54d1.jpg?q=60",
    subcategories: ["Toys", "Clothes", "Shoes", "School Supplies"],
  },
  {
    id: 4,
    name: "Footwear",
    image:
      "https://rukminim2.flixcart.com/www/128/128/promos/27/05/2024/da193762-44de-4814-baf8-bfaf961e2430.jpg?q=60",
    subcategories: ["Men Shoes", "Women Shoes", "Sandals", "Sports Shoes"],
  },
  {
    id: 5,
    name: "Beauty & Wellness",
    image:
      "https://rukminim2.flixcart.com/www/128/128/promos/09/07/2024/f13ffe75-154c-4162-866b-ffb6e54ee94c.jpg?q=60",
    subcategories: ["Makeup", "Skincare", "Haircare", "Fragrances"],
  },
  {
    id: 6,
    name: "Accessories",
    image:
      "https://rukminim2.flixcart.com/www/128/128/promos/09/07/2024/47710dbe-a3b2-4b4a-8862-9b4ec185ac11.jpg?q=60",
    subcategories: ["Bags", "Belts", "Sunglasses", "Wallets", "Jewelry"],
  },
  {
    id: 7,
    name: "Home Decor",
    image:
      "https://rukminim2.flixcart.com/www/128/128/promos/27/05/2024/740c4a58-75f0-43cf-8d97-8c86f37644a2.jpg?q=60",
    subcategories: ["Wall Art", "Clocks", "Lamps", "Showpieces"],
  },
  {
    id: 8,
    name: "Home Furnishing",
    image:
      "https://rukminim2.flixcart.com/www/128/128/promos/27/05/2024/86e54f01-0183-4573-9a36-1182ccfcf27e.jpg?q=60",
    subcategories: ["Bedsheets", "Curtains", "Cushions", "Blankets"],
  },
  {
    id: 9,
    name: "Kitchen",
    image:
      "https://rukminim2.flixcart.com/www/128/128/promos/09/07/2024/4ace4a0f-53b2-4f2a-b5bf-da65d7fe3263.jpg?q=60",
    subcategories: ["Cookware", "Storage", "Dinner Sets", "Appliances"],
  },
  {
    id: 10,
    name: "Electronics",
    image:
      "https://rukminim2.flixcart.com/www/128/128/promos/09/07/2024/47710dbe-a3b2-4b4a-8862-9b4ec185ac11.jpg?q=60",
    subcategories: ["Mobiles", "Laptops", "Headphones", "Cameras"],
  },
  {
    id: 11,
    name: "Furniture",
    image:
      "https://rukminim2.flixcart.com/www/128/128/promos/27/05/2024/740c4a58-75f0-43cf-8d97-8c86f37644a2.jpg?q=60",
    subcategories: ["Beds", "Sofas", "Tables", "Chairs"],
  },
  {
    id: 12,
    name: "Books & Media",
    image:
      "https://rukminim2.flixcart.com/www/128/128/promos/27/05/2024/86e54f01-0183-4573-9a36-1182ccfcf27e.jpg?q=60",
    subcategories: ["Fiction", "Non-Fiction", "Comics", "Educational"],
  },
];

const CategoryList: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedSubcategory, setSelectedSubcategory] = useState<string | null>(
    null
  );
  const [products, setProducts] = useState<Product[]>([]);
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

 const handleSubcategoryClick = async (category: string, subcategory: string) => {
  setSelectedCategory(category);
  setSelectedSubcategory(subcategory);

  try {
    const response = await getProductByCategory(category, subcategory);

    console.log("API Response:", response); // Debugging

    // Agar response array hai
    const data = Array.isArray(response) ? response : response.Products || [];

    const mappedProducts: Product[] = data.map((p: any) => ({
      id: p.product_id,
      name: p.name,
      price: p.price,
      image: p.product_image,
      category: category,
    }));

    setProducts(mappedProducts);
  } catch (error) {
    console.error("Error fetching products:", error);
    setProducts([]);
  }
};



  return (
    <div className="w-full px-4 pt-7 py-2 bg-white relative">
      {/* Category Row */}
      <div className="hidden md:block">
        <ScrollRow
          categories={categories}
          itemWidth={110}
          onCategoryClick={(categoryName) => setHoveredCategory(categoryName)}
        />
      </div>
      <div className="md:hidden">
        <ScrollRow
          categories={categories}
          itemWidth={88}
          onCategoryClick={(categoryName) =>
            setHoveredCategory(
              hoveredCategory === categoryName ? null : categoryName
            )
          }
        />
      </div>

      {/* Subcategories Dropdown */}
      {hoveredCategory && (
        <div className="absolute left-0 right-0 bg-white shadow-lg border-t py-4 z-50">
          <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 px-4">
            {categories
              .find((cat) => cat.name === hoveredCategory)
              ?.subcategories?.map((sub) => (
                <button
                  key={sub}
                  onClick={() => handleSubcategoryClick(hoveredCategory, sub)}
                  className="px-4 py-2 rounded border hover:bg-gray-100 transition"
                >
                  {sub}
                </button>
              ))}
          </div>
        </div>
      )}

      {/* Products Section */}
      {selectedSubcategory && (
        <div className="mt-28 md:mt-12">
          <h2 className="text-xl font-semibold mb-4">
            Products in {selectedCategory} / {selectedSubcategory}
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {products.length > 0 ? (
              products.map((product) => (
                <div
                  key={product.id}
                  className="border p-3 rounded shadow hover:shadow-lg transition"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-40 object-cover mb-2"
                  />
                  <h3 className="font-medium">{product.name}</h3>
                  <p className="text-gray-600">₹{product.price}</p>
                </div>
              ))
            ) : (
              <p className="col-span-full text-center text-gray-500">
                No products found
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default CategoryList;
