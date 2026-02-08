import React, { useMemo } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
import CartItemBtn from '../Components/CartItemBtn';
import { useCart, useUpdateCart, useRemoveFromCart, useClearCart } from '../hooks/useCart';
import { Button } from '../Components/common/Button';
import { Loader } from '../Components/common/Loader';
import { BsTrash3, BsLightningFill, BsCartX } from 'react-icons/bs';

function Cart() {
  const navigate = useNavigate();
  const { data: cartData, isLoading } = useCart();
  const { updateCart, isPending: isUpdating } = useUpdateCart();
  const { removeFromCart, isPending: isRemoving } = useRemoveFromCart();
  const { clearCart } = useClearCart();

  const cartItems = useMemo(() => cartData?.data?.items || [], [cartData]);

  const totals = useMemo(() => {
    const subtotal = cartItems.reduce((acc, item) => acc + (item.productId?.selling_price || 0) * item.quantity, 0);
    const shipping = subtotal > 0 && subtotal < 100 ? 15 : 0;
    const tax = subtotal * 0.08;
    return { subtotal, shipping, tax, total: subtotal + shipping + tax };
  }, [cartItems]);

  if (isLoading) return <Loader />;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-3xl font-display font-extrabold text-gray-900 mb-8 tracking-tight">
          Shopping <span className="text-primary-600">Cart</span>
        </h1>

        {cartItems.length > 0 ? (
          <div className="lg:grid lg:grid-cols-12 lg:gap-12 items-start">

            {/* Cart Items List */}
            <div className="lg:col-span-8 space-y-6">
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                  <span className="text-sm font-bold text-gray-500 uppercase tracking-widest">
                    {cartItems.length} Item{cartItems.length !== 1 ? 's' : ''}
                  </span>
                  <button
                    onClick={() => clearCart()}
                    className="text-sm font-semibold text-red-500 hover:text-red-600 flex items-center space-x-2 transition-colors"
                  >
                    <BsCartX className="w-4 h-4" />
                    <span>Clear Cart</span>
                  </button>
                </div>

                <div className="divide-y divide-gray-100">
                  {cartItems.map((item) => (
                    <div key={item._id} className="p-6 flex flex-col sm:flex-row sm:items-center gap-6">
                      {/* Product Image */}
                      <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-xl bg-gray-50 border border-gray-100 overflow-hidden flex-shrink-0">
                        <img
                          src={item.productId?.image}
                          alt={item.productId?.name}
                          className="w-full h-full object-contain"
                        />
                      </div>

                      {/* Details */}
                      <div className="flex-1 min-w-0">
                        <NavLink
                          to={`/si/${item.productId?._id}`}
                          className="text-lg font-bold text-gray-900 hover:text-primary-600 transition-colors line-clamp-1 block mb-1"
                        >
                          {item.productId?.name}
                        </NavLink>
                        <p className="text-sm text-gray-500 mb-4 capitalize">
                          Category: {item.productId?.category?.name || 'Comics'}
                        </p>

                        <div className="flex flex-wrap items-center gap-6">
                          <CartItemBtn
                            amount={item.quantity}
                            setDecrease={() => updateCart({ productId: item.productId?._id, quantity: item.quantity - 1 })}
                            setIncrease={() => updateCart({ productId: item.productId?._id, quantity: item.quantity + 1 })}
                            disabled={isUpdating}
                          />

                          <div className="flex items-center space-x-4">
                            <span className="text-xl font-bold text-primary-700">
                              ${(item.productId?.selling_price * item.quantity).toFixed(2)}
                            </span>
                            <span className="text-sm text-gray-400">
                              (${item.productId?.selling_price} each)
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Remove Button */}
                      <button
                        onClick={() => removeFromCart(item.productId?._id)}
                        className="p-2 text-gray-400 hover:text-red-500 transition-colors self-start sm:self-center"
                        disabled={isRemoving}
                        title="Remove item"
                      >
                        <BsTrash3 className="w-5 h-5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-between items-center py-4 px-6 bg-primary-50 rounded-2xl border border-primary-100">
                <span className="text-sm font-bold text-primary-700 uppercase tracking-widest">Free Shipping Goal</span>
                <span className="text-sm font-medium text-primary-600">
                  {totals.subtotal >= 100
                    ? '🎉 You qualify for FREE shipping!'
                    : `Add $${(100 - totals.subtotal).toFixed(2)} more for free shipping`}
                </span>
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-4 mt-12 lg:mt-0">
              <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 sticky top-24">
                <h2 className="text-xl font-bold text-gray-900 mb-8 pb-4 border-b">Order Summary</h2>

                <div className="space-y-4 mb-8">
                  <div className="flex justify-between text-gray-600 font-medium">
                    <span>Subtotal</span>
                    <span>${totals.subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-600 font-medium">
                    <span>Estimated Shipping</span>
                    <span>{totals.shipping === 0 ? 'FREE' : `$${totals.shipping.toFixed(2)}`}</span>
                  </div>
                  <div className="flex justify-between text-gray-600 font-medium">
                    <span>Estimated Tax (8%)</span>
                    <span>${totals.tax.toFixed(2)}</span>
                  </div>
                  <div className="border-t border-dashed pt-4 mt-4 flex justify-between text-2xl font-display font-extrabold text-gray-900">
                    <span>Total</span>
                    <span className="text-primary-700">${totals.total.toFixed(2)}</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <Button className="w-full flex items-center justify-center space-x-2 py-4 h-auto text-lg">
                    <BsLightningFill className="w-5 h-5" />
                    <span>CHECKOUT NOW</span>
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full py-4 h-auto text-sm"
                    onClick={() => navigate('/')}
                  >
                    CONTINUE SHOPPING
                  </Button>
                </div>

                <div className="mt-8 grid grid-cols-2 gap-4">
                  <div className="text-center p-3 bg-gray-50 rounded-xl">
                    <span className="text-xl block mb-1">🏦</span>
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Secure Payment</span>
                  </div>
                  <div className="text-center p-3 bg-gray-50 rounded-xl">
                    <span className="text-xl block mb-1">🔒</span>
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">SSL Encrypted</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        ) : (
          <div className="text-center py-24 bg-white rounded-3xl border border-dashed border-gray-300">
            <div className="text-8xl mb-8">🛒</div>
            <h2 className="text-2xl font-extrabold text-gray-900 mb-2">Your cart is empty</h2>
            <p className="text-gray-500 mb-10 max-w-sm mx-auto">
              Looks like you haven't added anything to your cart yet. Browse our selection and find something epic!
            </p>
            <Button size="lg" onClick={() => navigate('/')}>
              Explore Comics
            </Button>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default Cart;