"use client";

import { useState } from "react";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { collection, addDoc } from "firebase/firestore";
import { storage, db } from "@/firebaseConfig"; // Import from firebaseConfig.ts

const ProductUploadForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    categories: "",
    keywords: "",
  });
  const [images, setImages] = useState<File[]>([]);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Handle text input changes
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Handle image selection
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setImages(Array.from(e.target.files));
    }
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setUploading(true);

    try {
      // Validate required fields
      if (!formData.name || !formData.description || !formData.price || !formData.categories || !images.length) {
        throw new Error("Please fill in all required fields and select at least one image.");
      }

      // Upload images to Firebase Storage
      const imageUrls: string[] = [];
      for (const image of images) {
        const imageRef = ref(storage, `products/${Date.now()}_${image.name}`);
        await uploadBytes(imageRef, image);
        const url = await getDownloadURL(imageRef);
        imageUrls.push(url);
      }

      // Prepare product data
      const productData = {
        name: formData.name,
        description: formData.description,
        price: parseFloat(formData.price),
        categories: formData.categories.split(",").map((cat) => cat.trim().toLowerCase()),
        keywords: formData.keywords
          .split(",")
          .map((kw) => kw.trim().toLowerCase())
          .filter((kw) => kw),
        image: imageUrls[0], // Primary image (first uploaded)
        images: imageUrls, // All images
        createdAt: new Date().toISOString(),
      };

      // Save to Firestore with detailed error handling
      try {
        const docRef = await addDoc(collection(db, "products"), productData);
        console.log("Document written with ID: ", docRef.id);
      } catch (firestoreError: any) {
        console.error("Firestore write error:", {
          code: firestoreError.code,
          message: firestoreError.message,
          details: firestoreError.details,
        });
        throw new Error(
          `Failed to save to Firestore: ${firestoreError.message} (Code: ${firestoreError.code || "unknown"})`
        );
      }

      setSuccess("Product uploaded successfully!");
      setFormData({ name: "", description: "", price: "", categories: "", keywords: "" });
      setImages([]);
    } catch (err: any) {
      console.error("Upload error:", {
        message: err.message,
        stack: err.stack,
      });
      setError(err.message || "Failed to upload product.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-4 sm:p-6 bg-white rounded-lg shadow-lg">
      <h2 className="text-2xl font-semibold text-gray-800 mb-4">Upload Product</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700">
            Product Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            className="mt-1 w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
            placeholder="e.g., Wireless Headphones"
            required
          />
        </div>

        <div>
          <label htmlFor="description" className="block text-sm font-medium text-gray-700">
            Description
          </label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleInputChange}
            className="mt-1 w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
            placeholder="e.g., High-quality wireless headphones with noise cancellation."
            rows={4}
            required
          />
        </div>

        <div>
          <label htmlFor="price" className="block text-sm font-medium text-gray-700">
            Price ($)
          </label>
          <input
            type="number"
            id="price"
            name="price"
            value={formData.price}
            onChange={handleInputChange}
            className="mt-1 w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
            placeholder="e.g., 99.99"
            step="0.01"
            required
          />
        </div>

        <div>
          <label htmlFor="categories" className="block text-sm font-medium text-gray-700">
            Categories (comma-separated)
          </label>
          <input
            type="text"
            id="categories"
            name="categories"
            value={formData.categories}
            onChange={handleInputChange}
            className="mt-1 w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
            placeholder="e.g., electronics, headphones, wireless"
            required
          />
        </div>

        <div>
          <label htmlFor="keywords" className="block text-sm font-medium text-gray-700">
            Keywords (comma-separated, optional)
          </label>
          <input
            type="text"
            id="keywords"
            name="keywords"
            value={formData.keywords}
            onChange={handleInputChange}
            className="mt-1 w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
            placeholder="e.g., bluetooth, noise-canceling, audio"
          />
        </div>

        <div>
          <label htmlFor="images" className="block text-sm font-medium text-gray-700">
            Product Images
          </label>
          <input
            type="file"
            id="images"
            name="images"
            accept="image/*"
            multiple
            onChange={handleImageChange}
            className="mt-1 w-full p-2 border border-gray-300 rounded-md"
            required
          />
          {images.length > 0 && (
            <div className="mt-2 text-sm text-gray-600">
              {images.length} image(s) selected
            </div>
          )}
        </div>

        {error && <p className="text-red-500 text-sm">{error}</p>}
        {success && <p className="text-green-500 text-sm">{success}</p>}

        <button
          type="submit"
          disabled={uploading}
          className="w-full py-2 px-4 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-gray-400 transition-colors"
        >
          {uploading ? "Uploading..." : "Upload Product"}
        </button>
      </form>
    </div>
  );
};

export default ProductUploadForm;