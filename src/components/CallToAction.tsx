import { useScrollAnimation } from '../hooks/useScrollAnimation';

export default function CallToAction() {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const { elementRef, isVisible } = useScrollAnimation();

  return (
    <section className="py-24 bg-blue-600 relative z-10 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-55"
          style={{
            backgroundImage: "url('https://images.pexels.com/photos/170811/pexels-photo-170811.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1280&dpr=2')"
          }}
        ></div>
      </div>
      <div
        ref={elementRef}
        className={`max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 transition-all duration-700 ${
          isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
        }`}
      >
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 drop-shadow-lg">
          Ready to Give Your Car the Care It Deserves?
        </h2>
        <p className="text-white text-xl md:text-2xl mb-10 max-w-3xl mx-auto drop-shadow-lg">
          Book your appointment today and experience professional detailing done right.
        </p>
        <button
          onClick={scrollToContact}
          className="bg-transparent border-3 border-white/90 hover:border-white text-white px-10 py-5 rounded-lg text-xl font-extrabold transition-all duration-300 hover:shadow-2xl hover:shadow-white/50 transform hover:scale-105 button-ripple animate-pulse-glow"
          style={{
            textShadow: '0 2px 8px rgba(0, 0, 0, 0.9)',
            borderWidth: '3px'
          }}
        >
          Book Now
        </button>
      </div>
    </section>
  );
}
