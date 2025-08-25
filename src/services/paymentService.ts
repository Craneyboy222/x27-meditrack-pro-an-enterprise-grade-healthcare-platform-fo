import Stripe from 'stripe';
import { Request, Response, NextFunction } from 'express';
const stripe = new Stripe('your-stripe-secret-key', { apiVersion: '2020-08-27' });

class PaymentService {
  async createPaymentIntent(req: Request, res: Response, next: NextFunction) {
    try {
      const { amount, currency } = req.body;
      const paymentIntent = await stripe.paymentIntents.create({
        amount,
        currency
      });
      res.status(200).json(paymentIntent);
    } catch (error) {
      next(error);
    }
  }

  async handleWebhook(req: Request, res: Response, next: NextFunction) {
    const sig = req.headers['stripe-signature'];
    let event;

    try {
      event = stripe.webhooks.constructEvent(req.body, sig, 'your-webhook-signing-secret');
      // Handle the event
      console.log('Webhook event:', event);
      res.json({ received: true });
    } catch (err) {
      console.error('Webhook error:', err.message);
      res.status(400).send(`Webhook Error: ${err.message}`);
    }
  }
}

export default new PaymentService();