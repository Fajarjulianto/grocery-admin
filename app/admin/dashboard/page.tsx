import StatCard from "@/components/admin/dashboard/statCard";
import SalesLineChart from "@/components/admin/charts/salesChart";
import TopProductBarChart from "@/components/admin/charts/topProductChart";
import TopCategoryPieChart from "@/components/admin/charts/topCategoryChart";
import {
  FaDollarSign,
  FaShoppingCart,
  FaBoxOpen,
  FaUsers,
} from "react-icons/fa";

export default function DashboardPage() {
  return (
    <main className="bg-gray-900 p-6 sm:p-8 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-200 mb-6">Dashboard</h1>

        {/* Baris Kartu Statistik */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          <StatCard
            title="Total Revenue"
            value="$4500"
            icon={<FaDollarSign size={22} />}
          />
          <StatCard
            title="Total Orders"
            value="200"
            icon={<FaShoppingCart size={22} />}
          />
          <StatCard
            title="Total Products"
            value="500"
            icon={<FaBoxOpen size={22} />}
          />
          <StatCard
            title="Total Users"
            value="130"
            icon={<FaUsers size={22} />}
          />
        </div>

        {/* Baris Konten Utama */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Card untuk Line Chart */}
          <div className="bg-gray-700 p-6 rounded-lg shadow-md col-span-1 lg:col-span-3">
            <h2 className="text-lg font-semibold text-white mb-4">
              Sales in 6 month
            </h2>
            <SalesLineChart />
          </div>

          {/* Card untuk Bar Chart */}
          <div className="bg-gray-700 p-6 rounded-lg shadow-md col-span-1 lg:col-span-2">
            <h2 className="text-lg font-semibold text-white mb-4">
              Top Product
            </h2>
            <TopProductBarChart />
          </div>

          {/* Card untuk Pie Chart */}
          <div className="bg-gray-700 p-6 rounded-lg shadow-md col-span-1">
            <h2 className="text-lg font-semibold text-white mb-4">
              Top Category
            </h2>
            <TopCategoryPieChart />
          </div>
        </div>
      </div>
    </main>
  );
}
