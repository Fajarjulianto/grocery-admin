import React from "react";

const mockOrders = [
  { id: "#46893", date: "20/4/2025", total: "$90" },
  { id: "#46892", date: "20/4/2025", total: "$120" },
  { id: "#46891", date: "19/4/2025", total: "$45" },
];

const RecentOrdersCard = () => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-sm">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">
        Recent Orders
      </h2>
      <div className="space-y-4">
        {mockOrders.map((order) => (
          <div key={order.id} className="flex justify-between items-center">
            <div>
              <p className="font-medium text-gray-700">{`Order ${order.id}`}</p>
              <p className="text-sm text-gray-500">{order.date}</p>
            </div>
            <p className="font-semibold text-gray-800">{order.total}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentOrdersCard;
