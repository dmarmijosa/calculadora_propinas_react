import type { MenuItems, OrderItem } from "../types";
import { formatCurrency } from "../helpers";
type OrderContentsProps = {
  order: OrderItem[];
  removeItem: (itemId: MenuItems["id"]) => void;
};
export const OrderContents = ({ order, removeItem }: OrderContentsProps) => {
  return (
    <div>
      <h2 className=" font-black text-4xl">Consumo</h2>
      <div className="space-y-3">
        {order.map((orderItem) => {
          return (
            <div
              key={orderItem.id}
              className="flex justify-between items-center border-t border-gray-200 py-5 last-of-type:border-b"
            >
              <div>
                <p className="text-lg">
                  {orderItem.name} - {formatCurrency(orderItem.price)}
                </p>
                <p className=" font-black">
                  Cantidad: {orderItem.quantity} -{" "}
                  {formatCurrency(orderItem.price * orderItem.quantity)}
                </p>
              </div>
              <button
                type="button"
                aria-label={`Eliminar ${orderItem.name} del consumo`}
                onClick={() => removeItem(orderItem.id)}
                className="bg-red-700 h-8 w-8 rounded-full text-white active:bg-red-900 font-black"
              >
                x
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
