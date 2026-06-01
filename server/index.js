require("dotenv").config();

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const Product = require("./models/Product");
const Bill = require("./models/Bill");
const User = require("./models/User");
const Khata = require("./models/Khata");

const app = express();

app.use(cors());
app.use(express.json());

mongoose
  .connect(process.env.MONGO_URL)

  .then(() => {
    console.log("MongoDB Connected");
  })

  .catch((error) => {
    console.log(error);
  });

app.get("/", (req, res) => {
  res.send("Backend Running");
});

app.post("/register", async (req, res) => {
  try {
    const { email, password, shopName, shopAddress, shopMobile } = req.body;

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        success: false,

        message: "User Already Exists",
      });
    }

    const newUser = new User({
      email,
      password,
      shopName,
      shopAddress,
      shopMobile,
    });

    await newUser.save();

    res.status(201).json({
      success: true,

      message: "Register Success",
    });
  } catch (error) {
    res.status(500).json({
      success: false,

      message: error.message,
    });
  }
});

app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({
        success: false,

        message: "User Not Found",
      });
    }

    if (user.password !== password) {
      return res.status(400).json({
        success: false,

        message: "Wrong Password",
      });
    }

    res.status(200).json({
      success: true,

      message: "Login Success",

      user,
    });
  } catch (error) {
    res.status(500).json({
      success: false,

      message: error.message,
    });
  }
});

app.post("/products", async (req, res) => {
  try {
    const product = new Product(req.body);

    await product.save();

    res.status(201).json({
      success: true,

      message: "Product Added",

      product,
    });
  } catch (error) {
    res.status(500).json({
      success: false,

      message: error.message,
    });
  }
});

app.get("/products", async (req, res) => {
  try {
    const products = await Product.find();

    res.status(200).json({
      success: true,

      products,
    });
  } catch (error) {
    res.status(500).json({
      success: false,

      message: error.message,
    });
  }
});

app.put("/products/:id", async (req, res) => {
  try {
    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,

      req.body,

      {
        new: true,
      },
    );

    res.status(200).json({
      success: true,

      message: "Product Updated",

      updatedProduct,
    });
  } catch (error) {
    res.status(500).json({
      success: false,

      message: error.message,
    });
  }
});

app.delete("/products/:id", async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,

      message: "Product Deleted",
    });
  } catch (error) {
    res.status(500).json({
      success: false,

      message: error.message,
    });
  }
});

app.post("/bills", async (req, res) => {
  try {
    const { customerName, customerAddress, paymentType, items, grandTotal } =
      req.body;

    const bill = new Bill({
      customerName,
      customerAddress,
      paymentType,
      items,
      grandTotal,
    });

    await bill.save();

    for (const item of items) {
      const product = await Product.findOne({
        name: item.productName,
      });

      if (product) {
        product.stock = product.stock - item.quantity;

        await product.save();
      }
    }

    res.status(201).json({
      success: true,

      message: "Bill Generated",

      bill,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,

      message: error.message,
    });
  }
});

app.get("/bills", async (req, res) => {
  try {
    const bills = await Bill.find();

    res.status(200).json({
      success: true,

      bills,
    });
  } catch (error) {
    res.status(500).json({
      success: false,

      message: error.message,
    });
  }
});

app.delete("/bills/:id", async (req, res) => {
  try {
    await Bill.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,

      message: "Bill Deleted",
    });
  } catch (error) {
    res.status(500).json({
      success: false,

      message: error.message,
    });
  }
});

app.delete("/all-bills", async (req, res) => {
  try {
    await Bill.deleteMany();

    res.status(200).json({
      success: true,

      message: "All History Deleted",
    });
  } catch (error) {
    res.status(500).json({
      success: false,

      message: error.message,
    });
  }
});

app.post("/khata", async (req, res) => {
  try {
    const { customerName, mobileNumber } = req.body;

    const newKhata = new Khata({
      customerName,
      mobileNumber,
    });

    await newKhata.save();

    res.status(201).json({
      success: true,

      message: "Customer Added",
    });
  } catch (error) {
    res.status(500).json({
      success: false,

      message: error.message,
    });
  }
});

app.get("/khata", async (req, res) => {
  try {
    const khatas = await Khata.find();

    res.status(200).json({
      success: true,

      khatas,
    });
  } catch (error) {
    res.status(500).json({
      success: false,

      message: error.message,
    });
  }
});

app.put("/khata/:id", async (req, res) => {
  try {
    const { type, amount } = req.body;

    const khata = await Khata.findById(req.params.id);

    if (!khata) {
      return res.status(404).json({
        success: false,

        message: "Khata Not Found",
      });
    }

    khata.transactions.push({
      type,
      amount,
    });

    if (type === "Bakki") {
      khata.remainingAmount = khata.remainingAmount + Number(amount);
    }

    if (type === "Payment") {
      khata.remainingAmount = khata.remainingAmount - Number(amount);
    }

    await khata.save();

    res.status(200).json({
      success: true,

      message: "Khata Updated",
    });
  } catch (error) {
    res.status(500).json({
      success: false,

      message: error.message,
    });
  }
});

app.delete("/khata/:id", async (req, res) => {
  try {
    await Khata.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,

      message: "Khata Deleted",
    });
  } catch (error) {
    res.status(500).json({
      success: false,

      message: error.message,
    });
  }
});

app.delete("/all-khata", async (req, res) => {
  try {
    await Khata.deleteMany();

    res.status(200).json({
      success: true,

      message: "All Khata Removed",
    });
  } catch (error) {
    res.status(500).json({
      success: false,

      message: error.message,
    });
  }
});

app.get("/dashboard", async (req, res) => {
  try {
    const totalProducts = await Product.countDocuments();

    const totalBills = await Bill.countDocuments();

    const products = await Product.find();

    const lowStockProducts = products.filter((item) => item.stock <= 5);

    const bills = await Bill.find();

    let totalSales = 0;

    bills.forEach((bill) => {
      totalSales = totalSales + bill.grandTotal;
    });

    let totalProfit = 0;

    bills.forEach((bill) => {
      bill.items.forEach((item) => {
        const product = products.find((p) => p.name === item.productName);

        if (product) {
          totalProfit = totalProfit + product.profitMargin * item.quantity;
        }
      });
    });

    const today = new Date();

    today.setHours(0, 0, 0, 0);

    const todayBills = bills.filter((bill) => {
      const billDate = new Date(bill.createdAt);

      billDate.setHours(0, 0, 0, 0);

      return billDate.getTime() === today.getTime();
    });

    let todaySales = 0;

    todayBills.forEach((bill) => {
      todaySales = todaySales + bill.grandTotal;
    });

    let todayProfit = 0;

    todayBills.forEach((bill) => {
      bill.items.forEach((item) => {
        const product = products.find((p) => p.name === item.productName);

        if (product) {
          todayProfit = todayProfit + product.profitMargin * item.quantity;
        }
      });
    });

    const khatas = await Khata.find();

    let totalBakki = 0;

    khatas.forEach((item) => {
      totalBakki = totalBakki + item.remainingAmount;
    });

    res.status(200).json({
      success: true,

      dashboard: {
        totalProducts,

        totalBills,

        totalSales,

        totalProfit,

        todaySales,

        todayProfit,

        totalBakki,

        lowStock: lowStockProducts.length,

        lowStockProducts,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,

      message: error.message,
    });
  }
});

app.listen(5000, () => {
  console.log("Server Running On Port 5000");
});
