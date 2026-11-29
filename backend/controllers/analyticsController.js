const Order = require('../model/Order.js');
const User = require('../model/User.js');
const Product = require('../model/Product.js');

const getAdminStats = async (req, res) => {
    try {
        const totalOrders = await Order.countDocuments({});
        const totalUsers = await User.countDocuments({});
        const totalProducts = await Product.countDocuments({});
        const orders = await Order.find({});

        const totalRevenueData = orders.reduce((acc, order) => acc + order.totalAmount, 0);
        res.json({
            totalUsers,
            totalOrders,
            totalProducts,
            totalRevenue: totalRevenueData
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}


module.exports = {
    getAdminStats
};