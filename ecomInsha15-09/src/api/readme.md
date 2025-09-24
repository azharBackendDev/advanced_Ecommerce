

@##-------->>>>>>>>>>   allProduct()   <<<<<<<<----------

Fetches all available products from the backend.

Parameters:None

Returns:

An array of product objects

Each product object contains basic details (id, name, brand, etc.)

Example Response:

[
  {
    "product_id": 1,
    "brand": "Apple",
    "title": "M1 MacBook Pro",
    "name": "MacBook Pro 13",
    "price": 120000,
    "description": "Powerful laptop with M1 chip.",
    "product_image": "https://example.com/macbook.png",
    "weight": "1.4kg",
    "createdAt": "2025-09-20T05:48:39.867Z",
    "updatedAt": "2025-09-20T05:48:39.867Z",
    "subcategory_id": 2
  }
]


<<<<<<<<<<<<<<----------        --------->>>>>>>>>>>>>>

2. getProductById(id)

Fetches a single product by its ID, including specifications.

Parameters:--->id (Number | String) → Product ID

Returns:

An array with one product object

The product object includes ProductSpecifications

Example Response:

[
  {
    "product_id": 4,
    "brand": "Oppo",
    "title": "ram 12 | 128gb storage",
    "name": "Oppo Reno 2",
    "price": 25000,
    "description": "this is the best phone i have seen ever.",
    "product_image": "https://example.com/oppo.png",
    "weight": "550g",
    "createdAt": "2025-09-20T05:48:39.867Z",
    "updatedAt": "2025-09-20T05:48:39.867Z",
    "subcategory_id": 1,
    "ProductSpecifications": [
      { "spec_id": 7, "key": "color", "value": "blue" },
      { "spec_id": 8, "key": "ram", "value": "12gb" },
      { "spec_id": 9, "key": "processor", "value": "octa-core" },
      { "spec_id": 10, "key": "battery", "value": "6000mah" }
    ]
  }
]


Error Case:
If product not found, returns:

{
  "error": true,
  "message": "No product found with ID: 10"
}