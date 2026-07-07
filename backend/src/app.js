const express = require("express");
const cors = require("cors");

const app = express();

const userRoutes = require("./routes/user.routes");
const prodRoutes=require("./routes/product.routes");
const orderRoutes=require("./routes/order.routes");

// Middlewares
app.use(cors());          // <-- FIXED
app.use(express.json());

// Test Route
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "API Running"
    });
});

// User Routes
app.use("/users", userRoutes);
app.use("/products",prodRoutes);
app.use("/orders",orderRoutes);
module.exports = app;