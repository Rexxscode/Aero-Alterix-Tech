export default function Services() {
  const services = [
    {
      title: "Konsultasi",
      desc: "Analisa kebutuhan bisnis, perencanaan sistem, dan rekomendasi teknologi terbaik.",
      features: [
        "Analisis kebutuhan",
        "Riset solusi",
        "Rencana implementasi",
      ],
    },
    {
      title: "Pengembangan Software",
      desc: "Pembuatan aplikasi web, mobile, atau sistem internal sesuai kebutuhan.",
      features: [
        "Custom Web App",
        "Mobile App",
        "Sistem Manajemen",
      ],
    },
    {
      title: "IT Support",
      desc: "Dukungan teknis harian untuk menjaga sistem tetap stabil dan aman.",
      features: [
        "Monitoring sistem",
        "Pemeliharaan rutin",
        "Perbaikan masalah teknis",
      ],
    },
  ];

  return (
    <section id="services" className="px-6 py-20 max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold mb-8 text-center">
        Layanan Kami
      </h2>

      <p className="text-center text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-14">
        Solusi teknologi lengkap untuk mengembangkan bisnis Anda.
      </p>

      <div className="grid md:grid-cols-3 gap-6">
        {services.map((service) => (
          <div
            key={service.title}
            className="p-6 rounded-xl bg-gray-100 dark:bg-gray-800 shadow hover:shadow-lg hover:scale-[1.02] transition"
          >
            <h3 className="text-xl font-semibold mb-2">{service.title}</h3>

            <p className="text-gray-600 dark:text-gray-300 mb-4">
              {service.desc}
            </p>

            <ul className="space-y-2 text-sm">
              {service.features.map((feat) => (
                <li
                  key={feat}
                  className="flex items-center gap-2 text-gray-700 dark:text-gray-300"
                >
                  <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                  {feat}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
