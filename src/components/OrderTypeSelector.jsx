import { useTranslation } from "react-i18next";
import useCartStore from "../store/cartStore";

export default function OrderTypeSelector() {
  const orderType = useCartStore((s) => s.orderType);
  const setOrderType = useCartStore((s) => s.setOrderType);
  const { t } = useTranslation();

  return (
    <div className="flex gap-3" role="radiogroup" aria-label="Order type">
      <button
        onClick={() => setOrderType("delivery")}
        className={`flex items-center gap-2 px-4 py-3 rounded-xl border-2 transition-all font-medium text-sm ${
          orderType === "delivery"
            ? "border-pink-500 bg-pink-50 text-pink-700 dark:bg-pink-900/30 dark:text-pink-300 dark:border-pink-400"
            : "border-cream-300 bg-white text-brown-600 hover:border-pink-300 dark:border-brown-600 dark:bg-brown-800 dark:text-cream-300 dark:hover:border-pink-400"
        }`}
        role="radio"
        aria-checked={orderType === "delivery"}
      >
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
        </svg>
        {t("orderType.delivery")}
      </button>

      <button
        onClick={() => setOrderType("pickup")}
        className={`flex items-center gap-2 px-4 py-3 rounded-xl border-2 transition-all font-medium text-sm ${
          orderType === "pickup"
            ? "border-pink-500 bg-pink-50 text-pink-700 dark:bg-pink-900/30 dark:text-pink-300 dark:border-pink-400"
            : "border-cream-300 bg-white text-brown-600 hover:border-pink-300 dark:border-brown-600 dark:bg-brown-800 dark:text-cream-300 dark:hover:border-pink-400"
        }`}
        role="radio"
        aria-checked={orderType === "pickup"}
      >
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
        {t("orderType.pickup")}
      </button>
    </div>
  );
}
