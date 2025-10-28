import React from "react";

const mockTopProducts = [
  { name: "Tomatoes", category: "Vegetable", total: "$80" },
  { name: "Premium Wireless Headphones", category: "Austin", total: "$299.99" },
  { name: "Smart Watch Pro", category: "Wearables", total: "$399.99" },
];

const TopProductsCard = () => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-sm">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">Top Products</h2>
      <div className="space-y-4">
        {mockTopProducts.map((product) => (
          <div key={product.name} className="flex justify-between items-center">
            <div>
              <p className="font-medium text-gray-700">{product.name}</p>
              <p className="text-sm text-gray-500">{product.category}</p>
            </div>
            <p className="font-semibold text-gray-800">{product.total}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TopProductsCard;
