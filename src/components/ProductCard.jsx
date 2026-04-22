import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import useCartStore from "../store/cartStore";

export default function ProductCard({ product }) {
  const addItem = useCartStore((s) => s.addItem);
  const { t } = useTranslation();

  return (
    <div className="group bg-white dark:bg-brown-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 border border-cream-200 dark:border-brown-700">
      <Link to={`/products/${product.id}`} className="block overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500 bg-cream-200 dark:bg-brown-700"
          loading="lazy"
          onError={(e) => { e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300' fill='%23d4a664'%3E%3Crect width='400' height='300'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='serif' font-size='24' fill='%23fff'%3E🧁 Sweet Haven%3C/text%3E%3C/svg%3E"; }}
        />
      </Link>

      <div className="p-4">
        <span className="text-xs font-medium text-pink-500 dark:text-pink-400 uppercase tracking-wider">
          {t(`categories.${product.category}`)}
        </span>
        <Link to={`/products/${product.id}`}>
          <h3 className="font-display text-lg font-semibold text-brown-800 dark:text-cream-100 mt-1 hover:text-pink-500 dark:hover:text-pink-400 transition-colors">
            {t(`product.${product.id}.name`)}
          </h3>
        </Link>
        <p className="text-sm text-brown-500 dark:text-cream-400 mt-1 line-clamp-2">
          {t(`product.${product.id}.description`)}
        </p>

        <div className="flex items-center justify-between mt-4">
          <span className="text-lg font-bold text-brown-800 dark:text-cream-100">
            ${product.price.toFixed(2)}
          </span>
          <button
            onClick={() => addItem(product)}
            className="bg-pink-500 hover:bg-pink-600 text-white px-4 py-2 rounded-full text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-pink-400 focus:ring-offset-2 dark:focus:ring-offset-brown-800"
            aria-label={`${t("products.addToCart")} ${t(`product.${product.id}.name`)}`}
          >
            {t("products.addToCart")}
          </button>
        </div>
      </div>
    </div>
  );
}
