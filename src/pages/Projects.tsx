export default function Projects() {
  return (
    <section className="px-6 py-20 max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold mb-6">Projects Portfolio</h2>

      <div className="grid md:grid-cols-3 gap-6">
        {[
          {
            title: "Astreonix Dashboard",
            tech: "React + Tailwind + Node",
          },
          {
            title: "Axionara LMS",
            tech: "Laravel + Vue + MySQL",
          },
          {
            title: "VoltJournal Platform",
            tech: "Next.js + TypeScript",
          },
        ].map((project) => (
          <div
            key={project.title}
            className="p-6 bg-gray-100 dark:bg-gray-800 rounded-xl shadow hover:scale-[1.02] transition"
          >
            <h3 className="text-xl font-semibold mb-1">{project.title}</h3>
            <p className="text-gray-600 dark:text-gray-300">
              Teknologi: {project.tech}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
