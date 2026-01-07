export default function Hero() {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-60"
          style={{
            backgroundImage: "url('https://images.pexels.com/photos/6872149/pexels-photo-6872149.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1280&dpr=2')",
          }}
        ></div>
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/70 via-slate-950/60 to-slate-950/80 z-0"></div>

      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <p className="text-blue-400 text-xs sm:text-sm font-semibold mb-4 sm:mb-5 tracking-widest uppercase animate-fade-in">
          Professional Auto Detailing You Can Trust
        </p>
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-5 sm:mb-6 leading-tight animate-slide-up stagger-1">
          Premium Car Detailing That Makes Your Vehicle Look <span className="gradient-text">Brand New</span>
        </h1>
        <p className="text-base sm:text-lg md:text-xl text-gray-300 mb-8 sm:mb-10 leading-relaxed max-w-3xl mx-auto animate-slide-up stagger-2">
          From deep interior cleaning to full exterior detailing — we handle everything with precision and care.
        </p>
        <button
          onClick={scrollToContact}
          className="bg-transparent border-2 border-white/90 hover:border-blue-400 text-white px-8 sm:px-10 py-4 sm:py-5 rounded-lg font-extrabold text-base sm:text-lg transition-all duration-300 hover:shadow-2xl hover:shadow-blue-400/70 transform hover:scale-105 active:scale-95 mb-4 button-ripple animate-scale-in stagger-3"
          style={{ textShadow: '0 2px 6px rgba(0, 0, 0, 0.9)' }}
        >
          Book Your Detail Now
        </button>
        <p className="text-gray-400 text-sm sm:text-base animate-fade-in stagger-4">
          Fast scheduling • Reliable service • Real customer support
        </p>
      </div>
    </section>
  );
}
