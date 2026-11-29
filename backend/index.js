const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");
const connectDB = require("./config/db.js");


dotenv.config({ path: path.join(__dirname, ".env") });

connectDB();



const app = express();

const PORT = process.env.PORT || 5000;
const allowedOrigins = [
  "http://localhost:3000",
  process.env.CLIENT_URL,
].filter(Boolean);

// Middlewares
app.use(cors({
  origin: allowedOrigins,
  credentials: true,
}));
app.use(express.json());  
app.use(express.urlencoded({ extended: true }));

// Home Route
app.get("/", (req, res) => {
  res.send("Hello World");
});

app.use('/api/auth', require('./routes/authRoutes.js'));
app.use('/api/products', require('./routes/productRoutes.js'));
app.use('/api/orders', require('./routes/orderRoutes.js'));
app.use('/api/analytics', require('./routes/analyticsRoutes.js'));


// Start Server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
