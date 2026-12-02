const test = require("node:test");
const assert = require("node:assert");
const s = require("./store");

test("cart total and checkout reduce stock", () => {
  s.addToCart("c1", 1, 2);
  assert.strictEqual(s.cartTotal("c1"), 1198);
  const before = s.products[0].stock;
  assert.deepStrictEqual(s.checkout("c1"), { total: 1198, status: "paid" });
  assert.strictEqual(s.products[0].stock, before - 2);
});

test("cannot exceed stock", () => {
  assert.throws(() => s.addToCart("c2", 3, 99));
});

test("empty cart cannot checkout", () => {
  assert.throws(() => s.checkout("none"));
});
