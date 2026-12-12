import assert from "node:assert/strict";
import { test } from "node:test";
import { emptyOrder, orderReducer } from "../src/hooks/orderState.ts";

const pizza = { id: 1, name: "Pizza", price: 30 };
const juice = { id: 2, name: "Jugo", price: 15 };
const add = (state, menuItem) => orderReducer(state, { type: "add", menuItem });
const remove = (state, itemId) => orderReducer(state, { type: "remove", itemId });
const chooseTip = (state) => orderReducer(state, { type: "set-tip", tip: 0.2 });

test("accumulates consecutive additions without mutating earlier state", () => {
  const firstOrder = add(emptyOrder, pizza);
  const updatedOrder = add(add(firstOrder, pizza), juice);
  assert.deepEqual(updatedOrder.order, [
    { ...pizza, quantity: 2 },
    { ...juice, quantity: 1 },
  ]);
  assert.equal(firstOrder.order[0].quantity, 1);
  assert.deepEqual(emptyOrder.order, []);
});

test("removing one line keeps the tip while another line remains", () => {
  const currentOrder = chooseTip(add(add(emptyOrder, pizza), juice));
  assert.deepEqual(remove(currentOrder, pizza.id), {
    order: [{ ...juice, quantity: 1 }],
    tip: 0.2,
  });
});

test("removing the last line clears the tip for a new order", () => {
  const clearedOrder = remove(chooseTip(add(emptyOrder, pizza)), pizza.id);
  assert.deepEqual(add(clearedOrder, juice), {
    order: [{ ...juice, quantity: 1 }],
    tip: 0,
  });
});

test("finishing an order clears items and tip", () => {
  const currentOrder = chooseTip(add(emptyOrder, pizza));
  assert.deepEqual(orderReducer(currentOrder, { type: "reset" }), emptyOrder);
});
