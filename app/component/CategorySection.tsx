import { categories } from "../data/categories";

export default function CategorySection() {
  return (
    <section className="py-16 px-6 max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-bold text-orange-700 ">
          Jelajahi Peluang dengan Kategori!
        </h2>
        <button className="text-orange-500 font-medium hover:underline">
          Temukan Lainnya →
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {categories.map((cat, i) => (
          <div
            key={i}
            className="bg-white border shadow-sm rounded-xl p-6 text-center hover:shadow-md transition"
          >
            <h3 className="text-lg font-semibold text-gray-700">{cat.name}</h3>
            <p className="text-sm text-gray-500">{cat.jobs}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
