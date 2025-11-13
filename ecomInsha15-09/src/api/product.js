

// utils/getProducts.js
export const allProduct = async () => {
  try {
    const res = await fetch("http://localhost:8080/user/show-product", {
      cache: "no-store", // optional (Next.js ke liye fresh data)
    });

    // fetch me json nikalna padta hai
    const data = await res.json();  

    return data;  // <-- agar backend direct array bhej raha hai to ye array return hoga
  } catch (error) {
    console.error("Fetch Error:", error);
    return [];
  }
};

  
export const getProductById = async (id) => {
  try {
    
    const res = await fetch(`http://localhost:8080/user/get-product-byid/${id}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
      cache: "no-store", 
    });

    const data = await res.json();

   
    if (!data || (Array.isArray(data) && data.length === 0)) {
      throw new Error(`No product found with ID: ${id}`);
    }

    return data; 
  } catch (error) {
    console.error("Error fetching product by ID:", error);

    
    return {
      error: true,
      message: error.message || "Something went wrong while fetching product",
    };
  }
};


   export const getProductByCategory = async (category,subCategory) => {
    const res = await fetch(`http://localhost:8080/admin/get-product-bycategory/${category}/${subCategory}`);
    const data = await res.json();
           
    const { subcatagories} = data.data[0];
    // console.log(subcatagories[0].Products);
    
    return subcatagories[0].Products;
  };

  
  