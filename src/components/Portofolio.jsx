export default function Portfolio() {
  // Data portofolio, bisa kamu ubah judul dan deskripsinya nanti
  const portfolios = [
    {
      title: "Web E-Commerce Warung",
      category: "Toko Online",
      description: "Platform toko online responsif dengan katalog produk yang rapi untuk memudahkan pelanggan berbelanja.",
    },
    {
      title: "Blog Tulisan Pribadi",
      category: "Blog Pribadi",
      description: "Website blog minimalis dan cepat, dirancang khusus untuk kenyamanan membaca artikel dan karya tulis.",
    },
    {
      title: "Undangan Pernikahan Elegan",
      category: "Undangan Online",
      description: "Desain undangan digital interaktif yang dilengkapi dengan hitung mundur, galeri foto, dan peta lokasi.",
    }
  ];

  return (
    // Tambahkan id="portofolio" agar navigasi dari Navbar bisa langsung scroll ke sini
    <section id="portofolio" className="py-24 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Judul Bagian */}
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">Portofolio Kami</h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Beberapa hasil karya website dan desain digital yang telah kami kembangkan.
          </p>
        </div>

        {/* Grid Kartu Portofolio (3 Kolom) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {portfolios.map((item, index) => (
            <div 
              key={index} 
              className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group flex flex-col"
            >
              {/* Gambar Placeholder (Kotak Abu-abu) */}
              {/* Nanti ganti <div> ini dengan tag <img src="..." /> atau <Image /> dari Next.js */}
              <div className="w-full h-56 bg-gray-200 flex flex-col items-center justify-center text-gray-400 group-hover:bg-gray-300 transition-colors">
                <svg className="w-10 h-10 mb-2 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span className="text-sm font-medium">Tempat Gambar<br/>(800x600 px)</span>
              </div>

              {/* Konten Teks Portofolio */}
              <div className="p-6 flex-grow flex flex-col">
                {/* Label Kategori */}
                <div className="mb-4">
                  <span className="inline-block px-3 py-1 bg-emerald-50 text-emerald-600 text-xs font-bold rounded-full tracking-wide uppercase">
                    {item.category}
                  </span>
                </div>
                
                {/* Judul & Deskripsi */}
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-emerald-600 transition-colors">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4 flex-grow">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}