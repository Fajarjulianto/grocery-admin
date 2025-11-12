"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

const productData = [
  {
    product_id: "461003cb-10f6-460e-81fc-742d80d12969",
    product_name: "Cocacola",
    total_quantity_sold: "6",
    rank: "1",
  },
  {
    product_id: "e8fda117-1c21-41b8-a509-02e96697acb2",
    product_name: "Pepsi",
    total_quantity_sold: "4",
    rank: "2",
  },
  {
    product_id: "6d79a944-ee30-48e0-8fa7-ca0cacb63bc7",
    product_name: "banana",
    total_quantity_sold: "1",
    rank: "3",
  },
];

// PERBAIKAN: Ubah data string menjadi angka agar chart bisa membacanya
const processedData = productData.map((product) => ({
  ...product,
  total_quantity_sold: Number(product.total_quantity_sold), // "6" -> 6
}));

export default function TopProductBarChart() {
  return (
    <ResponsiveContainer width="100%" height={300}>
      {/* Gunakan data yang sudah diproses */}
      <BarChart data={processedData}>
        <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />

        {/* 1. Ganti 'dataKey' menjadi "product_name" untuk label di bawah */}
        <XAxis dataKey="product_name" stroke="#9ca3af" fontSize={12} />

        <YAxis stroke="#9ca3af" fontSize={12} />
        <Tooltip
          contentStyle={{ backgroundColor: "#1f2937", border: "none" }}
          labelStyle={{ color: "#f3f4f6" }}
        />
        <Legend />

        {/* 2. Ganti 'dataKey' menjadi "total_quantity_sold" untuk tinggi bar */}
        <Bar dataKey="total_quantity_sold" fill="#14b8a6" />
      </BarChart>
    </ResponsiveContainer>
  );
}
