"use client";
import { useState, useEffect } from "react";
import { getProductList } from "@/lib/apiService";
import toast from "react-hot-toast";
import ProductCard, { Product } from "@/components/admin/product/productCard";
import Link from "next/link";
import { FaPlus } from "react-icons/fa";

const ProductListPage = () => {
  const [products, setProduct] = useState<Product[]>([]);
  const [isLoading, setIsloading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getProductList();

        setProduct(data);
      } catch (error: any) {
        toast.error(`Failed to fetch products: ${error.message}`);
      } finally {
        setIsloading(false);
      }
    };

    fetchProducts();
  }, []);

  if (isLoading) {
    return (
      <main className="bg-gray-800 min-h-screen p-4 sm:p-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl font-bold text-gray-100">
            Loading products...
          </h1>
        </div>
      </main>
    );
  }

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
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </main>
  );
};

export default ProductListPage;
