import { useCartStore } from '../store/CartStore';
import { Link, useNavigate } from '@tanstack/react-router';
import { Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import type { SubmitEvent } from 'react';
import CartSummary from './CartSummary';

const inputClass =
  'w-full rounded-md border bg-midnight text-porcelain px-3 py-2 placeholder:text-mist/50 focus:outline-none focus:border-gold';
const labelClass = 'text-sm font-medium text-mist';

function CartDisplay() {
  const items = useCartStore((state) => state.cartItems);
  const removeItem = useCartStore((state) => state.removeFromCart);
  const updateQuantity = useCartStore((state) => state.updateItemQuantity);
  const clearCart = useCartStore((state) => state.clearCart);
  const navigate = useNavigate();

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    clearCart();
    navigate({ to: '/checkoutSuccess' });
  };

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center gap-4 border rounded-lg bg-deep-slate py-16 px-4 text-center">
        <ShoppingBag className="w-12 h-12 text-gold" aria-hidden="true" />
        <p className="text-lg text-porcelain">Your cart is empty.</p>
        <button
          type="button"
          className="bg-gold text-midnight px-8 py-3 rounded-lg font-semibold transition hover:bg-champagne cursor-pointer"
          onClick={() => navigate({ to: '/' })}
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-8 items-start">
      {/* Left: cart items */}
      <section aria-label="Cart items" className="flex flex-col gap-3">
        <ul className="flex flex-col gap-3 m-0 p-0">
          {items.map((item) => (
            <li
              key={item.id}
              className="flex gap-4 m-0 border rounded-lg bg-deep-slate p-4 text-porcelain"
            >
              <img
                className="w-24 aspect-[3/4] object-cover rounded-md shrink-0"
                src={item.image.url}
                alt={item.image.alt || item.title}
              />

              <div className="flex flex-1 flex-col justify-between gap-3 min-w-0">
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <p className="font-semibold truncate">{item.title}</p>
                    <p className="text-sm text-mist">
                      kr {item.price.toFixed(2)},- each
                    </p>
                  </div>
                  <p className="font-semibold whitespace-nowrap">
                    kr {(item.price * item.quantity).toFixed(2)},-
                  </p>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center border rounded-lg">
                    <button
                      onClick={() =>
                        item.quantity > 1
                          ? updateQuantity(item.id, item.quantity - 1)
                          : removeItem(item.id)
                      }
                      aria-label={`Decrease quantity of ${item.title}`}
                      type="button"
                      className="p-2 hover:bg-midnight hover:text-champagne cursor-pointer rounded-l-lg"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-8 text-center" aria-live="polite">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      aria-label={`Increase quantity of ${item.title}`}
                      type="button"
                      className="p-2 hover:bg-midnight hover:text-champagne cursor-pointer rounded-r-lg"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>

                  <button
                    onClick={() => removeItem(item.id)}
                    type="button"
                    aria-label={`Remove ${item.title} from cart`}
                    className="flex items-center gap-1 text-sm text-mist hover:text-red-400 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                    Remove
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <Link
          to="/"
          className="self-start m-0 text-sm text-mist hover:text-champagne transition"
        >
          &larr; Continue shopping
        </Link>
      </section>

      {/* Right: summary + payment, sticks while scrolling on large screens */}
      <aside className="flex flex-col gap-4 lg:sticky lg:top-4">
        <CartSummary />

        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-4 border rounded-lg bg-deep-slate p-5 text-mist"
        >
          <h3 className="text-lg font-semibold">Payment Information</h3>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="nameOnCard" className={labelClass}>
              Name on card
            </label>
            <input
              type="text"
              id="nameOnCard"
              name="nameOnCard"
              autoComplete="cc-name"
              placeholder="Ola Nordmann"
              className={inputClass}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="cardNumber" className={labelClass}>
              Card number
            </label>
            <input
              type="text"
              id="cardNumber"
              name="cardNumber"
              inputMode="numeric"
              autoComplete="cc-number"
              placeholder="1234 5678 9012 3456"
              className={inputClass}
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="expirationDate" className={labelClass}>
                Expiry date
              </label>
              <input
                type="text"
                id="expirationDate"
                name="expirationDate"
                autoComplete="cc-exp"
                placeholder="MM/YY"
                className={inputClass}
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="cvv" className={labelClass}>
                CVV
              </label>
              <input
                type="text"
                id="cvv"
                name="cvv"
                inputMode="numeric"
                autoComplete="cc-csc"
                placeholder="123"
                className={inputClass}
              />
            </div>
          </div>

          <button
            type="submit"
            className="mt-2 w-full bg-gold text-midnight font-semibold py-3 rounded-lg transition hover:bg-champagne cursor-pointer"
          >
            Pay Now
          </button>
        </form>
      </aside>
    </div>
  );
}

export default CartDisplay;
