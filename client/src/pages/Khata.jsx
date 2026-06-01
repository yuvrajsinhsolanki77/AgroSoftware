import { useEffect, useState } from "react";
import axios from "axios";

import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

function Khata() {
  const [khatas, setKhatas] = useState([]);

  const [customerName, setCustomerName] = useState("");

  const [mobileNumber, setMobileNumber] = useState("");

  const [amounts, setAmounts] = useState({});

  // SEARCH

  const [search, setSearch] = useState("");

  // GET KHATA

  const getKhatas = async () => {
    try {
      const response = await axios.get("http://localhost:5000/khata");

      setKhatas(response.data.khatas);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getKhatas();
  }, []);

  // CREATE CUSTOMER

  const createKhata = async () => {
    if (customerName === "") {
      alert("Enter customer name");

      return;
    }

    try {
      await axios.post("http://localhost:5000/khata", {
        customerName,
        mobileNumber,
      });

      alert("Customer Added");

      setCustomerName("");
      setMobileNumber("");

      getKhatas();
    } catch (error) {
      console.log(error);
    }
  };

  // UPDATE KHATA

  const updateKhata = async (id, type) => {
    const amount = amounts[id];

    if (!amount) {
      alert("Enter amount");

      return;
    }

    try {
      await axios.put(`http://localhost:5000/khata/${id}`, {
        type,
        amount,
      });

      alert("Khata Updated");

      setAmounts({
        ...amounts,

        [id]: "",
      });

      getKhatas();
    } catch (error) {
      console.log(error);
    }
  };

  // DELETE KHATA

  const deleteKhata = async (id) => {
    const confirmDelete = window.confirm("Delete this customer?");

    if (!confirmDelete) return;

    try {
      await axios.delete(`http://localhost:5000/khata/${id}`);

      alert("Customer Deleted");

      getKhatas();
    } catch (error) {
      console.log(error);
    }
  };

  // REMOVE ALL KHATA

  const removeAllKhata = async () => {
    const confirmDelete = window.confirm("Remove Full Khata?");

    if (!confirmDelete) return;

    try {
      await axios.delete("http://localhost:5000/all-khata");

      alert("Full Khata Removed");

      getKhatas();
    } catch (error) {
      console.log(error);
    }
  };

  // FILTER SEARCH

  const filteredKhatas = khatas.filter((item) =>
    item.customerName.toLowerCase().includes(search.toLowerCase()),
  );

  // DOWNLOAD PDF

  const downloadKhataPDF = () => {
    const doc = new jsPDF();

    // TITLE

    doc.setFontSize(20);

    doc.text("Somnath Agro Khata Report", 14, 20);

    // DATE

    doc.setFontSize(11);

    doc.text(`Generated : ${new Date().toLocaleString()}`, 14, 30);

    // TABLE

    const tableColumn = ["Customer", "Mobile", "Remaining"];

    const tableRows = [];

    filteredKhatas.forEach((item) => {
      const rowData = [
        item.customerName,

        item.mobileNumber,

        `Rs ${item.remainingAmount}`,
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
        fillColor: [220, 38, 38],
      },
    });

    // TOTAL

    let totalBakki = 0;

    filteredKhatas.forEach((item) => {
      totalBakki = totalBakki + item.remainingAmount;
    });

    doc.setFontSize(14);

    doc.text(
      `Total Remaining : Rs ${totalBakki}`,
      14,
      doc.lastAutoTable.finalY + 15,
    );

    // SAVE

    doc.save(`Khata_Report_${Date.now()}.pdf`);
  };

  return (
    <div>
      {/* TITLE */}

      <div className="flex flex-col md:flex-row gap-4 md:items-center md:justify-between mb-8">
        <h1 className="text-2xl md:text-4xl font-bold">Khata Book</h1>

        <div className="bg-red-600 text-white px-6 py-3 rounded-xl shadow text-center w-full md:w-auto">
          Total Customers : {khatas.length}
        </div>
      </div>

      {/* SEARCH */}

      <input
        type="text"
        placeholder="Search Customer..."
        className="border-2 p-3 rounded-xl w-full mb-6 text-black"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* TOP BUTTONS */}

      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        {/* PDF */}

        <button
          onClick={downloadKhataPDF}
          className="bg-green-700 text-white px-6 py-3 rounded-xl font-bold w-full sm:w-auto"
        >
          Download Khata PDF
        </button>

        {/* REMOVE */}

        <button
          onClick={removeAllKhata}
          className="bg-red-600 text-white px-6 py-3 rounded-xl font-bold w-full sm:w-auto"
        >
          Remove All Khata
        </button>
      </div>

      {/* ADD CUSTOMER */}

      <div className="bg-white p-6 rounded-2xl shadow mb-10 text-black">
        <h2 className="text-2xl font-bold mb-5">Add New Customer</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <input
            type="text"
            placeholder="Customer Name"
            className="border-2 p-3 rounded-xl"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
          />

          <input
            type="number"
            placeholder="Mobile Number"
            className="border-2 p-3 rounded-xl"
            value={mobileNumber}
            onChange={(e) => setMobileNumber(e.target.value)}
          />

          <button
            onClick={createKhata}
            className="bg-green-700 text-white rounded-xl font-bold hover:bg-green-800 transition"
          >
            Add Customer
          </button>
        </div>
      </div>

      {/* KHATA CARDS */}

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {filteredKhatas.map((item) => (
          <div
            key={item._id}
            className="bg-white rounded-2xl shadow-xl overflow-hidden text-black"
          >
            {/* TOP */}

            <div className="bg-linear-to-r from-red-500 to-red-700 p-5 text-white">
              <div className="flex flex-col sm:flex-row gap-5 sm:items-center sm:justify-between">
                <div className="flex items-center gap-3 sm:gap-4">
                  {/* AVATAR */}

                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white text-red-700 flex justify-center items-center text-2xl font-bold">
                    {item.customerName?.charAt(0)?.toUpperCase()}
                  </div>

                  <div>
                    <h2 className="text-xl sm:text-2xl font-bold wrap-break-words">
                      {item.customerName}
                    </h2>

                    <p className="text-sm">{item.mobileNumber}</p>
                  </div>
                </div>

                {/* RIGHT */}

                <div className="flex flex-col items-start sm:items-end gap-3">
                  {/* REMAINING */}

                  <div className="text-left sm:text-right">
                    <p className="text-sm">Remaining</p>

                    <p
                      className={`text-2xl sm:text-3xl font-bold ${
                        item.remainingAmount > 0
                          ? "text-yellow-200"
                          : "text-green-200"
                      }`}
                    >
                      Rs {item.remainingAmount}
                    </p>
                  </div>

                  {/* DELETE */}

                  <button
                    onClick={() => deleteKhata(item._id)}
                    className="bg-white text-red-600 px-4 py-2 rounded-xl font-bold hover:bg-red-100 transition"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>

            {/* BODY */}

            <div className="p-5">
              {/* INPUT */}

              <div className="flex flex-col sm:flex-row gap-3 mb-5">
                <input
                  type="number"
                  placeholder="Enter Amount"
                  className="border-2 p-3 rounded-xl flex-1"
                  value={amounts[item._id] || ""}
                  onChange={(e) =>
                    setAmounts({
                      ...amounts,

                      [item._id]: e.target.value,
                    })
                  }
                />

                {/* BAKKI */}

                <button
                  onClick={() => updateKhata(item._id, "Bakki")}
                  className="bg-red-600 text-white px-4 py-3 rounded-xl font-bold w-full sm:w-auto"
                >
                  Bakki
                </button>

                {/* PAY */}

                <button
                  onClick={() => updateKhata(item._id, "Payment")}
                  className="bg-green-700 text-white px-4 py-3 rounded-xl font-bold w-full sm:w-auto"
                >
                  Pay
                </button>
              </div>

              {/* TRANSACTIONS */}

              <div>
                <h3 className="text-xl font-bold mb-4">Transactions</h3>

                {item.transactions.length === 0 ? (
                  <p className="text-gray-500">No Transactions</p>
                ) : (
                  <div className="space-y-3 max-h-75 overflow-auto">
                    {item.transactions
                      .slice()
                      .reverse()
                      .map((transaction, index) => (
                        <div
                          key={index}
                          className="flex flex-col sm:flex-row gap-3 justify-between sm:items-center bg-gray-100 p-4 rounded-xl"
                        >
                          <div>
                            <p
                              className={`font-bold ${
                                transaction.type === "Bakki"
                                  ? "text-red-600"
                                  : "text-green-700"
                              }`}
                            >
                              {transaction.type}
                            </p>

                            <p className="text-sm text-gray-500">
                              {new Date(transaction.date).toLocaleString()}
                            </p>
                          </div>

                          <p
                            className={`text-lg sm:text-xl font-bold ${
                              transaction.type === "Bakki"
                                ? "text-red-600"
                                : "text-green-700"
                            }`}
                          >
                            {transaction.type === "Bakki" ? "+" : "-"}
                            Rs {transaction.amount}
                          </p>
                        </div>
                      ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Khata;
