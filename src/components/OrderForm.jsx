"use client";

import { useState } from "react";

export default function OrderForm() {
  // State untuk menyimpan data yang diketik oleh pengguna
  const [formData, setFormData] = useState({
    nama: "",
    whatsapp: "",
    layanan: "",
    pesan: "",
  });

  // Fungsi untuk menangani perubahan input
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Fungsi untuk mengirim pesan ke WhatsApp
  const handleSubmit = (e) => {
    e.preventDefault(); // Mencegah halaman reload
    
    // Nomor WhatsApp-mu (tanpa tanda + atau 0 di depan)
    const nomorWA = "6282352240356";
    
    // Format pesan yang akan dikirim ke WA
    const teksWA = `Halo Ruang Sahal! Saya tertarik untuk menggunakan jasa pembuatan website.%0A%0A*Nama:* ${formData.nama}%0A*No. WhatsApp:* ${formData.whatsapp}%0A*Pilihan Layanan:* ${formData.layanan}%0A*Pesan/Kebutuhan:* ${formData.pesan}%0A%0AMohon info lebih lanjut. Terima kasih!`;
    
    // Buka tab baru ke link WhatsApp
    window.open(`https://wa.me/${nomorWA}?text=${teksWA}`, "_blank");
  };

  return (
    // id="kontak" agar link di Navbar bisa scroll ke sini
    <section id="kontak" className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Judul Form */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">Mulai Proyek Anda</h2>
          <p className="mt-4 text-lg text-gray-600">
            Isi formulir di bawah ini dan kami akan segera menghubungi Anda melalui WhatsApp.
          </p>
        </div>

        {/* Kartu Formulir dengan Latar Putih */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8 md:p-12 max-w-2xl mx-auto">
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Input Nama Lengkap */}
            <div>
              <label htmlFor="nama" className="block text-sm font-medium text-gray-700 mb-2">
                Nama Lengkap
              </label>
              <input
                type="text"
                id="nama"
                name="nama"
                required
                value={formData.nama}
                onChange={handleChange}
                placeholder="Masukkan nama Anda"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-transparent transition-all duration-200"
              />
            </div>

            {/* Input Nomor WhatsApp */}
            <div>
              <label htmlFor="whatsapp" className="block text-sm font-medium text-gray-700 mb-2">
                Nomor WhatsApp
              </label>
              <input
                type="tel"
                id="whatsapp"
                name="whatsapp"
                required
                value={formData.whatsapp}
                onChange={handleChange}
                placeholder="Contoh: 08123456789"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-transparent transition-all duration-200"
              />
            </div>

            {/* Dropdown Pilihan Layanan */}
            <div>
              <label htmlFor="layanan" className="block text-sm font-medium text-gray-700 mb-2">
                Pilihan Layanan
              </label>
              <select
                id="layanan"
                name="layanan"
                required
                value={formData.layanan}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-transparent transition-all duration-200"
              >
                <option value="" disabled>Pilih layanan yang dibutuhkan</option>
                <option value="Undangan Online">Undangan Online</option>
                <option value="Web Blog Pribadi">Web Blog Pribadi</option>
                <option value="Toko Online">Toko Online</option>
                <option value="Custom / Lainnya">Custom / Lainnya</option>
              </select>
            </div>

            {/* Textarea Pesan/Deskripsi */}
            <div>
              <label htmlFor="pesan" className="block text-sm font-medium text-gray-700 mb-2">
                Pesan / Deskripsi Kebutuhan
              </label>
              <textarea
                id="pesan"
                name="pesan"
                required
                rows="4"
                value={formData.pesan}
                onChange={handleChange}
                placeholder="Ceritakan sedikit tentang website yang ingin Anda buat..."
                className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-transparent transition-all duration-200 resize-none"
              ></textarea>
            </div>

            {/* Tombol Submit */}
            <div className="pt-2">
              <button
                type="submit"
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-4 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2"
              >
                {/* Ikon Kirim */}
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
                Kirim Pesan Sekarang
              </button>
            </div>

          </form>
        </div>

      </div>
    </section>
  );
}