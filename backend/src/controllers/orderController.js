const orderService = require("../services/order.service.js");
const userService = require("../services/user.service.js");


module.exports = {
    createOrder: async (req, res) => {
        try {
            const order  = req.body;
            const user = req.user;
            if (!order) throw new Error('Please provide valid request body');
            const paymentResponse = await orderService.createOrder(order, user);
            console.log('createOrder response:', paymentResponse);
            return res.status(200).json(paymentResponse);
        } catch (error) {
            console.error('Error in createOrder:', error && error.stack ? error.stack : error);
            if (error instanceof Error) {
                return res.status(400).json({ error: error.message });
            } else {
                return res.status(500).json({ error: 'Internal server error' });
            }
        }
    },

    getAllUserOrders: async (req, res) => {
        try {
            user=req.user
            const userOrders = await orderService.getUserOrders(user._id);
            res.status(200).json(userOrders);
        } catch (error) {
            if (error instanceof Error) {
                res.status(400).json({ error: error.message });
            } else {
                res.status(500).json({ error: 'Internal server error' });
            }
        }
    }
};
