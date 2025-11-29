export default function Contact() {
  return (
    <section id="contact" className="px-6 py-20 max-w-5xl mx-auto">
      <h2 className="text-3xl font-bold mb-6 text-center">Kontak Kami</h2>

      <p className="text-center text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-10">
        Hubungi kami untuk konsultasi, kerja sama proyek, atau pertanyaan lainnya.
      </p>

      <div className="grid md:grid-cols-2 gap-10 items-start">
        {/* BAGIAN INFORMASI */}
        <div className="space-y-4">
          <div>
            <h3 className="text-xl font-semibold">Alamat</h3>
            <p className="text-gray-600 dark:text-gray-300">
              Jl. Contoh No.123, Jakarta, Indonesia
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold">Email</h3>
            <p className="text-gray-600 dark:text-gray-300">support@example.com</p>
          </div>

          <div>
            <h3 className="text-xl font-semibold">Telepon</h3>
            <p className="text-gray-600 dark:text-gray-300">+62 812-3456-7890</p>
          </div>
        </div>

        {/* FORM */}
        <form className="grid gap-4 p-6 rounded-xl bg-gray-100 dark:bg-gray-800 shadow">
          <input
            type="text"
            placeholder="Nama"
            className="input-style"
          />

          <input
            type="email"
            placeholder="Email"
            className="input-style"
          />

          <textarea
            placeholder="Pesan"
            rows={4}
            className="input-style"
          ></textarea>

          <button
            className="px-6 py-2 rounded bg-blue-600 text-white hover:bg-blue-700 transition"
          >
            Kirim
          </button>
        </form>
      </div>
    </section>
  );
}
