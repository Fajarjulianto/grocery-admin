"use client";
import { useState, ChangeEvent, FormEvent } from "react";

const categories = [
  { code: 1, name: "Vegetables & Fruits" },
  { code: 2, name: "Dairy & Breakfast" },
  { code: 3, name: "Cold Drinks & Juices" },
  { code: 4, name: "Instant & Frozen Food" },
  { code: 5, name: "Tea & Coffee" },
  { code: 6, name: "Rice" },
  { code: 7, name: "Oil" },
  { code: 8, name: "Chicken, Meat & Fish" },
];

interface FormData {
  productName: string;
  productDescription: string;
  category: number | "";
  productPrice: number | "";
  stock: number | "";
  sku: string;
}

const ProductUploadForm = () => {
  const [formData, setFormData] = useState<FormData>({
    productName: "",
    productDescription: "",
    category: "",
    productPrice: 0,
    stock: 0,
    sku: "",
  });
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    if (type === "number" || name === "category") {
      const cleanedValue = value.replace(/[^0-9]/g, "");
      setFormData((prevState) => ({
        ...prevState,
        [name]: cleanedValue === "" ? "" : Number(cleanedValue),
      }));
    } else {
      setFormData((prevState) => ({ ...prevState, [name]: value }));
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const payload = {
      productName: formData.productName,
      description: formData.productDescription,
      price: formData.productPrice,
      stock: formData.stock,
      sku: formData.sku,
      categoryCode: formData.category,
    };
    console.log("Sending this payload to backend:", payload);

    if (!selectedFile) {
      alert("please upload a product image");
      return;
    }

    const token = localStorage.getItem("access_token");
    if (!token) {
      alert("You are not logged in. Redirecting to login page...");
      // router.push("/login");
    }

    const data = new FormData();
    data.append("name", formData.productName);
    data.append("sku", formData.sku);
    data.append("price", String(formData.productPrice));
    data.append("detail", formData.productDescription);
    data.append("category", String(formData.category));
    data.append("stock", String(formData.stock));
    data.append("file", selectedFile);

    try {
      const response = await fetch("", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: data,
      });
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to add Product");
      }
      const result = await response.json();
      console.log("product added sucessfully");
      alert("Product added sucessfully");
    } catch (error) {
      console.error("Error submiting form:", error);
    }
  };

  const ImageUploadSlot = () => (
    <div className="flex items-center justify-center w-full">
      <label
        htmlFor="dropzone-file"
        className="flex flex-col items-center justify-center w-full h-28 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100"
      >
        <div className="flex flex-col items-center justify-center pt-5 pb-6">
          <svg
            className="w-8 h-8 mb-2 text-gray-500"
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
          <p className="text-sm text-gray-500">Upload</p>
        </div>
        <input
          id="dropzone-file"
          type="file"
          className="hidden"
          onChange={handleFileChange}
        />
      </label>
    </div>
  );

  return (
    <div className="bg-white p-6 sm:p-8 rounded-xl shadow-lg max-w-3xl mx-auto my-10">
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Product Image Section */}
        <div>
          <label className="block text-sm font-medium text-gray-800 mb-2">
            Product Image
          </label>
          <div>
            <ImageUploadSlot />
          </div>
        </div>

        {/* Product Name Section */}
        <div>
          <label
            htmlFor="productName"
            className="block text-sm font-medium text-gray-800 mb-2"
          >
            Product Name
          </label>
          <input
            type="text"
            id="productName"
            name="productName"
            value={formData.productName}
            onChange={handleChange}
            placeholder="Type here"
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500"
          />
        </div>

        {/* Product Description Section */}
        <div>
          <label
            htmlFor="productDescription"
            className="block text-sm font-medium text-gray-800 mb-2"
          >
            Product Description
          </label>
          <textarea
            id="productDescription"
            name="productDescription"
            rows={4}
            value={formData.productDescription}
            onChange={handleChange}
            placeholder="Type here"
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500"
          />
        </div>

        {/* Category Section */}
        <div>
          <label
            htmlFor="category"
            className="block text-sm font-medium text-gray-800 mb-2"
          >
            Category
          </label>
          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500"
          >
            <option value="">Select Category</option>
            {categories.map((cat) => (
              <option key={cat.code} value={cat.code}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        {/* Price Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label
              htmlFor="productPrice"
              className="block text-sm font-medium text-gray-800 mb-2"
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
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500"
            />
          </div>
          <div>
            <label
              htmlFor="stock"
              className="block text-sm font-medium text-gray-800 mb-2"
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
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500"
            />
          </div>
          <div>
            <label
              htmlFor="stock"
              className="block text-sm font-medium text-gray-800 mb-2"
            >
              SKU
            </label>
            <input
              type="text"
              id="sku"
              name="sku"
              value={formData.sku}
              onChange={handleChange}
              placeholder="sku"
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-green-500 focus:border-green-500"
            />
          </div>
        </div>

        {/* Submit Button */}
        <div>
          <button
            type="submit"
            className="w-full py-3 px-4 bg-green-600 text-white font-semibold rounded-lg shadow-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-opacity-75"
          >
            ADD
          </button>
        </div>
      </form>
    </div>
  );
};

export default ProductUploadForm;
