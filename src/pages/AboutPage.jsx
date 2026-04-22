import { useTranslation } from "react-i18next";

export default function AboutPage() {
  const { t } = useTranslation();

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-cream-100 via-pink-50 to-cream-200 dark:from-brown-800 dark:via-brown-900 dark:to-brown-800 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-brown-800 dark:text-cream-100">
            {t("about.title")}
          </h1>
          <p className="mt-4 text-brown-600 dark:text-cream-300 text-lg max-w-2xl mx-auto">
            {t("about.subtitle")}
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <img
            src="https://images.unsplash.com/photo-1556217477-d325251ece38?w=600&h=500&fit=crop"
            alt="Bakery interior with fresh pastries on display"
            className="rounded-2xl shadow-lg w-full h-96 object-cover"
          />
          <div>
            <h2 className="font-display text-3xl font-bold text-brown-800 dark:text-cream-100 mb-4">
              {t("about.storyTitle")}
            </h2>
            <div className="space-y-4 text-brown-600 dark:text-cream-300 leading-relaxed">
              <p>{t("about.storyP1")}</p>
              <p>{t("about.storyP2")}</p>
              <p>{t("about.storyP3")}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-cream-100 dark:bg-brown-800 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold text-brown-800 dark:text-cream-100 text-center mb-12">
            {t("about.valuesTitle")}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white dark:bg-brown-900 rounded-2xl p-8 shadow-sm border border-cream-200 dark:border-brown-700">
              <div className="w-12 h-12 bg-pink-100 dark:bg-pink-900/30 rounded-xl flex items-center justify-center mb-4">
                <span className="text-2xl" role="img" aria-label="wheat">🌾</span>
              </div>
              <h3 className="font-display text-xl font-semibold text-brown-800 dark:text-cream-100 mb-2">
                {t("about.qualityTitle")}
              </h3>
              <p className="text-brown-500 dark:text-cream-400">
                {t("about.qualityDesc")}
              </p>
            </div>

            <div className="bg-white dark:bg-brown-900 rounded-2xl p-8 shadow-sm border border-cream-200 dark:border-brown-700">
              <div className="w-12 h-12 bg-cream-300 dark:bg-cream-800/30 rounded-xl flex items-center justify-center mb-4">
                <span className="text-2xl" role="img" aria-label="hands">🤲</span>
              </div>
              <h3 className="font-display text-xl font-semibold text-brown-800 dark:text-cream-100 mb-2">
                {t("about.handcraftedTitle")}
              </h3>
              <p className="text-brown-500 dark:text-cream-400">
                {t("about.handcraftedDesc")}
              </p>
            </div>

            <div className="bg-white dark:bg-brown-900 rounded-2xl p-8 shadow-sm border border-cream-200 dark:border-brown-700">
              <div className="w-12 h-12 bg-pink-100 dark:bg-pink-900/30 rounded-xl flex items-center justify-center mb-4">
                <span className="text-2xl" role="img" aria-label="heart">❤️</span>
              </div>
              <h3 className="font-display text-xl font-semibold text-brown-800 dark:text-cream-100 mb-2">
                {t("about.communityTitle")}
              </h3>
              <p className="text-brown-500 dark:text-cream-400">
                {t("about.communityDesc")}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="font-display text-3xl font-bold text-brown-800 dark:text-cream-100 text-center mb-12">
          {t("about.teamTitle")}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { name: "Marie Laurent", roleKey: "about.founder", emoji: "👩‍🍳" },
            { name: "James Chen", roleKey: "about.sousChef", emoji: "👨‍🍳" },
            { name: "Sofia Rivera", roleKey: "about.decorator", emoji: "🎂" },
            { name: "Tom Baker", roleKey: "about.deliveryManager", emoji: "🚚" },
          ].map((member) => (
            <div
              key={member.name}
              className="bg-white dark:bg-brown-800 rounded-2xl p-6 text-center shadow-sm border border-cream-200 dark:border-brown-700"
            >
              <div className="w-20 h-20 bg-cream-200 dark:bg-brown-700 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl" role="img" aria-label={t(member.roleKey)}>
                  {member.emoji}
                </span>
              </div>
              <h3 className="font-display text-lg font-semibold text-brown-800 dark:text-cream-100">
                {member.name}
              </h3>
              <p className="text-sm text-brown-500 dark:text-cream-400 mt-1">
                {t(member.roleKey)}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
