import { useState } from "react";
import axios from "axios";

import { FaEye, FaEyeSlash } from "react-icons/fa";

function Login() {
  const [isLogin, setIsLogin] = useState(true);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [shopName, setShopName] = useState("");
  const [shopAddress, setShopAddress] = useState("");
  const [shopMobile, setShopMobile] = useState("");

  console.log("SHOP NAME =", shopName);
  console.log("SHOP ADDRESS =", shopAddress);
  console.log("SHOP MOBILE =", shopMobile);

  const [showPassword, setShowPassword] = useState(false);

  const registerUser = async () => {
    console.log("REGISTER CLICK");
    if (email === "" || password === "" || shopName === "") {
      alert("Please fill all required fields");
      return;
    }

    try {
      const response = await axios.post("http://localhost:5000/register", {
        email,
        password,
        shopName,
        shopAddress,
        shopMobile,
      });

      alert(response.data.message);

      setIsLogin(true);

      setEmail("");
      setPassword("");
      setShopName("");
      setShopAddress("");
      setShopMobile("");
    } catch (error) {
      alert(error.response?.data?.message);
    }
  };

  const loginUser = async () => {
    console.log("LOGIN CLICK");
    if (email === "" || password === "") {
      alert("Please fill all fields");
      return;
    }

    try {
      const response = await axios.post("http://localhost:5000/login", {
        email,
        password,
      });

      alert(response.data.message);

      localStorage.setItem("isLoggedIn", "true");

      localStorage.setItem("userEmail", response.data.user.email);

      localStorage.setItem("shopName", response.data.user.shopName);

      localStorage.setItem("shopAddress", response.data.user.shopAddress);

      localStorage.setItem("shopMobile", response.data.user.shopMobile);

      window.location.href = "/";
    } catch (error) {
      alert(error.response?.data?.message);
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-linear-to-br from-green-500 to-green-800 p-4">
      <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl p-8">
        <h1 className="text-4xl font-bold text-center text-green-700 mb-2">
          Software
        </h1>

        <p className="text-center text-gray-500 mb-8">Welcome Back 😄</p>

        <h2 className="text-2xl font-bold mb-6 text-center">
          {isLogin ? "Login" : "Register"}
        </h2>

        {!isLogin && (
          <>
            <input
              type="text"
              placeholder="Shop Name"
              className="border-2 border-gray-300 focus:border-green-500 outline-none p-3 rounded-xl w-full mb-4"
              value={shopName}
              onChange={(e) => setShopName(e.target.value)}
            />

            <input
              type="text"
              placeholder="Shop Address"
              className="border-2 border-gray-300 focus:border-green-500 outline-none p-3 rounded-xl w-full mb-4"
              value={shopAddress}
              onChange={(e) => setShopAddress(e.target.value)}
            />

            <input
              type="text"
              placeholder="Shop Mobile"
              className="border-2 border-gray-300 focus:border-green-500 outline-none p-3 rounded-xl w-full mb-4"
              value={shopMobile}
              onChange={(e) => setShopMobile(e.target.value)}
            />
          </>
        )}

        <input
          type="email"
          placeholder="Enter Email"
          className="border-2 border-gray-300 focus:border-green-500 outline-none p-3 rounded-xl w-full mb-5"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <div className="relative mb-5">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Enter Password"
            className="border-2 border-gray-300 focus:border-green-500 outline-none p-3 rounded-xl w-full"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-4 top-4 text-gray-500"
          >
            {showPassword ? <FaEyeSlash size={20} /> : <FaEye size={20} />}
          </button>
        </div>

        {isLogin ? (
          <button
            onClick={loginUser}
            className="bg-green-600 hover:bg-green-700 transition text-white w-full py-3 rounded-xl font-bold text-lg"
          >
            Login
          </button>
        ) : (
          <button
            onClick={registerUser}
            className="bg-blue-600 hover:bg-blue-700 transition text-white w-full py-3 rounded-xl font-bold text-lg"
          >
            Register
          </button>
        )}

        <p className="text-center mt-6 text-gray-600">
          {isLogin ? (
            <>
              Don't have account?{" "}
              <button
                onClick={() => setIsLogin(false)}
                className="text-blue-600 font-bold"
              >
                Register
              </button>
            </>
          ) : (
            <>
              Already have account?{" "}
              <button
                onClick={() => setIsLogin(true)}
                className="text-green-600 font-bold"
              >
                Login
              </button>
            </>
          )}
        </p>
      </div>
    </div>
  );
}

export default Login;
