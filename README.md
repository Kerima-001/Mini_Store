# Mini Store
Catalog, cart, checkout, and a key-protected admin endpoint.
```bash
npm install && npm start     # http://localhost:3000
npm test
```
Set `STRIPE_KEY=sk_test_...` to use Stripe test mode; without it, payment is simulated.
Admin: `curl -X PUT localhost:3000/api/admin/products/1 -H "x-admin-key: admin123" -H "Content-Type: application/json" -d '{"stock":50}'`
Next steps: database, user accounts, order history, real admin UI.
