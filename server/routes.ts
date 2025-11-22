import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { stripeService } from "./stripeService";

export async function registerRoutes(app: Express): Promise<Server> {
  app.get('/api/products-with-prices', async (req, res) => {
    try {
      const rows = await storage.listProductsWithPrices();

      const productsMap = new Map();
      for (const row of rows) {
        if (!productsMap.has(row.product_id)) {
          productsMap.set(row.product_id, {
            id: row.product_id,
            name: row.product_name,
            description: row.product_description,
            active: row.product_active,
            metadata: row.product_metadata,
            prices: []
          });
        }
        if (row.price_id) {
          productsMap.get(row.product_id).prices.push({
            id: row.price_id,
            unit_amount: row.unit_amount,
            currency: row.currency,
            recurring: row.recurring,
            active: row.price_active,
            metadata: row.price_metadata,
          });
        }
      }

      res.json({ data: Array.from(productsMap.values()) });
    } catch (error) {
      console.error('Error fetching products:', error);
      res.status(500).json({ error: 'Failed to fetch products' });
    }
  });

  app.post('/api/checkout', async (req, res) => {
    try {
      const { priceId, customerEmail } = req.body;

      if (!priceId || !customerEmail) {
        return res.status(400).json({ error: 'Missing priceId or customerEmail' });
      }

      const price = await storage.getPrice(priceId);
      if (!price) {
        return res.status(404).json({ error: 'Price not found' });
      }

      const mode = price.recurring ? 'subscription' : 'payment';

      const session = await stripeService.createCheckoutSession({
        customerEmail,
        priceId,
        successUrl: `${req.protocol}://${req.get('host')}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
        cancelUrl: `${req.protocol}://${req.get('host')}/checkout/cancel`,
        mode,
      });

      res.json({ url: session.url });
    } catch (error) {
      console.error('Error creating checkout session:', error);
      res.status(500).json({ error: 'Failed to create checkout session' });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
