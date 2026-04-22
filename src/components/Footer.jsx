import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="bg-brown-800 dark:bg-brown-950 text-cream-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl" role="img" aria-label="cupcake">🧁</span>
              <span className="font-display text-xl font-bold text-cream-100">
                Sweet Haven
              </span>
            </div>
            <p className="text-cream-300 text-sm leading-relaxed">
              {t("footer.desc")}
            </p>
          </div>

          <div>
            <h3 className="font-display text-lg font-semibold text-cream-100 mb-4">
              {t("footer.quickLinks")}
            </h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-cream-300 hover:text-pink-400 transition-colors text-sm">
                  {t("nav.home")}
                </Link>
              </li>
              <li>
                <Link to="/products" className="text-cream-300 hover:text-pink-400 transition-colors text-sm">
                  {t("nav.products")}
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-cream-300 hover:text-pink-400 transition-colors text-sm">
                  {t("nav.about")}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-cream-300 hover:text-pink-400 transition-colors text-sm">
                  {t("nav.contact")}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-lg font-semibold text-cream-100 mb-4">
              {t("footer.visitUs")}
            </h3>
            <address className="not-italic text-cream-300 text-sm space-y-1">
              <p>{t("footer.address")}</p>
              <p>{t("footer.city")}</p>
              <p className="mt-2">
                <a href="tel:+15551234567" className="hover:text-pink-400 transition-colors">
                  {t("footer.phone")}
                </a>
              </p>
              <p>
                <a href="mailto:hello@sweethaven.com" className="hover:text-pink-400 transition-colors">
                  {t("footer.email")}
                </a>
              </p>
            </address>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-brown-700 text-center text-cream-400 text-sm">
          <p>&copy; {new Date().getFullYear()} {t("footer.copyright")}</p>
        </div>
      </div>
    </footer>
  );
}
