import { HelpCircle, RefreshCw, MessageCircle, Clock } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const supportPoints = [
  {
    icon: HelpCircle,
    title: 'Need help booking?',
    description: "We've got you covered",
  },
  {
    icon: RefreshCw,
    title: 'Easy appointment changes',
    description: 'or cancellations',
  },
  {
    icon: MessageCircle,
    title: 'Friendly, responsive',
    description: 'customer support',
  },
  {
    icon: Clock,
    title: 'Clear communication',
    description: 'from start to finish',
  },
];

export default function CustomerSupport() {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const { elementRef: headerRef, isVisible: headerVisible } = useScrollAnimation();
  const { elementRef: cardsRef, isVisible: cardsVisible } = useScrollAnimation();

  return (
    <section className="py-20 bg-white relative z-10 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-60"
          style={{
            backgroundImage: "url('https://images.pexels.com/photos/3802508/pexels-photo-3802508.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1280&dpr=2')"
          }}
        ></div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div
          ref={headerRef}
          className={`text-center mb-16 bg-transparent p-8 rounded-xl max-w-3xl mx-auto transition-all duration-700 ${
            headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4" style={{ textShadow: '0 2px 8px rgba(0, 0, 0, 0.9)' }}>
            Customer Support & Convenience
          </h2>
          <div className="w-24 h-1 bg-blue-400 mx-auto mb-4 shadow-lg"></div>
          <p className="text-white text-lg font-medium" style={{ textShadow: '0 1px 4px rgba(0, 0, 0, 0.8)' }}>
            We're here to help you every step of the way
          </p>
        </div>

        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {supportPoints.map((point, index) => (
            <div
              key={index}
              className={`text-center p-6 rounded-xl transition-all duration-700 bg-transparent border-2 border-white/40 card-hover hover:border-blue-400 ${
                cardsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="bg-transparent border-2 border-blue-400 w-16 h-16 rounded-full flex items-center justify-center mb-4 mx-auto transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-blue-400/50 group">
                <point.icon className="w-8 h-8 text-blue-400 group-hover:scale-110 transition-transform duration-300" strokeWidth={2.5} />
              </div>
              <h3 className="text-lg font-bold text-white mb-1" style={{ textShadow: '0 2px 6px rgba(0, 0, 0, 0.9)' }}>
                {point.title}
              </h3>
              <p className="text-white text-sm font-medium" style={{ textShadow: '0 1px 4px rgba(0, 0, 0, 0.8)' }}>
                {point.description}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <button
            onClick={scrollToContact}
            className="bg-transparent border-2 border-white/80 hover:border-blue-400 text-white px-8 py-4 rounded-lg text-lg font-bold transition-all duration-300 hover:shadow-xl hover:shadow-blue-400/50 transform hover:scale-105 button-ripple"
            style={{ textShadow: '0 2px 6px rgba(0, 0, 0, 0.9)' }}
          >
            Contact Us Anytime
          </button>
        </div>
      </div>
    </section>
  );
}
