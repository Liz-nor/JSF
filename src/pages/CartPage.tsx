import CartDisplay from '../components/CartDisplay';

const CartPage = () => {
  return (
    <div className="w-full max-w-6xl mx-auto px-4 py-8">
      <h2 className="text-left text-3xl mb-6">Your Cart</h2>
      <CartDisplay />
    </div>
  );
};

export default CartPage;
