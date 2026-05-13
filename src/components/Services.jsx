export default function Services() {
  // Data layanan kita simpan dalam array agar rapi dan mudah diubah
  const services = [
    {
      title: "Undangan Online",
      description: "Bagikan momen bahagiamu dengan undangan digital yang interaktif, elegan, dan bisa disebar ke banyak orang tanpa batas.",
      price: "Mulai Rp 100.000",
      icon: (
        // Ikon Amplop / Surat
        <svg className="w-8 h-8 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
    },
    {
      title: "Web Blog Pribadi",
      description: "Bangun personal branding atau simpan tulisan pribadimu di web blog profesional yang cepat, responsif, dan mudah dikelola.",
      price: "Mulai Rp 250.000",
      icon: (
        // Ikon Dokumen / Pena
        <svg className="w-8 h-8 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
        </svg>
      ),
    },
    {
      title: "Toko Online",
      description: "Tingkatkan penjualan bisnis Anda dengan website e-commerce yang dilengkapi katalog rapi dan sistem pemesanan yang mudah.",
      price: "Mulai Rp 500.000",
      icon: (
        // Ikon Tas Belanja
        <svg className="w-8 h-8 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
        </svg>
      ),
    }
  ];

  return (
    // Tambahkan id="layanan" agar tombol di Navbar & Hero bisa scroll ke sini
    <section id="layanan" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Judul Bagian */}
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">Layanan Kami</h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Pilih layanan yang paling sesuai dengan kebutuhan digital Anda. Kami siap membantu mewujudkannya.
          </p>
        </div>

        {/* Grid Kartu Layanan */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="group bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 flex flex-col h-full"
            >
              {/* Ikon dengan efek membesar (scale) saat kartu di-hover */}
              <div className="w-14 h-14 bg-emerald-50 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-emerald-100 transition-all duration-300">
                {service.icon}
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
              <p className="text-gray-600 mb-6 leading-relaxed flex-grow">{service.description}</p>
              
              {/* Harga di bagian paling bawah kartu */}
              <div className="text-emerald-600 font-semibold text-lg border-t border-gray-100 pt-5 mt-auto">
                {service.price}
              </div>
            </div>
          ))}
        </div>
        
      </div>
    </section>
  );
}