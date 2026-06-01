import { Link, useLocation, useNavigate } from "react-router-dom";

function Sidebar() {
  const navigate = useNavigate();

  const location = useLocation();

  const logoutUser = () => {
    localStorage.removeItem("isLoggedIn");

    navigate("/login");
  };

  const activeMenu = (path) => {
    return location.pathname === path
      ? "bg-white text-green-700"
      : "text-white hover:bg-green-600";
  };

  return (
    <div className="w-full md:w-65 md:min-h-screen bg-green-700 p-5">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-white">Somnath Agro</h1>

        <p className="text-green-100 mt-1">Management Software</p>
      </div>

      <div className="flex md:flex-col gap-3 overflow-auto">
        <Link
          to="/"
          className={`px-5 py-3 rounded-xl font-semibold transition ${activeMenu("/")}`}
        >
          Dashboard
        </Link>

        <Link
          to="/products"
          className={`px-5 py-3 rounded-xl font-semibold transition ${activeMenu("/products")}`}
        >
          Products
        </Link>

        <Link
          to="/bills"
          className={`px-5 py-3 rounded-xl font-semibold transition ${activeMenu("/bills")}`}
        >
          Bills
        </Link>

        <Link
          to="/history"
          className={`px-5 py-3 rounded-xl font-semibold transition ${activeMenu("/history")}`}
        >
          History
        </Link>

        <Link
          to="/khata"
          className={`px-5 py-3 rounded-xl font-semibold transition ${activeMenu("/khata")}`}
        >
          Khata Book
        </Link>

        <Link
          to="/reports"
          className={`px-5 py-3 rounded-xl font-semibold transition ${activeMenu("/reports")}`}
        >
          Reports
        </Link>
      </div>

      <button
        onClick={logoutUser}
        className="bg-red-500 hover:bg-red-600 transition text-white w-full py-3 rounded-xl font-bold mt-10"
      >
        Logout
      </button>
    </div>
  );
}

export default Sidebar;
