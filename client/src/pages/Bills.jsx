import { useEffect, useState } from "react";
import axios from "axios";

import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

function Bills() {
  const [products, setProducts] = useState([]);

  const [customerName, setCustomerName] = useState("");
  const [customerAddress, setCustomerAddress] = useState("");
  const [customerNumber, setCustomerNumber] = useState("");

  const [selectedProduct, setSelectedProduct] = useState("");

  const [quantity, setQuantity] = useState("");

  const [billItems, setBillItems] = useState([]);

  const [paymentType, setPaymentType] = useState("Online");

  const getProducts = async () => {
    try {
      const response = await axios.get("http://localhost:5000/products");

      setProducts(response.data.products);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getProducts();
  }, []);

  const addBillItem = () => {
    if (selectedProduct === "" || quantity === "") {
      alert("Please fill all fields");

      return;
    }

    const productData = products.find((item) => item.name === selectedProduct);

    if (!productData) return;

    if (Number(quantity) > productData.stock) {
      alert("Not enough stock");

      return;
    }

    const newBillItem = {
      productName: productData.name,

      quantity: Number(quantity),

      price: productData.sellPrice,

      total: productData.sellPrice * Number(quantity),
    };

    setBillItems([...billItems, newBillItem]);

    setSelectedProduct("");
    setQuantity("");
  };

  const deleteBillItem = (indexValue) => {
    const updatedItems = billItems.filter((_, index) => index !== indexValue);

    setBillItems(updatedItems);
  };

  const grandTotal = billItems.reduce((total, item) => total + item.total, 0);

  const downloadPDF = () => {
    if (billItems.length === 0) {
      alert("No Bill Items");

      return;
    }

    const doc = new jsPDF();

    const green = [0, 128, 0];

    doc.setFillColor(...green);

    doc.rect(0, 0, 220, 35, "F");

    doc.setTextColor(255, 255, 255);

    doc.setFontSize(24);

    doc.text("Somnath Agro Agency", 48, 18);

    doc.setFontSize(11);

    doc.text("Fertilizer | Seeds | Pesticides", 62, 27);

    doc.setTextColor(0, 0, 0);

    doc.setFontSize(18);

    doc.text("CUSTOMER BILL", 14, 50);

    doc.setFontSize(12);

    doc.text(`Customer : ${customerName}`, 14, 62);

    doc.text(`Mobile : ${customerNumber}`, 14, 70);

    doc.text(`Payment : ${paymentType}`, 14, 78);

    doc.text(`Date : ${new Date().toLocaleDateString()}`, 140, 62);

    autoTable(doc, {
      startY: 90,

      theme: "grid",

      styles: {
        fontSize: 12,

        cellPadding: 4,

        halign: "center",
      },

      headStyles: {
        fillColor: green,

        textColor: 255,

        fontStyle: "bold",
      },

      head: [["Product", "Qty", "Price", "Total"]],

      body: billItems.map((item) => [
        item.productName,

        item.quantity,

        `Rs ${item.price}`,

        `Rs ${item.total}`,
      ]),
    });

    const finalY = doc.lastAutoTable.finalY;

    doc.setFillColor(240, 240, 240);

    doc.roundedRect(120, finalY + 12, 70, 18, 3, 3, "F");

    doc.setFontSize(14);

    doc.setTextColor(0, 100, 0);

    doc.text(
      `Grand Total : Rs ${grandTotal}`,

      128,

      finalY + 24,
    );

    doc.setTextColor(100);

    doc.setFontSize(11);

    doc.line(14, 270, 195, 270);

    doc.text(
      "Thank You For Visiting Somnath Agro Agency",

      48,

      280,
    );

    doc.text(
      "Contact : +91 9876543210",

      70,

      287,
    );

    doc.save(`${customerName}_bill.pdf`);
  };

  const shareWhatsApp = () => {
    if (customerNumber === "") {
      alert("Enter WhatsApp Number");

      return;
    }

    const message = `Hello ${customerName},

Your bill from Somnath Agro Agency is ready.

Payment Type : ${paymentType}

Additional Details : ${customerAddress}

Grand Total : Rs ${grandTotal}

Thank You 😄`;

    const whatsappURL = `https://wa.me/91${customerNumber}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank");
  };

  const generateBill = async () => {
    if (customerName === "") {
      alert("Enter customer name");

      return;
    }

    if (billItems.length === 0) {
      alert("Add products");

      return;
    }

    try {
      await axios.post("http://localhost:5000/bills", {
        customerName,
        customerAddress,
        paymentType,
        items: billItems,
        grandTotal,
      });

      alert("Bill Generated");

      setCustomerName("");
      setCustomerAddress("");
      setCustomerNumber("");
      setBillItems([]);

      getProducts();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <h1 className="text-2xl md:text-3xl font-bold mb-8">Bills</h1>

      <div className="bg-white p-5 rounded-xl shadow mb-8">
        <h2 className="text-2xl font-bold mb-5">Create Bill</h2>

        <input
          type="text"
          placeholder="Customer Name"
          className="border p-3 rounded w-full mb-5"
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
        />

        <textarea
          placeholder="Customer Address"
          className="border-2 border-gray-200 p-3 rounded-xl w-full outline-none focus:border-green-600"
          rows={3}
          value={customerAddress}
          onChange={(e) => setCustomerAddress(e.target.value)}
        />

        <input
          type="number"
          placeholder="Customer WhatsApp Number"
          className="border p-3 rounded w-full mb-5"
          value={customerNumber}
          onChange={(e) => setCustomerNumber(e.target.value)}
        />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-5">
          <button
            onClick={() => setPaymentType("Online")}
            className={`px-5 py-3 rounded-xl text-white font-bold w-full ${
              paymentType === "Online" ? "bg-green-700" : "bg-gray-400"
            }`}
          >
            Online
          </button>

          <button
            onClick={() => setPaymentType("Offline")}
            className={`px-5 py-2 rounded text-white ${
              paymentType === "Offline" ? "bg-blue-700" : "bg-gray-400"
            }`}
          >
            Offline
          </button>

          <button
            onClick={() => setPaymentType("Bakki")}
            className={`px-5 py-2 rounded text-white ${
              paymentType === "Bakki" ? "bg-red-700" : "bg-gray-400"
            }`}
          >
            Bakki
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <select
            className="border p-3 rounded"
            value={selectedProduct}
            onChange={(e) => setSelectedProduct(e.target.value)}
          >
            <option value="">Select Product</option>

            {products.map((item) => (
              <option key={item._id} value={item.name}>
                {item.name}
              </option>
            ))}
          </select>

          <input
            type="number"
            placeholder="Quantity"
            className="border p-3 rounded"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
          />

          <button
            onClick={addBillItem}
            className="bg-green-600 text-white rounded"
          >
            Add Item
          </button>
        </div>
      </div>

      <div className="bg-white p-5 rounded-xl shadow">
        <h2 className="text-2xl font-bold mb-5">Bill Items</h2>

        {billItems.length === 0 ? (
          <p className="text-gray-500">No Items Added</p>
        ) : (
          <div className="space-y-4">
            {billItems.map((item, index) => (
              <div
                key={index}
                className="flex flex-col sm:flex-row gap-3 justify-between sm:items-center bg-gray-100 p-4 rounded-xl"
              >
                <div>
                  <p
                    className={`font-bold text-lg ${
                      paymentType === "Bakki"
                        ? "text-red-600"
                        : "text-green-700"
                    }`}
                  >
                    {item.productName}
                  </p>

                  <p className="text-sm text-gray-500">Qty : {item.quantity}</p>
                </div>

                <div className="flex items-center gap-5">
                  <p className="font-bold text-green-700">Rs {item.total}</p>

                  <button
                    onClick={() => deleteBillItem(index)}
                    className="bg-red-500 text-white px-4 py-2 rounded"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="mt-8 flex flex-col lg:flex-row gap-5 justify-between lg:items-center">
          <h2 className="text-3xl font-bold">Total : Rs {grandTotal}</h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full lg:w-auto">
            <button
              onClick={generateBill}
              className="bg-blue-600 text-white px-6 py-3 rounded-xl font-bold w-full"
            >
              Generate Bill
            </button>

            <button
              onClick={downloadPDF}
              className="bg-green-600 text-white px-6 py-3 rounded-xl font-bold w-full"
            >
              Download PDF
            </button>

            <button
              onClick={shareWhatsApp}
              className="bg-green-800 text-white px-6 py-3 rounded-xl font-bold w-full"
            >
              WhatsApp Share
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Bills;
