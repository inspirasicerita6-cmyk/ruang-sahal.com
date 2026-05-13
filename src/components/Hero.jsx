import Link from "next/link";

export default function Hero() {
  return (
    <section className="bg-gray-50 py-24 sm:py-32 flex items-center justify-center min-h-[80vh]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge Opsional (Bisa dihapus jika dirasa terlalu ramai) */}
        <div className="inline-flex items-center px-4 py-2 rounded-full bg-emerald-100 text-emerald-800 text-sm font-semibold mb-8">
          🚀 Solusi Digital Terbaik untuk Anda
        </div>

        {/* Headline */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-emerald-900 tracking-tight leading-tight">
          Wujudkan Website Impianmu dalam <span className="text-emerald-600">Hitungan Hari</span>
        </h1>

        {/* Sub-headline */}
        <p className="mt-6 text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
          Tingkatkan kehadiran digital Anda dengan mudah. Kami menyediakan layanan pembuatan 
          <strong className="text-gray-800 font-semibold"> Undangan Online</strong> yang elegan, 
          <strong className="text-gray-800 font-semibold"> Web Blog Pribadi</strong> yang menarik, hingga 
          <strong className="text-gray-800 font-semibold"> Toko Online</strong> profesional untuk bisnis Anda.
        </p>

        {/* Tombol Aksi */}
        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center">
          {/* Tombol Solid (Lihat Layanan) */}
          <Link
            href="#layanan"
            className="w-full sm:w-auto px-8 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full font-medium transition-all shadow-md hover:shadow-lg text-center"
          >
            Lihat Layanan
          </Link>

          {/* Tombol Outline (Konsultasi Gratis) */}
          <Link
            href="https://wa.me/6282352240356"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-8 py-3.5 bg-transparent border-2 border-emerald-600 text-emerald-700 hover:bg-emerald-50 rounded-full font-medium transition-all text-center"
          >
            Konsultasi Gratis
          </Link>
        </div>
      </div>
    </section>
  );
}