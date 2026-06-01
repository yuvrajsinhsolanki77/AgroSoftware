import { useEffect, useState } from "react";
import axios from "axios";

function Products() {
  const [products, setProducts] = useState([]);

  const [productName, setProductName] = useState("");

  const [sellPrice, setSellPrice] = useState("");

  const [profitMargin, setProfitMargin] = useState("");

  const [stock, setStock] = useState("");

  const [editId, setEditId] = useState(null);

  // SEARCH

  const [search, setSearch] = useState("");

  // GET PRODUCTS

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

  // ADD PRODUCT

  const addProduct = async () => {
    if (
      productName === "" ||
      sellPrice === "" ||
      profitMargin === "" ||
      stock === ""
    ) {
      alert("Please fill all fields");

      return;
    }

    try {
      await axios.post("http://localhost:5000/products", {
        name: productName,
        sellPrice,
        profitMargin,
        stock,
      });

      alert("Product Saved");

      clearForm();

      getProducts();
    } catch (error) {
      console.log(error);
    }
  };

  // DELETE PRODUCT

  const deleteProduct = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/products/${id}`);

      alert("Product Deleted");

      getProducts();
    } catch (error) {
      console.log(error);
    }
  };

  // EDIT PRODUCT

  const editProduct = (item) => {
    setProductName(item.name);

    setSellPrice(item.sellPrice);

    setProfitMargin(item.profitMargin);

    setStock(item.stock);

    setEditId(item._id);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // UPDATE PRODUCT

  const updateProduct = async () => {
    try {
      await axios.put(
        `http://localhost:5000/products/${editId}`,

        {
          name: productName,
          sellPrice,
          profitMargin,
          stock,
        },
      );

      alert("Product Updated");

      clearForm();

      getProducts();
    } catch (error) {
      console.log(error);
    }
  };

  // CLEAR FORM

  const clearForm = () => {
    setProductName("");
    setSellPrice("");
    setProfitMargin("");
    setStock("");

    setEditId(null);
  };

  // FILTER PRODUCTS

  const filteredProducts = products.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div>
      {/* TITLE */}

      <h1 className="text-2xl md:text-3xl font-bold mb-6">Products</h1>

      {/* SEARCH */}

      <input
        type="text"
        placeholder="Search Product..."
        className="border-2 border-gray-200 p-3 rounded-xl w-full mb-6 outline-none focus:border-green-600"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* FORM */}

      <div className="bg-white p-5 rounded-xl shadow mb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <input
            type="text"
            placeholder="Product Name"
            className="border p-3 rounded"
            value={productName}
            onChange={(e) => setProductName(e.target.value)}
          />

          <input
            type="number"
            placeholder="Sell Price"
            className="border p-3 rounded"
            value={sellPrice}
            onChange={(e) => setSellPrice(e.target.value)}
          />

          <input
            type="number"
            placeholder="Profit Margin"
            className="border p-3 rounded"
            value={profitMargin}
            onChange={(e) => setProfitMargin(e.target.value)}
          />

          <input
            type="number"
            placeholder="Stock"
            className="border p-3 rounded"
            value={stock}
            onChange={(e) => setStock(e.target.value)}
          />
        </div>

        {editId ? (
          <button
            onClick={updateProduct}
            className="bg-blue-600 text-white px-5 py-3 rounded-xl mt-5 w-full"
          >
            Update Product
          </button>
        ) : (
          <button
            onClick={addProduct}
            className="bg-green-700 text-white px-5 py-3 rounded-xl mt-5 w-full"
          >
            Save Product
          </button>
        )}
      </div>

      {/* PRODUCTS */}

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
        {filteredProducts.map((item) => (
          <div key={item._id} className="bg-white p-5 rounded-xl shadow">
            <h2 className="text-2xl font-bold mb-4">{item.name}</h2>

            <p className="mb-2">Sell Price : ₹{item.sellPrice}</p>

            <p className="mb-2">Profit : ₹{item.profitMargin}</p>

            <p
              className={`font-bold text-lg ${
                item.stock <= 5 ? "text-red-600" : "text-green-700"
              }`}
            >
              Stock : {item.stock}
            </p>

            <div className="flex flex-col sm:flex-row gap-3 mt-5">
              <button
                onClick={() => editProduct(item)}
                className="bg-blue-500 text-white px-4 py-2 rounded w-full"
              >
                Edit
              </button>

              <button
                onClick={() => deleteProduct(item._id)}
                className="bg-red-500 text-white px-4 py-2 rounded w-full"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;
