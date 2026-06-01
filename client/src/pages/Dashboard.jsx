import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  const [dashboard, setDashboard] = useState({
    totalProducts: 0,
    totalBills: 0,
    totalSales: 0,
    totalProfit: 0,
    lowStock: 0,
    lowStockProducts: [],
    totalBakki: 0,
  });

  const getDashboardData = async () => {
    try {
      const response = await axios.get("http://localhost:5000/dashboard");

      setDashboard(response.data.dashboard);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getDashboardData();
  }, []);

  return (
    <div>
      <h1 className="text-2xl md:text-3xl font-bold mb-8">Dashboard</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 mb-8">
        <div
          onClick={() => navigate("/products")}
          className="bg-white p-4 sm:p-5 rounded-2xl shadow cursor-pointer hover:scale-105 transition"
        >
          <h2 className="text-gray-500 text-base sm:text-lg">Total Products</h2>

          <p className="text-2xl sm:text-3xl font-bold mt-3 text-blue-700">
            {dashboard.totalProducts}
          </p>
        </div>

        <div
          onClick={() => navigate("/history")}
          className="bg-white p-5 rounded-xl shadow cursor-pointer hover:scale-105 transition"
        >
          <h2 className="text-gray-500 text-lg">Total Bills</h2>

          <p className="text-3xl font-bold mt-3 text-purple-700">
            {dashboard.totalBills}
          </p>
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <h2 className="text-gray-500 text-lg">Total Sales</h2>

          <p className="text-3xl font-bold mt-3 text-green-700">
            Rs {dashboard.totalSales}
          </p>
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <h2 className="text-gray-500 text-lg">Total Profit</h2>

          <p className="text-3xl font-bold mt-3 text-orange-600">
            Rs {dashboard.totalProfit}
          </p>
        </div>

        <div
          onClick={() => navigate("/products")}
          className="bg-white p-5 rounded-xl shadow cursor-pointer hover:scale-105 transition"
        >
          <h2 className="text-gray-500 text-lg">Low Stock</h2>

          <p className="text-3xl font-bold mt-3 text-red-600">
            {dashboard.lowStock}
          </p>
        </div>

        <div
          onClick={() => navigate("/khata")}
          className="bg-red-600 text-white p-4 sm:p-5 rounded-2xl shadow cursor-pointer hover:scale-105 transition"
        >
          <h2 className="text-lg">Total Bakki</h2>

          <p className="text-3xl font-bold mt-3">Rs {dashboard.totalBakki}</p>
        </div>
      </div>

      <div className="bg-white p-5 rounded-xl shadow">
        <h2 className="text-xl sm:text-2xl font-bold mb-5 text-red-600">
          Today's sales
        </h2>

        {dashboard.lowStockProducts.length === 0 ? (
          <p className="text-gray-500">No Low Stock Products</p>
        ) : (
          <div className="space-y-3">
            {dashboard.lowStockProducts.map((item) => (
              <div
                key={item._id}
                onClick={() => navigate("/products")}
                className="flex justify-between bg-gray-100 p-4 rounded cursor-pointer hover:bg-red-100 transition"
              >
                <p className="font-bold">{item.name}</p>

                <p className="text-red-600 font-bold">{item.stock} Left</p>
              </div>
            ))}
          </div>
        )}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 mb-8">
          {/* TODAY SALES */}

          <div className="bg-orange-500 text-white p-4 sm:p-5 rounded-2xl shadow">
            <h2 className="text-base sm:text-lg">Today Sales</h2>

            <p className="text-2xl sm:text-3xl font-bold mt-3">
              ₹{dashboard.todaySales}
            </p>
          </div>

          {/* TODAY PROFIT */}

          <div className="bg-pink-600 text-white p-4 sm:p-5 rounded-2xl shadow">
            <h2 className="text-base sm:text-lg">Today Profit</h2>

            <p className="text-2xl sm:text-3xl font-bold mt-3">
              ₹{dashboard.todayProfit}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
