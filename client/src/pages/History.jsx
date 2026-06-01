import { useEffect, useState } from "react";
import axios from "axios";

import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

function History() {
  const [bills, setBills] = useState([]);

  const [search, setSearch] = useState("");

  const [filter, setFilter] = useState("All");

  const getBills = async () => {
    try {
      const response = await axios.get("http://localhost:5000/bills");

      setBills(response.data.bills);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getBills();
  }, []);

  const filteredBills = bills.filter((item) => {
    const matchSearch = item.customerName
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchFilter = filter === "All" ? true : item.paymentType === filter;

    return matchSearch && matchFilter;
  });

  const deleteAllHistory = async () => {
    const confirmDelete = window.confirm("Remove Full History?");

    if (!confirmDelete) return;

    try {
      await axios.delete("http://localhost:5000/all-bills");

      alert("Full History Deleted");

      getBills();
    } catch (error) {
      console.log(error);
    }
  };

  const downloadPDF = () => {
    const doc = new jsPDF();

    doc.setFontSize(20);

    doc.text("Somnath Agro History Report", 14, 20);

    doc.setFontSize(11);

    doc.text(`Generated : ${new Date().toLocaleString()}`, 14, 30);

    const tableColumn = [
      "Customer",
      "Address",
      "Payment",
      "Products",
      "Total",
      "Date",
    ];

    const tableRows = [];

    filteredBills.forEach((bill) => {
      const products = bill.items
        .map((item) => `${item.productName} (${item.quantity})`)
        .join(", ");

      const rowData = [
        bill.customerName,
        bill.customerAddress,
        bill.paymentType,

        products,

        `Rs ${bill.grandTotal}`,

        new Date(bill.createdAt).toLocaleDateString(),
      ];

      tableRows.push(rowData);
    });

    autoTable(doc, {
      head: [tableColumn],

      body: tableRows,

      startY: 40,

      styles: {
        fontSize: 10,
      },

      headStyles: {
        fillColor: [22, 160, 133],
      },
    });

    let totalAmount = 0;

    filteredBills.forEach((bill) => {
      totalAmount = totalAmount + bill.grandTotal;
    });

    doc.setFontSize(14);

    doc.text(
      `Grand Total : Rs ${totalAmount}`,
      14,
      doc.lastAutoTable.finalY + 15,
    );

    doc.save(`History_Report_${Date.now()}.pdf`);
  };

  return (
    <div>
      <h1 className="text-2xl md:text-3xl font-bold mb-8">History</h1>

      <input
        type="text"
        placeholder="Search Customer..."
        className="border-2 border-gray-200 text-black p-3 rounded-xl w-full mb-6 outline-none focus:border-green-600"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <button
          onClick={downloadPDF}
          className="bg-green-700 text-white px-6 py-3 rounded-xl font-bold w-full sm:w-auto"
        >
          Download History PDF
        </button>

        <button
          onClick={deleteAllHistory}
          className="bg-red-600 text-white px-6 py-3 rounded-xl font-bold w-full sm:w-auto"
        >
          Remove All History
        </button>
      </div>

      <div className="flex flex-wrap gap-3 mb-6">
        <button
          onClick={() => setFilter("All")}
          className={`px-5 py-2 rounded-xl font-bold ${
            filter === "All" ? "bg-black text-white" : "bg-gray-200 text-black"
          }`}
        >
          All
        </button>

        <button
          onClick={() => setFilter("Online")}
          className={`px-5 py-2 rounded-xl font-bold ${
            filter === "Online"
              ? "bg-green-700 text-white"
              : "bg-gray-200 text-black"
          }`}
        >
          Online
        </button>

        <button
          onClick={() => setFilter("Offline")}
          className={`px-5 py-2 rounded-xl font-bold ${
            filter === "Offline"
              ? "bg-blue-700 text-white"
              : "bg-gray-200 text-black"
          }`}
        >
          Offline
        </button>

        <button
          onClick={() => setFilter("Bakki")}
          className={`px-5 py-2 rounded-xl font-bold ${
            filter === "Bakki"
              ? "bg-red-600 text-white"
              : "bg-gray-200 text-black"
          }`}
        >
          Bakki
        </button>
      </div>

      {filteredBills.length === 0 ? (
        <div className="bg-white p-10 rounded-xl shadow text-center">
          <p className="text-2xl font-bold text-gray-500">No Bills Found</p>
        </div>
      ) : (
        <div className="space-y-6">
          {filteredBills
            .slice()
            .reverse()
            .map((bill) => (
              <div
                key={bill._id}
                className="bg-white text-black p-5 rounded-xl shadow"
              >
                <div className="flex flex-col md:flex-row gap-5 justify-between md:items-start mb-5">
                  <div>
                    <h2 className="text-xl md:text-2xl font-bold wrap-break-word">
                      {bill.customerName}
                    </h2>
                    <p className="text-gray-600 mt-1 wrap-break-word">
                      {bill.customerAddress}
                    </p>

                    <p className="text-gray-500 mt-1">
                      {new Date(bill.createdAt).toLocaleString()}
                    </p>
                  </div>

                  <div>
                    <span
                      className={`text-white px-3 md:px-4 py-2 rounded-full text-xs md:text-sm font-bold inline-block ${
                        bill.paymentType === "Bakki"
                          ? "bg-red-600"
                          : "bg-green-700"
                      }`}
                    >
                      {bill.paymentType}
                    </span>
                  </div>
                </div>

                <div className="space-y-3">
                  {bill.items.map((item, index) => (
                    <div
                      key={index}
                      className="flex flex-col sm:flex-row gap-3 justify-between sm:items-center bg-gray-100 p-4 rounded"
                    >
                      <p className="font-bold">{item.productName}</p>

                      <p>Qty : {item.quantity}</p>

                      <p>₹{item.total}</p>
                    </div>
                  ))}
                </div>

                <p
                  className={`text-xl md:text-2xl font-bold mt-5 ${
                    bill.paymentType === "Bakki"
                      ? "text-red-600"
                      : "text-green-700"
                  }`}
                >
                  Grand Total : ₹{bill.grandTotal}
                </p>
              </div>
            ))}
        </div>
      )}
    </div>
  );
}

export default History;
