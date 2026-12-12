import type { OrderItem } from "../types";
import { formatCurrency } from "../helpers";

type OrderTotalProps = {
  order: OrderItem[];
  tip: number;
  resetOrder: () => void;
};
export const OrderTotal = ({ order, tip, resetOrder }: OrderTotalProps) => {
  const subtotalAmount = order.reduce(
    (subtotal, orderItem) => subtotal + orderItem.quantity * orderItem.price,
    0
  );
  const tipAmount = subtotalAmount * tip;
  const totalAmount = subtotalAmount + tipAmount;
  return (
    <>
      <div className="space-y-3">
        <h2 className=" font-black text-2xl">Totales y Propina</h2>
        <p>
          Subtotal a pagar:{" "}
          <span className=" font-bold">{formatCurrency(subtotalAmount)}</span>
        </p>
        <p>
          Propina:{" "}
          <span className=" font-bold">{formatCurrency(tipAmount)}</span>
        </p>
        <p>
          Total a pagar:{" "}
          <span className=" font-bold">{formatCurrency(totalAmount)}</span>
        </p>
      </div>
      <button
        className="w-full bg-black text-white p-3 mt-10 font-bold rounded-lg disabled:opacity-10"
        disabled={totalAmount === 0}
        onClick={resetOrder}
      >
        Guardar Orden
      </button>
    </>
  );
};
