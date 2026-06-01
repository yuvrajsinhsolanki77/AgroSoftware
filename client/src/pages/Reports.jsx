import { useEffect, useState } from "react";
import axios from "axios";

function Reports() {
  const [dashboard, setDashboard] = useState({
    totalSales: 0,
    totalProfit: 0,
    totalBills: 0,
    totalBakki: 0,
  });

  // GET REPORT DATA

  const getReportData = async () => {
    try {
      const response = await axios.get("http://localhost:5000/dashboard");

      setDashboard(response.data.dashboard);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getReportData();
  }, []);

  return (
    <div>
      {/* TITLE */}

      <h1 className="text-2xl md:text-3xl font-bold mb-8">Reports</h1>

      {/* REPORT CARDS */}

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {/* SALES */}

        <div className="bg-green-600 text-white p-6 rounded-2xl shadow">
          <p className="text-lg">Total Sales</p>

          <h2 className="text-3xl font-bold mt-3">₹{dashboard.totalSales}</h2>
        </div>

        {/* PROFIT */}

        <div className="bg-blue-600 text-white p-6 rounded-2xl shadow">
          <p className="text-lg">Total Profit</p>

          <h2 className="text-3xl font-bold mt-3">₹{dashboard.totalProfit}</h2>
        </div>

        {/* BILLS */}

        <div className="bg-purple-600 text-white p-6 rounded-2xl shadow">
          <p className="text-lg">Total Bills</p>

          <h2 className="text-3xl font-bold mt-3">{dashboard.totalBills}</h2>
        </div>

        {/* BAKKI */}

        <div className="bg-red-600 text-white p-6 rounded-2xl shadow">
          <p className="text-lg">Total Bakki</p>

          <h2 className="text-3xl font-bold mt-3">₹{dashboard.totalBakki}</h2>
        </div>
      </div>

      {/* MONTHLY REPORT */}

      <div className="bg-white p-6 rounded-2xl shadow mt-10">
        <h2 className="text-2xl font-bold mb-5">Monthly Summary</h2>

        <div className="space-y-4">
          <div className="flex justify-between bg-gray-100 p-4 rounded-xl">
            <p className="font-bold">Total Sales</p>

            <p className="font-bold text-green-700">₹{dashboard.totalSales}</p>
          </div>

          <div className="flex justify-between bg-gray-100 p-4 rounded-xl">
            <p className="font-bold">Total Profit</p>

            <p className="font-bold text-blue-700">₹{dashboard.totalProfit}</p>
          </div>

          <div className="flex justify-between bg-gray-100 p-4 rounded-xl">
            <p className="font-bold">Total Bills</p>

            <p className="font-bold text-purple-700">{dashboard.totalBills}</p>
          </div>

          <div className="flex justify-between bg-gray-100 p-4 rounded-xl">
            <p className="font-bold">Remaining Bakki</p>

            <p className="font-bold text-red-600">₹{dashboard.totalBakki}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Reports;
