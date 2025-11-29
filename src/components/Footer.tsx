export default function Footer() {
  return (
    <footer className="bg-gray-100 dark:bg-gray-800 py-10 mt-20 border-t border-gray-300 dark:border-gray-700">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-10 text-center md:text-left">

          {/* BRAND */}
          <div>
            <h3 className="text-xl font-bold mb-2">Perusahaan</h3>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              Solusi teknologi modern untuk kebutuhan bisnis Anda.
            </p>
          </div>

          {/* NAVIGASI */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Navigasi</h3>
            <ul className="space-y-2">
              {["Home", "Tentang", "Layanan", "Kontak"].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase()}`}
                    className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* SOCIAL */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Ikuti Kami</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="#"
                  className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition"
                >
                  Github
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* COPYRIGHT */}
        <div className="text-center mt-10 pt-6 border-t border-gray-300 dark:border-gray-700">
          <p className="text-sm text-gray-600 dark:text-gray-400">
            © {new Date().getFullYear()} Perusahaan. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
