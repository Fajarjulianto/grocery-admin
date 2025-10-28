"use client";

import { useState, ChangeEvent, FormEvent } from "react";

interface FormData {
  productName: string;
  productDescription: string;
  category: string;
  productPrice: number | "";
  stock: number | "";
  sku: string;
}

const ImageUploadSlot = () => (
  <div className="flex items-center justify-center w-full">
    <label
      htmlFor="dropzone-file"
      className="flex flex-col items-center justify-center w-full h-28 border-2 border-gray-600 border-dashed rounded-lg cursor-pointer bg-gray-700 hover:bg-gray-600"
    >
      <div className="flex flex-col items-center justify-center pt-5 pb-6">
        <svg
          className="w-8 h-8 mb-2 text-gray-400"
          aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 20 16"
        >
          <path
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2"
          />
        </svg>
        <p className="text-sm text-gray-400">Upload</p>
      </div>
      <input id="dropzone-file" type="file" className="hidden" />
    </label>
  </div>
);

const ProductUploadForm = () => {
  const [formData, setFormData] = useState<FormData>({
    productName: "",
    productDescription: "",
    category: "",
    productPrice: "", // Default ke string kosong
    stock: "",
    sku: "",
  });

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;

    if (type === "number") {
      const cleanedValue = value.replace(/[^0-9]/g, "");
      setFormData((prevState) => ({
        ...prevState,
        [name]: cleanedValue === "" ? "" : Number(cleanedValue),
      }));
    } else {
      setFormData((prevState) => ({
        ...prevState,
        [name]: value,
      }));
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    console.log("Form Data:", formData);
  };

  return (
    <div className="bg-gray-800 p-6 sm:p-8 rounded-xl shadow-lg max-w-3xl mx-auto my-10">
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Product Image Section */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Product Image
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <ImageUploadSlot />
            <ImageUploadSlot />
            <ImageUploadSlot />
            <ImageUploadSlot />
          </div>
        </div>

        {/* Product Name Section */}
        <div>
          <label
            htmlFor="productName"
            className="block text-sm font-medium text-gray-300 mb-2"
          >
            Product Name
          </label>
          {/* 5. Ubah warna field input */}
          <input
            type="text"
            id="productName"
            name="productName"
            value={formData.productName}
            onChange={handleChange}
            placeholder="e.g., Fresh Organic Tomatoes"
            className="w-full px-3 py-2 bg-gray-700 border border-gray-600 text-gray-200 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500 placeholder-gray-500"
          />
        </div>

        {/* Product Description Section */}
        <div>
          <label
            htmlFor="productDescription"
            className="block text-sm font-medium text-gray-300 mb-2"
          >
            Product Description
          </label>
          <textarea
            id="productDescription"
            name="productDescription"
            rows={4}
            value={formData.productDescription}
            onChange={handleChange}
            placeholder="Add a detailed description for your product..."
            className="w-full px-3 py-2 bg-gray-700 border border-gray-600 text-gray-200 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500 placeholder-gray-500"
          />
        </div>

        {/* Category Section */}
        <div>
          <label
            htmlFor="category"
            className="block text-sm font-medium text-gray-300 mb-2"
          >
            Category
          </label>
          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            className="w-full px-3 py-2 bg-gray-700 border border-gray-600 text-gray-200 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500"
          >
            <option value="">Select Category</option>
            <option value="Fruit and Vegetable">Vegetables & Fruits</option>
            <option value="Soft Drink">Dairy & Breakfast</option>
            <option value="Groceries">Cold Drinks & Juices</option>
            <option value="Groceries">Tea & Coffee</option>
            <option value="Groceries">Atta, Rice & Dal</option>
            <option value="Groceries">Instant & Frozen Food</option>
            <option value="Groceries">Oil</option>
            <option value="Groceries"> Chicken, Meat & Fish</option>
          </select>
        </div>

        {/* Price, Stock, SKU Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label
              htmlFor="productPrice"
              className="block text-sm font-medium text-gray-300 mb-2"
            >
              Product Price
            </label>
            <input
              type="number"
              id="productPrice"
              name="productPrice"
              value={formData.productPrice}
              onChange={handleChange}
              min="0"
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 text-gray-200 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500 placeholder-gray-500"
            />
          </div>
          <div>
            <label
              htmlFor="stock"
              className="block text-sm font-medium text-gray-300 mb-2"
            >
              Stock
            </label>
            <input
              type="number"
              id="stock"
              name="stock"
              value={formData.stock}
              onChange={handleChange}
              min="0"
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 text-gray-200 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500 placeholder-gray-500"
            />
          </div>
          <div>
            <label
              htmlFor="sku"
              className="block text-sm font-medium text-gray-300 mb-2"
            >
              SKU
            </label>
            <input
              type="text"
              id="sku"
              name="sku"
              value={formData.sku}
              onChange={handleChange}
              placeholder="e.g., FRU-TOM-001"
              className="w-full px-3 py-2 bg-gray-700 border border-gray-600 text-gray-200 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500 placeholder-gray-500"
            />
          </div>
        </div>

        {/* Submit Button */}
        <div>
          <button
            type="submit"
            className="w-full py-3 px-4 bg-green-600 text-white font-semibold rounded-lg shadow-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-opacity-75 transition-colors"
          >
            Add Product
          </button>
        </div>
      </form>
    </div>
  );
};

export default ProductUploadForm;
