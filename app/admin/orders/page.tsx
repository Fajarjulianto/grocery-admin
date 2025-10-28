import { BiCheckCircle, BiSync, BiTime } from "react-icons/bi";

const mockOrders = [
  {
    id: "#89124",
    customer: "Budi Santoso",
    email: "budi.s@example.com",
    date: "5 Sep 2025",
    productCount: 3,
    total: "$37",
    status: "Completed",
  },
  {
    id: "#89123",
    customer: "Citra Lestari",
    email: "citra.l@example.com",
    date: "5 Sep 2025",
    productCount: 5,
    total: "$85",
    status: "Processing",
  },
  {
    id: "#89122",
    customer: "Agus Wijaya",
    email: "agus.w@example.com",
    date: "4 Sep 2025",
    productCount: 1,
    total: "$14",
    status: "Pending",
  },
  {
    id: "#89121",
    customer: "Dewi Anggraini",
    email: "dewi.a@example.com",
    date: "3 Sep 2025",
    productCount: 8,
    total: "$130",
    status: "Completed",
  },
];

// 1. Sesuaikan warna StatusBadge untuk tema gelap
const StatusBadge = ({ status }: { status: string }) => {
  const baseClasses =
    "inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-xs font-semibold";

  if (status === "Completed") {
    return (
      <span className={`${baseClasses} bg-green-900 text-green-200`}>
        <BiCheckCircle className="h-4 w-4" /> Finished
      </span>
    );
  }
  if (status === "Processing") {
    return (
      <span className={`${baseClasses} bg-yellow-900 text-yellow-200`}>
        <BiSync className="h-4 w-4" /> Process
      </span>
    );
  }
  return (
    <span className={`${baseClasses} bg-gray-600 text-gray-300`}>
      <BiTime className="h-4 w-4" /> Pending
    </span>
  );
};

export default function OrdersPage() {
  return (
    // 2. Ubah background utama menjadi gelap
    <main className="p-6 sm:p-8 bg-gray-800 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Judul Halaman */}
        <div className="mb-8">
          {/* 3. Ubah warna teks judul */}
          <h1 className="text-3xl font-bold text-gray-100">Order Management</h1>
          <p className="text-gray-400 mt-1">
            Track and manage all customer orders.
          </p>
        </div>

        {/* Ringkasan Statistik */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* 4. Ubah warna kartu statistik */}
          <div className="bg-gray-700 p-6 rounded-lg shadow-md">
            <h3 className="text-sm font-semibold text-gray-400">Total Order</h3>
            <p className="text-4xl font-bold text-gray-100 mt-2">150</p>
          </div>
          <div className="bg-gray-700 p-6 rounded-lg shadow-md">
            <h3 className="text-sm font-semibold text-gray-400">
              Total Products Sold
            </h3>
            <p className="text-4xl font-bold text-blue-400 mt-2">1.234</p>
          </div>
          <div className="bg-gray-700 p-6 rounded-lg shadow-md">
            <h3 className="text-sm font-semibold text-gray-400">
              Total Revenue
            </h3>
            <p className="text-4xl font-bold text-green-400 mt-2">$ 4200</p>
          </div>
        </div>

        {/* Tabel Daftar Pesanan */}
        {/* 5. Ubah warna kontainer tabel */}
        <div className="bg-gray-700 rounded-lg shadow-md overflow-hidden">
          <div className="p-4 border-b border-gray-600">
            <h2 className="text-xl font-semibold text-gray-200">
              Recent Orders List
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-gray-400">
              {/* 6. Ubah warna header tabel */}
              <thead className="bg-gray-600 text-xs text-gray-300 uppercase">
                <tr>
                  <th scope="col" className="px-6 py-3">
                    Orders ID
                  </th>
                  <th scope="col" className="px-6 py-3">
                    Customers
                  </th>
                  <th scope="col" className="px-6 py-3 text-center">
                    Number of Products
                  </th>
                  <th scope="col" className="px-6 py-3">
                    Date
                  </th>
                  <th scope="col" className="px-6 py-3">
                    Total Pay
                  </th>
                  <th scope="col" className="px-6 py-3">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {mockOrders.map((order) => (
                  // 7. Ubah warna baris tabel
                  <tr
                    key={order.id}
                    className="bg-gray-700 border-b border-gray-600 hover:bg-gray-600"
                  >
                    <td className="px-6 py-4 font-medium text-white">
                      {order.id}
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-medium text-white">
                        {order.customer}
                      </div>
                      <div className="text-xs text-gray-400">{order.email}</div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className="font-bold text-blue-400 text-base">
                        {order.productCount}
                      </span>
                    </td>
                    <td className="px-6 py-4">{order.date}</td>
                    <td className="px-6 py-4 font-semibold text-white">
                      {order.total}
                    </td>
                    <td className="px-6 py-4">
                      <StatusBadge status={order.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {/* Pagination */}
          {/* 8. Ubah warna pagination */}
          <div className="p-4 border-t border-gray-600 flex justify-between items-center">
            <span className="text-sm text-gray-400">
              Showing 1-4 of 150 orders
            </span>
            <div className="flex gap-2">
              <button className="px-3 py-1 border border-gray-500 rounded-md text-sm text-gray-300 hover:bg-gray-600">
                Prev
              </button>
              <button className="px-3 py-1 border border-gray-500 rounded-md text-sm text-gray-300 hover:bg-gray-600">
                Next
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
