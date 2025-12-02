const express = require('express');
const router = express.Router();
const bodyParser = require('body-parser');
const paymentController = require('../controllers/paymentController');

// Stripe requires the raw body to validate the webhook signature.
router.post('/', bodyParser.raw({ type: 'application/json' }), paymentController.handleStripeWebhook);

module.exports = router;
