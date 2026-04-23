import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import products from "../data/products";
import ProductCard from "../components/ProductCard";

const featured = products.slice(0, 4);

export default function HomePage() {
  const { t } = useTranslation();

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-cream-100/90 via-pink-50/90 to-cream-200/90 dark:from-brown-800/90 dark:via-brown-900/90 dark:to-brown-800/90">
        <video 
          className="absolute inset-0 z-0 w-full h-full object-cover opacity-20 dark:opacity-30"
          autoPlay
          loop
          muted
          playsInline
        >
          <source src="https://upload.wikimedia.org/wikipedia/commons/4/4c/Croissant_making.webm" type="video/webm" />
          <source src="/src/assets/images/hero-bg.mp4" type="video/mp4" />
        </video>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-brown-800 dark:text-cream-100 leading-tight">
                {t("home.heroTitle1")}
                <span className="text-pink-500 dark:text-pink-400"> {t("home.heroTitle2")}</span>,
                {t("home.heroTitle3")}
                <span className="text-pink-500 dark:text-pink-400"> {t("home.heroTitle4")}</span>
              </h1>
              <p className="mt-6 text-lg text-brown-600 dark:text-cream-300 leading-relaxed max-w-lg">
                {t("home.heroDesc")}
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  to="/products"
                  className="bg-pink-500 hover:bg-pink-600 text-white px-8 py-3 rounded-full font-semibold text-lg transition-colors focus:outline-none focus:ring-2 focus:ring-pink-400 focus:ring-offset-2 dark:focus:ring-offset-brown-900"
                >
                  {t("home.orderNow")}
                </Link>
                <Link
                  to="/about"
                  className="border-2 border-brown-400 dark:border-cream-400 text-brown-700 dark:text-cream-200 px-8 py-3 rounded-full font-semibold text-lg hover:bg-brown-100 dark:hover:bg-brown-700 transition-colors"
                >
                  {t("home.ourStory")}
                </Link>
              </div>
            </div>

            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <img
                  src="/src/assets/images/hero-croissant.jpg"
                  alt="Freshly baked croissants"
                  className="rounded-2xl shadow-lg w-full h-64 object-cover"
                />
                <img
                  src="/src/assets/images/hero-macarons.jpg"
                  alt="Colorful macarons"
                  className="rounded-2xl shadow-lg w-full h-64 object-cover mt-8"
                />
                <img
                  src="/src/assets/images/hero-tiramisu.jpg"
                  alt="Delicious tiramisu"
                  className="rounded-2xl shadow-lg w-full h-64 object-cover -mt-4"
                />
                <img
                  src="/src/assets/images/hero-red-velvet.jpg"
                  alt="Red velvet cake"
                  className="rounded-2xl shadow-lg w-full h-64 object-cover mt-4"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-cream-50 dark:from-brown-900 to-transparent" />
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-brown-800 dark:text-cream-100">
            {t("home.featuredTitle")}
          </h2>
          <p className="mt-3 text-brown-500 dark:text-cream-400 text-lg">
            {t("home.featuredDesc")}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            to="/products"
            className="inline-block border-2 border-pink-500 text-pink-500 dark:border-pink-400 dark:text-pink-400 px-8 py-3 rounded-full font-semibold hover:bg-pink-50 dark:hover:bg-pink-900/20 transition-colors"
          >
            {t("home.viewAll")}
          </Link>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-cream-100 dark:bg-brown-800 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-brown-800 dark:text-cream-100 text-center mb-12">
            {t("home.whyTitle")}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-pink-100 dark:bg-pink-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-pink-500 dark:text-pink-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 className="font-display text-xl font-semibold text-brown-800 dark:text-cream-100 mb-2">
                {t("home.whyMadeTitle")}
              </h3>
              <p className="text-brown-500 dark:text-cream-400">
                {t("home.whyMadeDesc")}
              </p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-cream-300 dark:bg-cream-800/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-brown-600 dark:text-cream-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="font-display text-xl font-semibold text-brown-800 dark:text-cream-100 mb-2">
                {t("home.whyFreshTitle")}
              </h3>
              <p className="text-brown-500 dark:text-cream-400">
                {t("home.whyFreshDesc")}
              </p>
            </div>

            <div className="text-center p-6">
              <div className="w-16 h-16 bg-pink-100 dark:bg-pink-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-pink-500 dark:text-pink-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
                </svg>
              </div>
              <h3 className="font-display text-xl font-semibold text-brown-800 dark:text-cream-100 mb-2">
                {t("home.whyDeliveryTitle")}
              </h3>
              <p className="text-brown-500 dark:text-cream-400">
                {t("home.whyDeliveryDesc")}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <div className="bg-gradient-to-r from-pink-500 to-pink-600 dark:from-pink-600 dark:to-pink-700 rounded-3xl p-10 md:p-16">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white">
            {t("home.ctaTitle")}
          </h2>
          <p className="mt-4 text-pink-100 text-lg max-w-2xl mx-auto">
            {t("home.ctaDesc")}
          </p>
          <Link
            to="/products"
            className="inline-block mt-8 bg-white text-pink-600 px-8 py-3 rounded-full font-semibold text-lg hover:bg-cream-100 transition-colors"
          >
            {t("home.browseProducts")}
          </Link>
        </div>
      </section>
    </div>
  );
}
