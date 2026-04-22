import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import useCartStore from "../store/cartStore";
import OrderTypeSelector from "../components/OrderTypeSelector";

export default function CartPage() {
  const { items, removeItem, updateQuantity, clearCart, getTotal, orderType } =
    useCartStore();

  const total = getTotal();
  const deliveryFee = orderType === "delivery" ? 5.0 : 0;
  const grandTotal = total + deliveryFee;
  const { t } = useTranslation();

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <div className="text-6xl mb-4" role="img" aria-label="empty cart">
          🛒
        </div>
        <h1 className="font-display text-3xl font-bold text-brown-800 dark:text-cream-100">
          {t("cart.empty")}
        </h1>
        <p className="mt-4 text-brown-500 dark:text-cream-400 text-lg">
          {t("cart.emptyDesc")}
        </p>
        <Link
          to="/products"
          className="inline-block mt-6 bg-pink-500 hover:bg-pink-600 text-white px-8 py-3 rounded-full font-semibold transition-colors"
        >
          {t("cart.browseProducts")}
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="font-display text-3xl md:text-4xl font-bold text-brown-800 dark:text-cream-100 mb-8">
        {t("cart.title")}
      </h1>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex gap-4 bg-white dark:bg-brown-800 rounded-2xl p-4 shadow-sm border border-cream-200 dark:border-brown-700"
            >
              <Link to={`/products/${item.id}`} className="shrink-0">
                <img
                  src={item.image}
                  alt={t(`product.${item.id}.name`)}
                  className="w-24 h-24 object-cover rounded-xl bg-cream-200 dark:bg-brown-700"
                  onError={(e) => { e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='96' height='96' fill='%23d4a664'%3E%3Crect width='96' height='96'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-size='32' fill='%23fff'%3E🧁%3C/text%3E%3C/svg%3E"; }}
                />
              </Link>

              <div className="flex-1 min-w-0">
                <Link
                  to={`/products/${item.id}`}
                  className="font-display text-lg font-semibold text-brown-800 dark:text-cream-100 hover:text-pink-500 dark:hover:text-pink-400 transition-colors"
                >
                  {t(`product.${item.id}.name`)}
                </Link>
                <p className="text-sm text-brown-500 dark:text-cream-400 mt-1">
                  {t(`categories.${item.category}`)}
                </p>
                <p className="text-brown-700 dark:text-cream-200 font-bold mt-1">
                  ${item.price.toFixed(2)}
                </p>

                <div className="flex items-center gap-3 mt-3">
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="w-8 h-8 rounded-full bg-cream-200 dark:bg-brown-700 text-brown-700 dark:text-cream-200 flex items-center justify-center hover:bg-cream-300 dark:hover:bg-brown-600 transition-colors"
                    aria-label={`Decrease quantity of ${item.name}`}
                  >
                    −
                  </button>
                  <span className="font-medium text-brown-800 dark:text-cream-100 w-8 text-center">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="w-8 h-8 rounded-full bg-cream-200 dark:bg-brown-700 text-brown-700 dark:text-cream-200 flex items-center justify-center hover:bg-cream-300 dark:hover:bg-brown-600 transition-colors"
                    aria-label={`Increase quantity of ${item.name}`}
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="flex flex-col items-end justify-between">
                <button
                  onClick={() => removeItem(item.id)}
                  className="text-brown-400 hover:text-red-500 dark:text-cream-500 dark:hover:text-red-400 transition-colors"
                  aria-label={`Remove ${item.name} from cart`}
                >
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
                <p className="font-bold text-brown-800 dark:text-cream-100">
                  ${(item.price * item.quantity).toFixed(2)}
                </p>
              </div>
            </div>
          ))}

          <button
            onClick={clearCart}
            className="text-red-500 hover:text-red-600 dark:text-red-400 dark:hover:text-red-300 font-medium text-sm transition-colors"
          >
            {t("cart.clearCart")}
          </button>
        </div>

        {/* Order Summary */}
        <div className="bg-white dark:bg-brown-800 rounded-2xl p-6 shadow-sm border border-cream-200 dark:border-brown-700 h-fit">
          <h2 className="font-display text-xl font-bold text-brown-800 dark:text-cream-100 mb-4">
            {t("cart.orderSummary")}
          </h2>

          <div className="mb-6">
            <h3 className="text-sm font-semibold text-brown-700 dark:text-cream-200 mb-3 uppercase tracking-wider">
              {t("cart.orderType")}
            </h3>
            <OrderTypeSelector />
          </div>

          <div className="space-y-3 text-sm">
            <div className="flex justify-between text-brown-600 dark:text-cream-300">
              <span>{t("cart.subtotal")}</span>
              <span>${total.toFixed(2)}</span>
            </div>
            {orderType === "delivery" && (
              <div className="flex justify-between text-brown-600 dark:text-cream-300">
                <span>{t("cart.deliveryFee")}</span>
                <span>${deliveryFee.toFixed(2)}</span>
              </div>
            )}
            {orderType === "pickup" && (
              <div className="flex justify-between text-green-600 dark:text-green-400">
                <span>{t("orderType.pickup")}</span>
                <span>{t("cart.pickupFree")}</span>
              </div>
            )}
            <div className="border-t border-cream-200 dark:border-brown-700 pt-3">
              <div className="flex justify-between font-bold text-lg text-brown-800 dark:text-cream-100">
                <span>{t("cart.total")}</span>
                <span>${grandTotal.toFixed(2)}</span>
              </div>
            </div>
          </div>

          <button
            onClick={() => alert("This is a frontend demo. No real payment processing.")}
            className="w-full mt-6 bg-pink-500 hover:bg-pink-600 text-white py-3 rounded-full font-semibold text-lg transition-colors focus:outline-none focus:ring-2 focus:ring-pink-400 focus:ring-offset-2 dark:focus:ring-offset-brown-800"
          >
            {t("cart.placeOrder")}
          </button>

          <Link
            to="/products"
            className="block mt-3 text-center text-pink-500 dark:text-pink-400 hover:text-pink-600 dark:hover:text-pink-300 font-medium text-sm transition-colors"
          >
            {t("cart.continueShopping")}
          </Link>
        </div>
      </div>
    </div>
  );
}
