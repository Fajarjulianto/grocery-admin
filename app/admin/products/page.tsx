"use client";

import ProductCard, { Product } from "@/components/admin/product/productCard";
import Link from "next/link";
import { FaPlus } from "react-icons/fa";

const mockProducts: Product[] = [
  {
    id: 1,
    name: "Tomato",
    description:
      "A fresh red fruit rich in vitamin C and antioxidants, commonly used in cooking or salads.",
    category: "Fruit and Vegetable",
    price: 7,
    discountPrice: 5.9,
    imageUrl: "/images/tomat.jpg",
    stock: 50,
  },
  {
    id: 2,
    name: "Coca-cola",
    description:
      "A popular carbonated soft drink with a sweet, refreshing taste and a hint of caffeine.",
    category: "Soft Drink",
    price: 3.2,
    imageUrl: "/images/coke.jpg",
    stock: 120,
  },
  {
    id: 3,
    name: "Orange",
    description:
      "A juicy citrus fruit packed with vitamin C, known for its sweet and tangy flavor.",
    category: "Fruit and Vegetable",
    price: 4,
    discountPrice: 3.5,
    imageUrl: "/images/orange.jpg",
    stock: 5,
  },
  {
    id: 4,
    name: "Broccoli",
    description:
      "A green vegetable that is a good source of fiber and vitamins.",
    category: "Fruit and Vegetable",
    price: 2.5,
    imageUrl: "/images/broccoli.jpg",
    stock: 0,
  },
];

const ProductListPage = () => {
  const handleEdit = (id: number | string) => {
    alert(`product edit ${id}`);
    console.log(`Editing product with ID: ${id}`);
  };

  const handleDelete = (id: number | string) => {
    if (confirm(`Are you sure to deleting this product ${id}?`)) {
      alert(`Product ID: ${id} is deleted.`);
      console.log(`Deleting product with ID: ${id}`);
    }
  };

  return (
    <main className="bg-gray-800 min-h-screen p-4 sm:p-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-100">Product List</h1>
          <Link
            href="/admin/products/add-product"
            className="flex items-center bg-green-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-green-700 transition-colors shadow-md"
          >
            <FaPlus className="mr-2" />
            Add Product
          </Link>
        </div>
        <div className="space-y-4">
          {mockProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))}
        </div>
      </div>
    </main>
  );
};

export default ProductListPage;
