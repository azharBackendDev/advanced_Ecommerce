export const MOCK_PRODUCTS = [
    // Electronics Category
    {
      id: 1,
      name: "Samsung Galaxy S23 Ultra",
      categories: ["electronics", "mobile-devices", "smartphones"],
      price: 1199.99,
      image: "/products/samsung-s23.jpg",
      description: "Latest flagship smartphone with advanced camera system and S Pen",
    },
    {
      id: 2,
      name: "iPhone 14 Pro Max",
      categories: ["electronics", "mobile-devices", "smartphones"],
      price: 1099.99,
      image: "/products/iphone-14.jpg",
      description: "Premium iPhone with Dynamic Island and ProMotion display",
    },
    {
      id: 3,
      name: "Google Pixel 7 Pro",
      categories: ["electronics", "mobile-devices", "smartphones"],
      price: 899.99,
      image: "/products/pixel-7.jpg",
      description: "Google's flagship phone with advanced AI features",
    },
    {
      id: 4,
      name: "Smart TV",
      categories: ["electronics", "home-electronics", "televisions"],
      price: 899.99,
      image: "/products/tv-1.jpg",
      description: "Ultra HD Smart TV with AI features",
    },
    {
      id: 5,
      name: "Laptop Pro",
      categories: ["electronics", "computers", "laptops"],
      price: 1299.99,
      image: "/products/laptop-1.jpg",
      description: "Professional grade laptop",
    },
    // Clothing Category
    {
      id: 3,
      name: "Men's Casual Shirt",
      categories: ["clothing", "mens", "shirts"],
      price: 49.99,
      image: "/products/shirt-1.jpg",
      description: "Comfortable casual shirt for men",
    },
    {
      id: 4,
      name: "Women's Summer Dress",
      categories: ["clothing", "womens", "dresses"],
      price: 79.99,
      image: "/products/dress-1.jpg",
      description: "Elegant summer dress",
    },
  ];
  

  export const CATEGORY_STRUCTURE = {
    electronics: {
      displayName: "Electronics",
      subcategories: {
        "mobile-devices": {
          displayName: "Mobile Devices",
          subcategories: {
            smartphones: { displayName: "Smartphones" },
            tablets: { displayName: "Tablets" },
            accessories: { displayName: "Mobile Accessories" },
          },
        },
        "home-electronics": {
          displayName: "Home Electronics",
          subcategories: {
            televisions: { displayName: "Televisions" },
            "audio-systems": { displayName: "Audio Systems" },
          },
        },
        computers: {
          displayName: "Computers",
          subcategories: {
            laptops: { displayName: "Laptops" },
            desktops: { displayName: "Desktops" },
          },
        },
      },
    },
    clothing: {
      displayName: "Clothing",
      subcategories: {
        mens: {
          displayName: "Men's Clothing",
          subcategories: {
            shirts: { displayName: "Shirts" },
            pants: { displayName: "Pants" },
            suits: { displayName: "Suits" },
          },
        },
        womens: {
          displayName: "Women's Clothing",
          subcategories: {
            dresses: { displayName: "Dresses" },
            tops: { displayName: "Tops" },
            skirts: { displayName: "Skirts" },
          },
        },
      },
    },
  };
  