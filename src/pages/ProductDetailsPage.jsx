import { useParams, Link } from "react-router-dom";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import products from "../data/products";
import useCartStore from "../store/cartStore";
import OrderTypeSelector from "../components/OrderTypeSelector";

export default function ProductDetailsPage() {
  const { id } = useParams();
  const product = products.find((p) => p.id === Number(id));
  const addItem = useCartStore((s) => s.addItem);
  const [added, setAdded] = useState(false);
  const { t } = useTranslation();

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h1 className="font-display text-3xl font-bold text-brown-800 dark:text-cream-100">
          {t("productDetails.notFound")}
        </h1>
        <p className="mt-4 text-brown-500 dark:text-cream-400">
          {t("productDetails.notFoundDesc")}
        </p>
        <Link
          to="/products"
          className="inline-block mt-6 text-pink-500 hover:text-pink-600 dark:text-pink-400 font-medium"
        >
          {t("productDetails.backToProducts")}
        </Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    addItem(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <nav className="mb-6" aria-label="Breadcrumb">
        <ol className="flex items-center gap-2 text-sm text-brown-500 dark:text-cream-400">
          <li>
            <Link to="/" className="hover:text-pink-500 dark:hover:text-pink-400 transition-colors">
              {t("nav.home")}
            </Link>
          </li>
          <li>/</li>
          <li>
            <Link to="/products" className="hover:text-pink-500 dark:hover:text-pink-400 transition-colors">
              {t("nav.products")}
            </Link>
          </li>
          <li>/</li>
          <li className="text-brown-800 dark:text-cream-200 font-medium">{t(`product.${product.id}.name`)}</li>
        </ol>
      </nav>

      {/* Product */}
      <div className="grid md:grid-cols-2 gap-10">
        <div className="overflow-hidden rounded-2xl">
          <img
            src={product.image}
            alt={t(`product.${product.id}.name`)}
            className="w-full h-80 md:h-[500px] object-cover bg-cream-200 dark:bg-brown-700"
            onError={(e) => { e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300' fill='%23d4a664'%3E%3Crect width='400' height='300'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='serif' font-size='24' fill='%23fff'%3E🧁 Sweet Haven%3C/text%3E%3C/svg%3E"; }}
          />
        </div>

        <div className="flex flex-col justify-center">
          <span className="text-sm font-medium text-pink-500 dark:text-pink-400 uppercase tracking-wider">
            {t(`categories.${product.category}`)}
          </span>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-brown-800 dark:text-cream-100 mt-2">
            {t(`product.${product.id}.name`)}
          </h1>
          <p className="text-2xl font-bold text-brown-700 dark:text-cream-200 mt-4">
            ${product.price.toFixed(2)}
          </p>
          <p className="mt-4 text-brown-600 dark:text-cream-300 leading-relaxed">
            {t(`product.${product.id}.description`)}
          </p>

          {/* Order Type */}
          <div className="mt-8">
            <h3 className="text-sm font-semibold text-brown-700 dark:text-cream-200 mb-3 uppercase tracking-wider">
              {t("productDetails.orderType")}
            </h3>
            <OrderTypeSelector />
          </div>

          {/* Add to Cart */}
          <button
            onClick={handleAddToCart}
            className={`mt-8 w-full py-3 rounded-full font-semibold text-lg transition-all focus:outline-none focus:ring-2 focus:ring-pink-400 focus:ring-offset-2 dark:focus:ring-offset-brown-900 ${
              added
                ? "bg-green-500 text-white"
                : "bg-pink-500 hover:bg-pink-600 text-white"
            }`}
            aria-label={`${t("productDetails.addToCart")} ${t(`product.${product.id}.name`)}`}
          >
            {added ? t("productDetails.added") : t("productDetails.addToCart")}
          </button>

          <Link
            to="/cart"
            className="mt-3 text-center text-pink-500 dark:text-pink-400 hover:text-pink-600 dark:hover:text-pink-300 font-medium transition-colors"
          >
            {t("productDetails.viewCart")}
          </Link>
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="font-display text-2xl font-bold text-brown-800 dark:text-cream-100 mb-6">
            {t("productDetails.youMightAlsoLike")}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {related.map((p) => (
              <Link
                key={p.id}
                to={`/products/${p.id}`}
                className="group bg-white dark:bg-brown-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all border border-cream-200 dark:border-brown-700"
              >
                <img
                  src={p.image}
                  alt={t(`product.${p.id}.name`)}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500 bg-cream-200 dark:bg-brown-700"
                  loading="lazy"
                  onError={(e) => { e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300' fill='%23d4a664'%3E%3Crect width='400' height='300'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='serif' font-size='24' fill='%23fff'%3E🧁 Sweet Haven%3C/text%3E%3C/svg%3E"; }}
                />
                <div className="p-4">
                  <h3 className="font-display text-lg font-semibold text-brown-800 dark:text-cream-100">
                    {t(`product.${p.id}.name`)}
                  </h3>
                  <p className="text-brown-600 dark:text-cream-300 font-bold mt-1">
                    ${p.price.toFixed(2)}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
