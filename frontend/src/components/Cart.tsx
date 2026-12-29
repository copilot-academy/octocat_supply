import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useTheme } from '../context/ThemeContext';

function formatCurrency(amount: number) {
  return `$${amount.toFixed(2)}`;
}

export default function Cart() {
  const { darkMode } = useTheme();
  const {
    items,
    couponApplied,
    setQuantity,
    removeItem,
    applyCoupon,
    subtotal,
    discount,
    shipping,
    grandTotal,
  } = useCart();
  const [couponCode, setCouponCode] = useState('');
  const [couponMessage, setCouponMessage] = useState('');

  const handleCoupon = () => {
    const applied = applyCoupon(couponCode);
    setCouponMessage(applied ? 'Coupon applied' : 'Invalid coupon code');
  };

  const surface = darkMode ? 'bg-gray-900 text-light' : 'bg-white text-gray-800';
  const inset = darkMode ? 'bg-gray-800' : 'bg-gray-100';
  const border = darkMode ? 'border-gray-700' : 'border-gray-200';

  return (
    <div
      className={`min-h-screen pt-20 pb-16 px-4 ${darkMode ? 'bg-dark' : 'bg-gray-100'} transition-colors duration-300`}
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h1 className={`text-3xl font-bold ${darkMode ? 'text-light' : 'text-gray-800'}`}>
            My Cart
          </h1>
          <Link to="/products" className="text-primary hover:text-accent font-medium">
            Continue Shopping
          </Link>
        </div>

        {items.length === 0 ? (
          <div
            className={`${surface} rounded-lg border ${border} py-20 text-center shadow-sm`}
            role="status"
          >
            <p className="text-lg font-semibold mb-4">Your cart is empty</p>
            <Link
              to="/products"
              className="inline-block rounded-full bg-primary px-6 py-3 text-white hover:bg-accent"
            >
              Browse Products
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,2fr)_minmax(280px,1fr)] gap-6">
            <section className={`${surface} rounded-lg overflow-hidden shadow-lg`} aria-label="Cart items">
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className={`${inset} ${border} border-b`}>
                      <th className="px-4 py-4 text-left">S. No.</th>
                      <th className="px-4 py-4 text-left">Product Image</th>
                      <th className="px-4 py-4 text-left">Product Name</th>
                      <th className="px-4 py-4 text-left">Unit Price</th>
                      <th className="px-4 py-4 text-left">Quantity</th>
                      <th className="px-4 py-4 text-left">Total</th>
                      <th className="px-4 py-4 text-left">Remove</th>
                    </tr>
                  </thead>
                  <tbody>
                    {items.map((item, index) => {
                      const unitPrice = item.discount
                        ? item.price * (1 - item.discount)
                        : item.price;
                      return (
                        <tr
                          key={item.productId}
                          className={`${border} border-b ${darkMode ? 'hover:bg-gray-800/60' : 'hover:bg-gray-50'} transition-colors`}
                        >
                          <td className="px-4 py-5">{index + 1}</td>
                          <td className="px-4 py-5">
                            <div className={`h-24 w-24 rounded ${inset} p-2`}>
                              <img
                                src={`/${item.imgName}`}
                                alt={item.name}
                                className="h-full w-full object-contain"
                              />
                            </div>
                          </td>
                          <td className="px-4 py-5 font-semibold">{item.name}</td>
                          <td className="px-4 py-5">{formatCurrency(unitPrice)}</td>
                          <td className="px-4 py-5">
                            <div className={`inline-flex items-center rounded-lg ${inset}`}>
                              <button
                                type="button"
                                className="h-10 w-10 hover:text-primary"
                                onClick={() => setQuantity(item.productId, item.quantity - 1)}
                                aria-label={`Decrease quantity of ${item.name}`}
                              >
                                -
                              </button>
                              <span className="w-8 text-center" aria-label={`Quantity of ${item.name}`}>
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                className="h-10 w-10 hover:text-primary"
                                onClick={() => setQuantity(item.productId, item.quantity + 1)}
                                aria-label={`Increase quantity of ${item.name}`}
                              >
                                +
                              </button>
                            </div>
                          </td>
                          <td className="px-4 py-5">{formatCurrency(unitPrice * item.quantity)}</td>
                          <td className="px-4 py-5">
                            <button
                              type="button"
                              onClick={() => removeItem(item.productId)}
                              className="text-primary hover:text-accent"
                              aria-label={`Remove ${item.name}`}
                            >
                              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M3 6h18M8 6V3h8v3m-9 0 1 15h8l1-15M10 10v7m4-7v7" />
                              </svg>
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              <div className="md:hidden divide-y divide-gray-700">
                {items.map((item) => {
                  const unitPrice = item.discount
                    ? item.price * (1 - item.discount)
                    : item.price;
                  return (
                    <article key={item.productId} className="p-4 flex gap-4">
                      <img src={`/${item.imgName}`} alt={item.name} className={`h-20 w-20 rounded ${inset} object-contain p-2`} />
                      <div className="flex-1">
                        <div className="flex justify-between gap-3">
                          <h2 className="font-semibold">{item.name}</h2>
                          <button type="button" onClick={() => removeItem(item.productId)} className="text-primary" aria-label={`Remove ${item.name}`}>
                            Remove
                          </button>
                        </div>
                        <p className="mt-1">{formatCurrency(unitPrice)} each</p>
                        <div className="mt-3 flex items-center justify-between">
                          <div className={`inline-flex items-center rounded-lg ${inset}`}>
                            <button type="button" className="h-9 w-9" onClick={() => setQuantity(item.productId, item.quantity - 1)} aria-label={`Decrease quantity of ${item.name}`}>-</button>
                            <span className="w-8 text-center">{item.quantity}</span>
                            <button type="button" className="h-9 w-9" onClick={() => setQuantity(item.productId, item.quantity + 1)} aria-label={`Increase quantity of ${item.name}`}>+</button>
                          </div>
                          <strong>{formatCurrency(unitPrice * item.quantity)}</strong>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>

              <div className={`${inset} p-4 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between`}>
                <div className="flex flex-wrap gap-2">
                  <label htmlFor="coupon-code" className="sr-only">Coupon code</label>
                  <input
                    id="coupon-code"
                    value={couponCode}
                    onChange={(event) => setCouponCode(event.target.value)}
                    placeholder="Coupon code"
                    className={`${surface} border ${border} rounded-lg px-3 py-2 w-40 focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none`}
                  />
                  <button type="button" onClick={handleCoupon} className="rounded-full bg-primary px-5 py-2 text-white hover:bg-accent">
                    Apply Coupon
                  </button>
                </div>
                {couponMessage && <p role="status" className={couponApplied ? 'text-primary' : 'text-red-500'}>{couponMessage}</p>}
                <button type="button" onClick={() => setCouponMessage('Cart updated')} className="rounded-full bg-primary px-6 py-2 text-white hover:bg-accent">
                  Update Cart
                </button>
              </div>
            </section>

            <aside className={`${surface} rounded-lg p-6 h-fit shadow-lg`} aria-label="Order summary">
              <h2 className="text-2xl font-bold mb-5">Order Summary</h2>
              <dl className="space-y-1">
                <div className={`flex justify-between border-b ${border} py-3`}>
                  <dt>Subtotal</dt>
                  <dd>{formatCurrency(subtotal)}</dd>
                </div>
                <div className={`flex justify-between border-b ${border} py-3`}>
                  <dt>{couponApplied ? 'Discount (5%)' : 'Discount'}</dt>
                  <dd>{discount > 0 ? `-${formatCurrency(discount)}` : formatCurrency(0)}</dd>
                </div>
                <div className={`flex justify-between border-b ${border} py-3`}>
                  <dt>Shipping</dt>
                  <dd>{formatCurrency(shipping)}</dd>
                </div>
                <div className="flex justify-between py-4 text-lg font-bold">
                  <dt>Grand total</dt>
                  <dd>{formatCurrency(grandTotal)}</dd>
                </div>
              </dl>
              <button
                type="button"
                onClick={() => setCouponMessage('Checkout is not available in this demo')}
                className="mt-3 w-full rounded-full bg-primary px-6 py-3 text-white hover:bg-accent"
              >
                Proceed To Checkout
              </button>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
