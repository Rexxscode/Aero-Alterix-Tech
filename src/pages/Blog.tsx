export default function Blog() {
  return (
    <section className="px-6 py-20 max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold mb-6">Blog & News</h2>

      <div className="grid md:grid-cols-3 gap-6">
        {[
          {
            title: "Transformasi Digital 2025",
            desc: "Tren teknologi yang mempercepat pengembangan bisnis.",
          },
          {
            title: "Pentingnya Keamanan Data",
            desc: "Bagaimana perusahaan menjaga data bisnis tetap aman.",
          },
          {
            title: "Perkembangan AI Terbaru",
            desc: "Pemanfaatan AI dalam meningkatkan produktivitas.",
          },
        ].map((post) => (
          <div
            key={post.title}
            className="p-6 bg-gray-100 dark:bg-gray-800 rounded-xl shadow hover:scale-[1.02] transition"
          >
            <h3 className="text-xl font-semibold mb-2">{post.title}</h3>
            <p className="text-gray-600 dark:text-gray-300">{post.desc}</p>
            <button className="mt-3 text-blue-600 dark:text-blue-400 hover:underline">
              Baca Selengkapnya
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
