const products = [
  { id: 1, name: "Notebook", price: 599, stock: 20 },
  { id: 2, name: "Pen set", price: 899, stock: 15 },
  { id: 3, name: "Desk lamp", price: 2999, stock: 5 },
]; // price in cents

const carts = {}; // cartId -> { productId: qty }

function addToCart(cartId, productId, qty = 1) {
  const p = products.find((x) => x.id === productId);
  if (!p) throw new Error("Product not found");
  const cart = (carts[cartId] ||= {});
  const next = (cart[productId] || 0) + qty;
  if (qty < 1 || next > p.stock) throw new Error("Invalid quantity or not enough stock");
  cart[productId] = next;
  return cart;
}

function cartTotal(cartId) {
  const cart = carts[cartId] || {};
  return Object.entries(cart).reduce((sum, [id, q]) => sum + products.find((p) => p.id == id).price * q, 0);
}

function checkout(cartId) {
  const cart = carts[cartId];
  if (!cart || !Object.keys(cart).length) throw new Error("Cart is empty");
  const total = cartTotal(cartId);
  for (const [id, q] of Object.entries(cart)) products.find((p) => p.id == id).stock -= q;
  delete carts[cartId];
  return { total, status: "paid" };
}

module.exports = { products, carts, addToCart, cartTotal, checkout };
