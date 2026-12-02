const express = require("express");
const store = require("./store");
const app = express();
app.use(express.json());
app.use(express.static("public"));

const ADMIN_KEY = process.env.ADMIN_KEY || "admin123";
const wrap = (fn) => (req, res) => { try { res.json(fn(req)); } catch (e) { res.status(400).json({ error: e.message }); } };

app.get("/api/products", (_, res) => res.json(store.products));
app.post("/api/cart/:cartId", wrap((r) => store.addToCart(r.params.cartId, r.body.productId, r.body.qty)));
app.get("/api/cart/:cartId", wrap((r) => ({ items: store.carts[r.params.cartId] || {}, total: store.cartTotal(r.params.cartId) })));

// Stripe test mode when STRIPE_KEY is set; otherwise a simulated payment.
app.post("/api/checkout/:cartId", async (req, res) => {
  try {
    if (process.env.STRIPE_KEY) {
      const stripe = require("stripe")(process.env.STRIPE_KEY);
      const total = store.cartTotal(req.params.cartId);
      const intent = await stripe.paymentIntents.create({ amount: total, currency: "usd", payment_method: "pm_card_visa", confirm: true, automatic_payment_methods: { enabled: true, allow_redirects: "never" } });
      if (intent.status !== "succeeded") throw new Error("Payment failed");
    }
    res.json(store.checkout(req.params.cartId));
  } catch (e) { res.status(400).json({ error: e.message }); }
});

// Admin: update stock (requires x-admin-key header)
app.put("/api/admin/products/:id", (req, res) => {
  if (req.get("x-admin-key") !== ADMIN_KEY) return res.status(403).json({ error: "Forbidden" });
  const p = store.products.find((x) => x.id == req.params.id);
  if (!p) return res.status(404).json({ error: "Not found" });
  Object.assign(p, { stock: req.body.stock ?? p.stock, price: req.body.price ?? p.price });
  res.json(p);
});

if (require.main === module) app.listen(3000, () => console.log("Store on http://localhost:3000"));
module.exports = app;
