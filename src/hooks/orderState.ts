import type { MenuItems, OrderItem } from "../types/index.ts";

export const emptyOrder: { order: OrderItem[]; tip: number } = {
  order: [],
  tip: 0,
};

type OrderState = typeof emptyOrder;
type OrderAction =
  | { type: "add"; menuItem: MenuItems }
  | { type: "remove"; itemId: MenuItems["id"] }
  | { type: "set-tip"; tip: number }
  | { type: "reset" };

export function orderReducer(state: OrderState, action: OrderAction): OrderState {
  switch (action.type) {
    case "add": {
      const existingItem = state.order.find(
        (orderItem) => orderItem.id === action.menuItem.id
      );
      const order = existingItem
        ? state.order.map((orderItem) =>
            orderItem.id === existingItem.id
              ? { ...orderItem, quantity: orderItem.quantity + 1 }
              : orderItem
          )
        : [...state.order, { ...action.menuItem, quantity: 1 }];
      return { ...state, order };
    }
    case "remove": {
      const order = state.order.filter((orderItem) => orderItem.id !== action.itemId);
      return order.length === 0 ? emptyOrder : { ...state, order };
    }
    case "set-tip":
      return { ...state, tip: action.tip };
    case "reset":
      return emptyOrder;
  }
}
