import { useReducer } from "react";
import type { MenuItems } from "../types";
import { emptyOrder, orderReducer } from "./orderState";

export default function useOrder() {
  const [{ order, tip }, dispatch] = useReducer(orderReducer, emptyOrder);

  return {
    order,
    tip,
    addItem: (menuItem: MenuItems) => dispatch({ type: "add", menuItem }),
    removeItem: (itemId: MenuItems["id"]) => dispatch({ type: "remove", itemId }),
    setTip: (tip: number) => dispatch({ type: "set-tip", tip }),
    resetOrder: () => dispatch({ type: "reset" }),
  };
}
