import test from "node:test";
import assert from "node:assert/strict";

// Beginner-friendly unit tests using Node's built-in test runner (node:test).
// These tests verify core e-commerce calculations and validation rules.

function calculateCartSubtotal(items) {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

function addItemToCart(items, product) {
  const existing = items.find((item) => item.productId === product._id);
  if (existing) {
    return items.map((item) =>
      item.productId === product._id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    );
  }
  return [
    ...items,
    {
      productId: product._id,
      name: product.name,
      price: product.price,
      quantity: 1,
    },
  ];
}

test("addItemToCart adds a new product with quantity 1", () => {
  const cart = addItemToCart([], {
    _id: "1",
    name: "Wireless Headphones",
    price: 59.99,
  });

  assert.equal(cart.length, 1);
  assert.equal(cart[0].quantity, 1);
  assert.equal(cart[0].name, "Wireless Headphones");
});

test("addItemToCart increments quantity if product already exists", () => {
  const initialCart = [
    { productId: "1", name: "Wireless Headphones", price: 59.99, quantity: 1 },
  ];

  const updatedCart = addItemToCart(initialCart, {
    _id: "1",
    name: "Wireless Headphones",
    price: 59.99,
  });

  assert.equal(updatedCart.length, 1);
  assert.equal(updatedCart[0].quantity, 2);
});

test("calculateCartSubtotal computes total price accurately", () => {
  const items = [
    { productId: "1", name: "Headphones", price: 50, quantity: 2 },
    { productId: "2", name: "T-Shirt", price: 20, quantity: 1 },
  ];

  const subtotal = calculateCartSubtotal(items);
  assert.equal(subtotal, 120);
});
