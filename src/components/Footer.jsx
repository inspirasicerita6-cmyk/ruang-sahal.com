import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-50 border-t border-gray-100 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
        {/* Copyright */}
        <p className="text-gray-500 text-sm font-medium">
          &copy; {currentYear} ruangsahal.com. All rights reserved.
        </p>

        {/* Tautan Sosial Media (WhatsApp) */}
        <div className="flex space-x-6">
          <Link 
            href="https://wa.me/6282352240356" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-emerald-600 transition-colors flex items-center gap-2"
          >
            {/* Ikon WhatsApp SVG Minimalis */}
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12.031 0C5.383 0 0 5.383 0 12.031c0 2.124.553 4.195 1.604 6.012L.268 24l6.103-1.604A11.967 11.967 0 0012.031 24c6.648 0 12.031-5.383 12.031-12.031S18.679 0 12.031 0zm0 21.996c-1.803 0-3.568-.485-5.116-1.404l-.367-.218-3.793.996.996-3.793-.218-.367c-.92-1.548-1.404-3.313-1.404-5.116 0-5.545 4.512-10.057 10.057-10.057 5.545 0 10.057 4.512 10.057 10.057 0 5.545-4.512 10.057-10.057 10.057zm5.525-7.534c-.302-.151-1.787-.882-2.063-.983-.276-.101-.478-.151-.679.151-.201.302-.781.983-.957 1.184-.176.201-.352.226-.654.075-2.091-1.047-3.411-2.433-4.14-3.722-.176-.302.088-.453.386-.882.101-.151.201-.302.302-.453.101-.151.151-.252.226-.453.101-.252.05-.453-.025-.604-.075-.151-.679-1.636-.931-2.241-.244-.588-.492-.508-.679-.517-.176-.008-.378-.008-.579-.008-.201 0-.528.075-.805.378-.276.302-1.057 1.033-1.057 2.518 0 1.485 1.082 2.92 1.233 3.121.151.201 2.128 3.25 5.157 4.557 2.012.87 2.456.882 2.908.831.554-.063 1.787-.73 2.038-1.435.252-.705.252-1.31.176-1.435-.075-.126-.276-.201-.579-.352z"/>
            </svg>
            <span className="text-sm font-medium">WhatsApp Kami</span>
          </Link>
        </div>
      </div>
    </footer>
  );
}