import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="text-2xl font-bold text-emerald-600 tracking-tight">
              Ruang Sahal
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8 items-center">
            <Link href="#layanan" className="text-gray-600 hover:text-emerald-600 font-medium transition-colors">
              Layanan
            </Link>
            <Link href="#portofolio" className="text-gray-600 hover:text-emerald-600 font-medium transition-colors">
              Portofolio
            </Link>
            <Link href="#kontak" className="text-gray-600 hover:text-emerald-600 font-medium transition-colors">
              Kontak
            </Link>
          </div>

          {/* Tombol Pesan Sekarang */}
          <div className="flex items-center">
            <Link
              href="https://wa.me/6282352240356"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2 rounded-full font-medium transition-colors shadow-sm hover:shadow-md"
            >
              Pesan Sekarang
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}