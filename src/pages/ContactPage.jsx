import { useState } from "react";
import { useTranslation } from "react-i18next";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const { t } = useTranslation();

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setForm({ name: "", email: "", message: "" });
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-cream-100 via-pink-50 to-cream-200 dark:from-brown-800 dark:via-brown-900 dark:to-brown-800 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-brown-800 dark:text-cream-100">
            {t("contact.title")}
          </h1>
          <p className="mt-4 text-brown-600 dark:text-cream-300 text-lg max-w-2xl mx-auto">
            {t("contact.subtitle")}
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div>
            <h2 className="font-display text-2xl font-bold text-brown-800 dark:text-cream-100 mb-6">
              {t("contact.visitUs")}
            </h2>

            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-pink-100 dark:bg-pink-900/30 rounded-xl flex items-center justify-center shrink-0">
                  <svg className="w-6 h-6 text-pink-500 dark:text-pink-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.428 12.428l.701-.701a2 2 0 011.072-1.826L20 8.586l-2.586-2.586-3.315 1.8a2 2 0 01-1.826 1.072l-.701.701-4.229-4.229-1.414 1.414 4.229 4.229-.701.701a2 2 0 01-1.072 1.826L4 15.414 6.586 18l3.315-1.8a2 2 0 011.826-1.072l.701-.701 4.229 4.229 1.414-1.414z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-brown-800 dark:text-cream-100">{t("contact.address")}</h3>
                  <p className="text-brown-500 dark:text-cream-400">
                    {t("contact.addressValue")}
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 bg-cream-300 dark:bg-cream-800/30 rounded-xl flex items-center justify-center shrink-0">
                  <svg className="w-6 h-6 text-brown-600 dark:text-cream-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-brown-800 dark:text-cream-100">{t("contact.phone")}</h3>
                  <a href="tel:+15551234567" className="text-brown-500 dark:text-cream-400 hover:text-pink-500 dark:hover:text-pink-400 transition-colors">
                    (555) 123-4567
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 bg-pink-100 dark:bg-pink-900/30 rounded-xl flex items-center justify-center shrink-0">
                  <svg className="w-6 h-6 text-pink-500 dark:text-pink-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-brown-800 dark:text-cream-100">{t("contact.email")}</h3>
                  <a href="mailto:hello@sweethaven.com" className="text-brown-500 dark:text-cream-400 hover:text-pink-500 dark:hover:text-pink-400 transition-colors">
                    hello@sweethaven.com
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 bg-cream-300 dark:bg-cream-800/30 rounded-xl flex items-center justify-center shrink-0">
                  <svg className="w-6 h-6 text-brown-600 dark:text-cream-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-brown-800 dark:text-cream-100">{t("contact.hours")}</h3>
                  <p className="text-brown-500 dark:text-cream-400">
                    {t("contact.hoursValue")}
                  </p>
                </div>
              </div>
            </div>

            {/* Map placeholder */}
            <div className="mt-8 bg-cream-200 dark:bg-brown-700 rounded-2xl h-64 flex items-center justify-center border border-cream-300 dark:border-brown-600">
              <div className="text-center text-brown-400 dark:text-cream-500">
                <svg className="w-12 h-12 mx-auto mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                </svg>
                <p className="text-sm font-medium">{t("contact.mapPlaceholder")}</p>
                <p className="text-xs mt-1">123 Pastry Lane, Sweetville</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <h2 className="font-display text-2xl font-bold text-brown-800 dark:text-cream-100 mb-6">
              {t("contact.sendMessage")}
            </h2>

            {submitted && (
              <div className="mb-6 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 text-green-700 dark:text-green-300 rounded-xl p-4">
                {t("contact.success")}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-brown-700 dark:text-cream-200 mb-1"
                >
                  {t("contact.name")}
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-xl border border-cream-300 dark:border-brown-600 bg-cream-50 dark:bg-brown-700 text-brown-800 dark:text-cream-100 placeholder-brown-400 dark:placeholder-cream-500 focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-transparent"
                  placeholder={t("contact.namePlaceholder")}
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-brown-700 dark:text-cream-200 mb-1"
                >
                  {t("contact.emailLabel")}
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-xl border border-cream-300 dark:border-brown-600 bg-cream-50 dark:bg-brown-700 text-brown-800 dark:text-cream-100 placeholder-brown-400 dark:placeholder-cream-500 focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-transparent"
                  placeholder={t("contact.emailPlaceholder")}
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-brown-700 dark:text-cream-200 mb-1"
                >
                  {t("contact.message")}
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 rounded-xl border border-cream-300 dark:border-brown-600 bg-cream-50 dark:bg-brown-700 text-brown-800 dark:text-cream-100 placeholder-brown-400 dark:placeholder-cream-500 focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-transparent resize-none"
                  placeholder={t("contact.messagePlaceholder")}
                />
              </div>

              <button
                type="submit"
                className="w-full bg-pink-500 hover:bg-pink-600 text-white py-3 rounded-full font-semibold text-lg transition-colors focus:outline-none focus:ring-2 focus:ring-pink-400 focus:ring-offset-2 dark:focus:ring-offset-brown-900"
              >
                {t("contact.send")}
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
