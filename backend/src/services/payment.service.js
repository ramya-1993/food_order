const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

module.exports = {
  async generatePaymentLink(order) {
    try {
      const session = await stripe.checkout.sessions.create({
        payment_method_types: ['card'],
        mode: 'payment',
        success_url: `http://localhost:3000/payment/success/${order._id}`,
        cancel_url: 'http://localhost:3000/cancel',
        line_items: [
          {
            price_data: {
              currency: process.env.PAYMENT_CURRENCY || 'usd',
              unit_amount: Math.round(order.totalAmount * 100), 
              product_data: {
                name: `Order ${order._id}`,
              },
            },
            quantity: 1,
          },
        ],
        metadata: {
          orderId: order._id.toString(),
        },
        client_reference_id: order._id.toString(),
      });

      console.log('Session:', session);
      return { payment_url: session.url };
    } catch (error) {
      throw new Error(`Failed to generate payment link: ${error.message}`);
    }
  }
};
