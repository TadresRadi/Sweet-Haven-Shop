import { Link, NavLink } from "react-router-dom";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import useCartStore from "../store/cartStore";
import useThemeStore from "../store/themeStore";
import useLangStore from "../store/langStore";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const itemCount = useCartStore((s) => s.getItemCount());
  const { darkMode, toggleDarkMode } = useThemeStore();
  const { lang, setLang } = useLangStore();
  const { t } = useTranslation();

  const linkClass = ({ isActive }) =>
    `transition-colors font-medium ${
      isActive
        ? "text-pink-500 dark:text-pink-400"
        : "text-brown-700 hover:text-pink-500 dark:text-cream-200 dark:hover:text-pink-400"
    }`;

  return (
    <nav className="sticky top-0 z-50 bg-cream-50/90 dark:bg-brown-900/90 backdrop-blur-md border-b border-cream-200 dark:border-brown-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2">
            <span className="text-2xl" role="img" aria-label="cupcake">
              🧁
            </span>
            <span className="font-display text-xl font-bold text-brown-800 dark:text-cream-100">
              Sweet Haven
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <NavLink to="/" className={linkClass} end>
              {t("nav.home")}
            </NavLink>
            <NavLink to="/products" className={linkClass}>
              {t("nav.products")}
            </NavLink>
            <NavLink to="/about" className={linkClass}>
              {t("nav.about")}
            </NavLink>
            <NavLink to="/contact" className={linkClass}>
              {t("nav.contact")}
            </NavLink>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setLang(lang === "en" ? "ar" : "en")}
              className="p-2 rounded-full hover:bg-cream-200 dark:hover:bg-brown-700 transition-colors text-xs font-bold text-brown-700 dark:text-cream-200"
              aria-label={lang === "en" ? t("nav.switchToArabic") : t("nav.switchToEnglish")}
            >
              {lang === "en" ? "عربي" : "EN"}
            </button>

            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-full hover:bg-cream-200 dark:hover:bg-brown-700 transition-colors"
              aria-label={darkMode ? t("nav.toggleLight") : t("nav.toggleDark")}
            >
              {darkMode ? (
                <svg className="w-5 h-5 text-cream-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              ) : (
                <svg className="w-5 h-5 text-brown-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              )}
            </button>

            <Link
              to="/cart"
              className="relative p-2 rounded-full hover:bg-cream-200 dark:hover:bg-brown-700 transition-colors"
              aria-label={t("nav.cart")}
            >
              <svg className="w-5 h-5 text-brown-700 dark:text-cream-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" />
              </svg>
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-pink-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </Link>

            <button
              className="md:hidden p-2 rounded-lg hover:bg-cream-200 dark:hover:bg-brown-700 transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={t("nav.toggleMenu")}
              aria-expanded={mobileOpen}
            >
              <svg className="w-6 h-6 text-brown-700 dark:text-cream-200" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {mobileOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="md:hidden pb-4 border-t border-cream-200 dark:border-brown-700">
            <div className="flex flex-col gap-2 pt-4">
              <NavLink to="/" className={linkClass} onClick={() => setMobileOpen(false)} end>
                {t("nav.home")}
              </NavLink>
              <NavLink to="/products" className={linkClass} onClick={() => setMobileOpen(false)}>
                {t("nav.products")}
              </NavLink>
              <NavLink to="/about" className={linkClass} onClick={() => setMobileOpen(false)}>
                {t("nav.about")}
              </NavLink>
              <NavLink to="/contact" className={linkClass} onClick={() => setMobileOpen(false)}>
                {t("nav.contact")}
              </NavLink>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
