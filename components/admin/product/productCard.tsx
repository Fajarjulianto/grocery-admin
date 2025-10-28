import Image from "next/image";
import { FaEdit, FaTrash } from "react-icons/fa";

export interface Product {
  id: number | string;
  name: string;
  description: string;
  category: string;
  price: number;
  discountPrice?: number;
  imageUrl: string;
  stock: number; // <-- 1. Tambahkan properti stock di sini
}

interface ProductCardProps {
  product: Product;
  onEdit: (id: number | string) => void;
  onDelete: (id: number | string) => void;
}

// Komponen baru untuk badge stok agar lebih rapi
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

const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onEdit,
  onDelete,
}) => {
  // 2. Ambil 'stock' dari props
  const {
    id,
    name,
    description,
    category,
    price,
    discountPrice,
    imageUrl,
    stock,
  } = product;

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
        {/* 3. Tampilkan badge stok dan kategori */}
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
          {discountPrice ? (
            <>
              <span className="text-2xl font-bold text-red-500">
                ${discountPrice.toLocaleString("id-ID")}
              </span>
              <span className="text-md text-gray-500 line-through">
                ${price.toLocaleString("id-ID")}
              </span>
            </>
          ) : (
            <span className="text-2xl font-bold text-gray-200">
              ${price.toLocaleString("id-ID")}
            </span>
          )}
        </div>
      </div>

      <div className="flex items-center space-x-3 mt-4 md:mt-0 md:ml-6">
        <button
          onClick={() => onEdit(id)}
          className="p-3 bg-gray-600 text-blue-400 rounded-full hover:bg-gray-500 transition-colors"
          aria-label="Edit Product"
        >
          <FaEdit size={18} />
        </button>
        <button
          onClick={() => onDelete(id)}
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
