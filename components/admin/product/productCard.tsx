"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { FaEdit, FaTrash } from "react-icons/fa";
import { editProduct, deleteProduct } from "@/lib/apiService";
import toast from "react-hot-toast";

export interface Product {
  id: number | string;
  name: string;
  description: string;
  category: string;
  price: number;
  imageUrl: string;
  stock: number;
}

interface ProductCardProps {
  product: Product;
}

const StockBadge = ({ stock }: { stock: number }) => {
  const baseClasses = "text-xs font-bold px-2.5 py-1 rounded-full";

  if (stock > 10) {
    return (
      <span className={`${baseClasses} bg-green-900 text-green-200`}>
        In Stock ({stock})
      </span>
    );
  }
  if (stock > 0) {
    return (
      <span className={`${baseClasses} bg-yellow-900 text-yellow-200`}>
        Low Stock ({stock})
      </span>
    );
  }
  return (
    <span className={`${baseClasses} bg-red-900 text-red-200`}>
      Out of Stock
    </span>
  );
};

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { id, name, description, category, price, imageUrl, stock } = product;

  const handleDelete = async () => {
    if (window.confirm(`Are you sure you want to delete ${name}?`)) {
      const deletePromise = deleteProduct(id);

      toast.promise(deletePromise, {
        loading: "Deleting product...",
        success: "Product deleted successfully!",
        error: (err) => `Error: ${err.message}`,
      });

      try {
        await deletePromise;
        router.refresh();
      } catch (error) {
        console.error(error);
      }
    }
  };
  const router = useRouter();
  const handleEdit = () => {
    router.push(`admin/product/edit/${id}`);
  };

  return (
    <div className="flex flex-col md:flex-row items-center bg-gray-700 p-4 rounded-xl shadow-md transition-shadow hover:shadow-lg hover:shadow-gray-900/50 w-full">
      <div className="flex-shrink-0 mb-4 md:mb-0 md:mr-6">
        <Image
          src={imageUrl}
          alt={name}
          width={100}
          height={100}
          className="rounded-lg object-cover w-28 h-28"
        />
      </div>

      <div className="flex-grow text-center md:text-left">
        <div className="flex items-center gap-3 mb-2 justify-center md:justify-start">
          <StockBadge stock={stock} />
          <span className="text-xs font-semibold bg-blue-900 text-blue-200 px-2 py-1 rounded-full">
            {category}
          </span>
        </div>

        <h3 className="text-lg font-bold text-gray-100">{name}</h3>
        <p className="text-sm text-gray-400 mt-1 truncate max-w-md">
          {description}
        </p>
        <div className="flex items-center justify-center md:justify-start space-x-3 mt-3">
          <span className="text-2xl font-bold text-gray-200">
            ${price.toLocaleString("id-ID")}
          </span>
        </div>
      </div>

      <div className="flex items-center space-x-3 mt-4 md:mt-0 md:ml-6">
        <button
          onClick={handleEdit}
          className="p-3 bg-gray-600 text-blue-400 rounded-full hover:bg-gray-500 transition-colors"
          aria-label="Edit Product"
        >
          <FaEdit size={18} />
        </button>
        <button
          onClick={handleDelete}
          // onClick={}() => onDelete(id)
          className="p-3 bg-gray-600 text-red-400 rounded-full hover:bg-gray-500 transition-colors"
          aria-label="Delete Product"
        >
          <FaTrash size={18} />
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
