import { useCartStore } from '../store/CartStore';

function CartSummary() {
  const items = useCartStore((state) => state.cartItems);

  const totalItems = items.reduce((total, item) => total + item.quantity, 0);
  const totalPrice = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  if (items.length === 0) {
    return null;
  }

  return (
    <section className="border rounded-lg bg-deep-slate p-5 text-mist flex flex-col gap-3">
      <h3 className="text-lg font-semibold">Order Summary</h3>
      <p className="flex justify-between text-sm">
        <span>Items</span>
        <span>{totalItems}</span>
      </p>
      <p className="flex justify-between items-baseline border-t pt-3">
        <span className="text-porcelain font-semibold">Total</span>
        <span className="text-xl font-semibold text-champagne">
          kr {totalPrice.toFixed(2)},-
        </span>
      </p>
    </section>
  );
}

export default CartSummary;
