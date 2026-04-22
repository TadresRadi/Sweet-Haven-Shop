import { useState, useMemo } from "react";
import { useTranslation } from "react-i18next";
import products, { categories } from "../data/products";
import ProductCard from "../components/ProductCard";

export default function ProductsPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sortBy, setSortBy] = useState("default");
  const { t } = useTranslation();

  const filtered = useMemo(() => {
    let result = products;

    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }

    if (category !== "All") {
      result = result.filter((p) => p.category === category);
    }

    switch (sortBy) {
      case "price-asc":
        result = [...result].sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result = [...result].sort((a, b) => b.price - a.price);
        break;
      case "name":
        result = [...result].sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        break;
    }

    return result;
  }, [search, category, sortBy]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="text-center mb-10">
        <h1 className="font-display text-3xl md:text-4xl font-bold text-brown-800 dark:text-cream-100">
          {t("products.title")}
        </h1>
        <p className="mt-2 text-brown-500 dark:text-cream-400 text-lg">
          {t("products.desc")}
        </p>
      </div>

      {/* Filters */}
      <div className="bg-white dark:bg-brown-800 rounded-2xl p-4 md:p-6 mb-8 shadow-sm border border-cream-200 dark:border-brown-700">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="flex-1">
            <label htmlFor="search" className="sr-only">
              {t("products.search")}
            </label>
            <div className="relative">
              <svg
                className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-brown-400 dark:text-cream-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
              <input
                id="search"
                type="text"
                placeholder={t("products.search")}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-cream-300 dark:border-brown-600 bg-cream-50 dark:bg-brown-700 text-brown-800 dark:text-cream-100 placeholder-brown-400 dark:placeholder-cream-500 focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-transparent"
              />
            </div>
          </div>

          {/* Category */}
          <div>
            <label htmlFor="category" className="sr-only">
              {t("products.filterCategory")}
            </label>
            <select
              id="category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full md:w-48 py-2.5 px-4 rounded-xl border border-cream-300 dark:border-brown-600 bg-cream-50 dark:bg-brown-700 text-brown-800 dark:text-cream-100 focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-transparent"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {t(`categories.${cat}`)}
                </option>
              ))}
            </select>
          </div>

          {/* Sort */}
          <div>
            <label htmlFor="sort" className="sr-only">
              {t("products.sortBy")}
            </label>
            <select
              id="sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full md:w-48 py-2.5 px-4 rounded-xl border border-cream-300 dark:border-brown-600 bg-cream-50 dark:bg-brown-700 text-brown-800 dark:text-cream-100 focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-transparent"
            >
              <option value="default">{t("products.sortDefault")}</option>
              <option value="price-asc">{t("products.priceAsc")}</option>
              <option value="price-desc">{t("products.priceDesc")}</option>
              <option value="name">{t("products.nameAz")}</option>
            </select>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-2 mt-4">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                category === cat
                  ? "bg-pink-500 text-white"
                  : "bg-cream-200 dark:bg-brown-700 text-brown-600 dark:text-cream-300 hover:bg-pink-100 dark:hover:bg-brown-600"
              }`}
            >
              {t(`categories.${cat}`)}
            </button>
          ))}
        </div>
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-brown-400 dark:text-cream-500 text-lg">
            {t("products.noResults")}
          </p>
          <button
            onClick={() => {
              setSearch("");
              setCategory("All");
            }}
            className="mt-4 text-pink-500 hover:text-pink-600 dark:text-pink-400 font-medium"
          >
            {t("products.clearFilters")}
          </button>
        </div>
      ) : (
        <>
          <p className="text-sm text-brown-500 dark:text-cream-400 mb-6">
            {t("products.showing")} {filtered.length} {filtered.length === 1 ? t("products.product") : t("products.products")}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
