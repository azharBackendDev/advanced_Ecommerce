'use client';

import { useParams } from 'next/navigation';
import { useState, useEffect } from 'react';

// Mock product data structure with nested categories
const MOCK_PRODUCTS = [
  // Electronics Category
  {
    id: 1,
    name: 'Smart TV',
    categories: ['electronics', 'home-electronics', 'televisions'],
    price: 899.99,
    image: '/products/tv-1.jpg',
    description: 'Ultra HD Smart TV with AI features'
  },
  {
    id: 2,
    name: 'Laptop Pro',
    categories: ['electronics', 'computers', 'laptops'],
    price: 1299.99,
    image: '/products/laptop-1.jpg',
    description: 'Professional grade laptop'
  },
  // Clothing Category
  {
    id: 3,
    name: 'Men\'s Casual Shirt',
    categories: ['clothing', 'mens', 'shirts'],
    price: 49.99,
    image: '/products/shirt-1.jpg',
    description: 'Comfortable casual shirt for men'
  },
  {
    id: 4,
    name: 'Women\'s Summer Dress',
    categories: ['clothing', 'womens', 'dresses'],
    price: 79.99,
    image: '/products/dress-1.jpg',
    description: 'Elegant summer dress'
  }
];

// Category structure with subcategories
const CATEGORY_STRUCTURE = {
  electronics: {
    displayName: 'Electronics',
    subcategories: {
      'home-electronics': {
        displayName: 'Home Electronics',
        subcategories: {
          televisions: { displayName: 'Televisions' },
          'audio-systems': { displayName: 'Audio Systems' }
        }
      },
      computers: {
        displayName: 'Computers',
        subcategories: {
          laptops: { displayName: 'Laptops' },
          desktops: { displayName: 'Desktops' }
        }
      }
    }
  },
  clothing: {
    displayName: 'Clothing',
    subcategories: {
      mens: {
        displayName: 'Men\'s Clothing',
        subcategories: {
          shirts: { displayName: 'Shirts' },
          pants: { displayName: 'Pants' },
          suits: { displayName: 'Suits' }
        }
      },
      womens: {
        displayName: 'Women\'s Clothing',
        subcategories: {
          dresses: { displayName: 'Dresses' },
          tops: { displayName: 'Tops' },
          skirts: { displayName: 'Skirts' }
        }
      }
    }
  }
};

const CategoryPage = () => {
  const params = useParams();
  const categoryPath = (params.category as string[]) || [];
  const [products, setProducts] = useState(MOCK_PRODUCTS);
  const [loading, setLoading] = useState(true);
  const [currentCategory, setCurrentCategory] = useState<any>(CATEGORY_STRUCTURE);
  const [breadcrumbs, setBreadcrumbs] = useState<Array<{ name: string; path: string }>>([]);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Filter products based on category path
        const filteredProducts = MOCK_PRODUCTS.filter(product =>
          categoryPath.every((cat, index) => product.categories[index] === cat)
        );
        
        setProducts(filteredProducts);

        // Update breadcrumbs and current category
        let current = CATEGORY_STRUCTURE;
        const newBreadcrumbs = [{ name: 'Home', path: '/' }];
        let path = '';

        for (const cat of categoryPath) {
          if (current[cat]) {
            path += `/${cat}`;
            newBreadcrumbs.push({
              name: current[cat].displayName,
              path: path
            });
            current = current[cat].subcategories || {};
          }
        }

        setBreadcrumbs(newBreadcrumbs);
        setCurrentCategory(current);
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [categoryPath]);

  if (loading) {
    return (
      <div className="container mx-auto p-4">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {[...Array(8)].map((_, index) => (
            <div key={index} className="animate-pulse">
              <div className="bg-gray-200 h-48 rounded-lg mb-2"></div>
              <div className="bg-gray-200 h-4 rounded w-3/4 mb-2"></div>
              <div className="bg-gray-200 h-4 rounded w-1/2"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4">
      {/* Breadcrumb Navigation */}
      <nav className="flex mb-4 text-sm">
        {breadcrumbs.map((crumb, index) => (
          <div key={crumb.path} className="flex items-center">
            {index > 0 && <span className="mx-2 text-gray-500">/</span>}
            <a
              href={crumb.path}
              className="text-blue-600 hover:text-blue-800 transition-colors"
            >
              {crumb.name}
            </a>
          </div>
        ))}
      </nav>

      {/* Subcategories */}
      {Object.keys(currentCategory).length > 0 && (
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-4">Categories</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {Object.entries(currentCategory).map(([key, value]: [string, any]) => (
              <a
                key={key}
                href={`${categoryPath.length ? `/${categoryPath.join('/')}` : ''}/${key}`}
                className="p-4 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow"
              >
                <h3 className="text-lg font-medium">{value.displayName}</h3>
              </a>
            ))}
          </div>
        </div>
      )}

      {/* Products Grid */}
      {products.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300"
            >
              <div className="relative pb-[100%]">
                <img
                  src={product.image}
                  alt={product.name}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </div>
              <div className="p-4">
                <h3 className="text-lg font-semibold mb-2">{product.name}</h3>
                <p className="text-gray-600 mb-2">{product.description}</p>
                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold">${product.price}</span>
                  <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-300">
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-8">
          <p className="text-gray-600 text-lg">
            No products found in this category
          </p>
        </div>
      )}
    </div>
  );
};

export default CategoryPage;