import React from 'react';
import Link from 'next/link';

const BrandDirectory: React.FC = () => {
  // Helper function to render clickable keywords
  const renderKeywords = (keywords: string[], category: string) => {
    return keywords.map((keyword, index) => (
      <span key={index}>
        <Link
          href={`/products/${category}/${keyword.toLowerCase().replace(/\s+/g, '-')}`}
          className="text-blue-600 hover:underline"
        >
          {keyword}
        </Link>
        {index < keywords.length - 1 && ' | '}
      </span>
    ));
  };

  return (
    <div className="p-6 max-w-8xl mx-auto font-sans text-black">
      {/* Header Section */}
      <h1 className="text-2xl font-bold mb-6">Top Stories: ShopHere Directory</h1>

      {/* Section 1: Most Searched */}
      <section className="mb-8">
        <h2 className="text-lg font-bold mb-2">MOST SEARCHED FOR ON SHOPHERE</h2>
        <p className="text-sm">
          {renderKeywords(
            [
              'ShopHere Deals',
              'Electronics Sale',
              'Fashion Finds',
              'Home Essentials',
              'Smart Gadgets',
              'Beauty Products',
              'Kids Toys',
              'Sports Gear',
              'Books Online',
              'Grocery Deals',
              'ShopHere Prime Membership',
              'ShopHere Mobile App',
            ],
            'most-searched'
          )}
        </p>
      </section>

      {/* Section 2: Electronics */}
      <section className="mb-8">
        <h2 className="text-lg font-bold mb-2">ELECTRONICS</h2>
        <p className="text-sm">
          {renderKeywords(
            [
              'Smartphones',
              'Laptops',
              'Tablets',
              'Smart Watches',
              'Headphones',
              'Speakers',
              'Cameras',
              'Gaming Consoles',
              'Chargers',
              'Cables',
              'Power Banks',
              'ShopHere Tech Accessories',
            ],
            'electronics'
          )}
        </p>
      </section>

      {/* Section 3: Fashion */}
      <section className="mb-8">
        <h2 className="text-lg font-bold mb-2">FASHION</h2>
        <p className="text-sm">
          {renderKeywords(
            [
              'Men’s Clothing',
              'Women’s Clothing',
              'Kids’ Fashion',
              'Footwear',
              'Accessories',
              'Jewelry',
              'Watches',
              'Sunglasses',
              'Bags',
              'ShopHere Style Collection',
            ],
            'fashion'
          )}
        </p>
      </section>

      {/* Section 4: Home Essentials */}
      <section className="mb-8">
        <h2 className="text-lg font-bold mb-2">HOME ESSENTIALS</h2>
        <p className="text-sm">
          {renderKeywords(
            [
              'Furniture',
              'Bedding',
              'Kitchen Appliances',
              'Decor Items',
              'Lighting',
              'Storage Solutions',
              'Curtains',
              'Rugs',
              'ShopHere Home Deals',
            ],
            'home-essentials'
          )}
        </p>
      </section>

      {/* Section 5: ShopHere Services */}
      <section className="mb-8">
        <h2 className="text-lg font-bold mb-2">SHOPHERE SERVICES</h2>
        <p className="text-sm">
          {renderKeywords(
            [
              'ShopHere Membership',
              'Fast Delivery',
              'Easy Returns',
              'Customer Support',
              'ShopHere Wallet',
              'Installment Plans',
              'Gift Cards',
              'ShopHere Rewards',
            ],
            'services'
          )}
        </p>
      </section>

      {/* Section 6: About ShopHere */}
      <section className="mb-8">
        <h2 className="text-lg font-bold mb-2">ABOUT SHOPHERE</h2>
        <p className="text-sm">
          Welcome to ShopHere, your trusted online marketplace! We offer a wide range of products, from electronics to fashion,
          home essentials to groceries, all at unbeatable prices. Enjoy seamless shopping with fast delivery and excellent customer service.
        </p>
      </section>
    </div>
  );
};

export default BrandDirectory;