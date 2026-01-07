export default function Footer() {
  return (
    <footer className="text-white py-12 relative z-10 overflow-hidden" style={{ backgroundColor: 'rgba(0, 0, 139, 0.6)' }}>
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-40"
          style={{
            backgroundImage: "url('https://images.pexels.com/photos/307008/pexels-photo-307008.jpeg?auto=compress&cs=tinysrgb&w=1600')"
          }}
        ></div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col items-center space-y-6">
          <img
            src="/zentro_auto_detailing.png"
            alt="Zentro Auto Detailing"
            className="h-20 w-20 object-contain"
          />

          <div className="text-center">
            <h3 className="text-xl font-bold mb-2 text-white">Zentro Auto Detailing</h3>
            <a
              href="tel:954-907-6549"
              className="text-blue-400 hover:text-blue-300 text-xl font-semibold transition-colors"
            >
              954-907-6549
            </a>
          </div>

          <div className="pt-6 border-t border-slate-700 w-full text-center">
            <p className="text-gray-400 text-sm">
              © {new Date().getFullYear()} Zentro Auto Detailing. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
