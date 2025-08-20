const express = require("express");
const cors = require("cors"); // a middleware that allows requests from different origins
const app = express();
require("dotenv").config();
const sequelize = require("./config/db"); // database connection

const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/users');
const productRoutes = require('./routes/product');
const favoriteRoutes = require('./routes/favoriteRoutes');
const cartRoutes = require('./routes/cart');
const performanceTestRoutes = require('./routes/performanceTest');

const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());//middleware to parse json bodies in the request

//routes
app.use('/auth', authRoutes); 
app.use('/users', userRoutes);
app.use('/products', productRoutes);
app.use('/favorite', favoriteRoutes);
app.use('/cart', cartRoutes);
app.use('/performancetest', performanceTestRoutes);

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://192.168.1.185:${PORT}`);
});

sequelize.sync();

module.exports = app;

