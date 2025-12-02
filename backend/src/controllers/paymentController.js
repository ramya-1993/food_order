const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const Payment = require('../models/payment.model');
const Order = require('../models/order.model');

module.exports = {
  async handleStripeWebhook(req, res) {
    const sig = req.headers['stripe-signature'];
    let event;
    try {
      event = stripe.webhooks.constructEvent(req.body, sig, process.env.STRIPE_WEBHOOK_SECRET);
    } catch (err) {
      console.error('Webhook signature verification failed.', err.message);
      return res.status(400).send(`Webhook Error: ${err.message}`);
    }

    // Handle the checkout.session.completed event
    if (event.type === 'checkout.session.completed') {
      const session = event.data.object;
      const orderId = session.metadata && session.metadata.orderId;
      try {
        const payment = new Payment({
          orderId,
          paymentMethod: (session.payment_method_types || ['card']).join(','),
          paymentStatus: session.payment_status || 'paid',
          totalAmount: (session.amount_total || 0) / 100,
        });
        const savedPayment = await payment.save();

        const order = await Order.findById(orderId);
        if (order) {
          order.payment = savedPayment._id;
          order.orderStatus = 'PAID';
          await order.save();
        }
      } catch (err) {
        console.error('Error saving payment/order after webhook:', err);
        return res.status(500).send();
      }
    }

    // Return a 200 response to acknowledge receipt of the event
    res.json({ received: true });
  },
};
