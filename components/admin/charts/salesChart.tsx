"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

const salesData = [
  {
    monthly_revenue: "8.624",
    month: "September 2025",
  },
  {
    monthly_revenue: "9.26544",
    month: "October 2025",
  },
  {
    monthly_revenue: "6.49536",
    month: "August 2025",
  },
];

// 1. Proses data: ubah string ke angka dan urutkan berdasarkan bulan
const processedData = salesData
  .map((item) => ({
    ...item,
    // Ubah "8.624" menjadi 8.624
    monthly_revenue: Number(item.monthly_revenue),
  }))
  .sort((a, b) => new Date(a.month).getTime() - new Date(b.month).getTime());
// Hasilnya akan berurutan: August, September, October

export default function SalesLineChart() {
  return (
    <ResponsiveContainer width="100%" height={300}>
      {/* Gunakan data yang sudah diproses */}
      <LineChart data={processedData}>
        <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />

        {/* 2. Ganti dataKey menjadi "month" */}
        <XAxis dataKey="month" stroke="#fff" fontSize={12} />

        {/* 3. Hapus domain agar skala otomatis */}
        <YAxis stroke="#fff" fontSize={12} />

        <Tooltip
          contentStyle={{ backgroundColor: "#1f2937", border: "none" }}
          labelStyle={{ color: "#f3f4f6" }}
        />
        <Legend />

        {/* 4. Ganti dataKey menjadi "monthly_revenue" */}
        <Line
          type="monotone"
          dataKey="monthly_revenue"
          name="Monthly Revenue" // Tambahkan nama agar jelas di legend
          stroke="#3b82f6"
          strokeWidth={2}
          activeDot={{ r: 8 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
