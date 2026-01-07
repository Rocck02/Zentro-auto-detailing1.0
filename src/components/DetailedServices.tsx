import { Droplets, Sparkles, Package, Shield, CheckCircle } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const services = [
  {
    icon: Droplets,
    title: 'Basic Wash',
    description: 'Exterior hand wash with tire shine',
    price: 'Starting at $50',
    features: ['Hand Wash', 'Tire Shine', 'Window Cleaning', 'Exterior Wipe Down'],
    popular: false,
  },
  {
    icon: Sparkles,
    title: 'Interior Detail',
    description: 'Deep interior cleaning and conditioning',
    price: 'Starting at $120',
    features: ['Vacuum & Shampoo', 'Leather Conditioning', 'Dashboard Treatment', 'Odor Removal'],
    popular: true,
  },
  {
    icon: Package,
    title: 'Full Detail',
    description: 'Complete inside and outside transformation',
    price: 'Starting at $200',
    features: ['Full Interior Detail', 'Exterior Wash & Wax', 'Engine Bay Cleaning', 'Paint Protection'],
    popular: false,
  },
  {
    icon: Shield,
    title: 'Premium Protection',
    description: 'Long-lasting ceramic coating protection',
    price: 'Starting at $350',
    features: ['Ceramic Coating', 'Paint Correction', 'Headlight Restoration', '1-Year Warranty'],
    popular: false,
  },
];

export default function DetailedServices() {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const { elementRef: headerRef, isVisible: headerVisible } = useScrollAnimation();
  const { elementRef: cardsRef, isVisible: cardsVisible } = useScrollAnimation();

  return (
    <section className="py-20 bg-slate-100 relative z-10 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-55"
          style={{
            backgroundImage: "url('https://images.pexels.com/photos/3752169/pexels-photo-3752169.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1280&dpr=2')"
          }}
        ></div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div
          ref={headerRef}
          className={`text-center mb-16 bg-transparent p-8 rounded-xl max-w-2xl mx-auto transition-all duration-700 ${
            headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4" style={{ textShadow: '0 2px 8px rgba(0, 0, 0, 0.9)' }}>
            Our Services & Pricing
          </h2>
          <div className="w-24 h-1 bg-blue-400 mx-auto mb-4 shadow-lg"></div>
          <p className="text-white text-lg font-medium" style={{ textShadow: '0 1px 4px rgba(0, 0, 0, 0.8)' }}>
            Professional detailing packages tailored to your needs
          </p>
        </div>

        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {services.map((service, index) => (
            <div
              key={index}
              className={`bg-transparent p-8 rounded-xl transition-all duration-700 transform border-2 ${
                service.popular
                  ? 'border-blue-400 ring-4 ring-blue-400/30 shadow-xl shadow-blue-400/30'
                  : 'border-white/40 hover:border-blue-400'
              } card-hover ${
                cardsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              {service.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-bold shadow-lg animate-pulse-glow border-2 border-white/50">
                    MOST POPULAR
                  </span>
                </div>
              )}

              <div className="bg-transparent border-2 border-blue-400 w-16 h-16 rounded-full flex items-center justify-center mb-6 mx-auto group hover:scale-110 hover:shadow-lg hover:shadow-blue-400/50 transition-all duration-300">
                <service.icon className="w-8 h-8 text-blue-400" strokeWidth={2.5} />
              </div>

              <h3 className="text-2xl font-bold text-white mb-2 text-center" style={{ textShadow: '0 2px 6px rgba(0, 0, 0, 0.9)' }}>
                {service.title}
              </h3>

              <p className="text-white mb-4 text-center text-sm font-medium" style={{ textShadow: '0 1px 4px rgba(0, 0, 0, 0.8)' }}>
                {service.description}
              </p>

              <div className="text-center mb-6">
                <span className="text-3xl font-bold text-blue-400" style={{ textShadow: '0 2px 6px rgba(0, 0, 0, 0.9)' }}>{service.price}</span>
              </div>

              <ul className="space-y-3 mb-6">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center text-sm text-white font-medium" style={{ textShadow: '0 1px 3px rgba(0, 0, 0, 0.8)' }}>
                    <CheckCircle className="w-5 h-5 text-green-400 mr-2 flex-shrink-0" strokeWidth={2.5} />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={scrollToContact}
                className={`w-full py-3 rounded-lg font-bold transition-all duration-300 transform hover:scale-105 button-ripple border-2 ${
                  service.popular
                    ? 'bg-transparent border-blue-400 hover:border-white text-white hover:shadow-lg hover:shadow-blue-400/50'
                    : 'bg-transparent border-white/60 hover:border-blue-400 text-white hover:shadow-lg hover:shadow-blue-400/50'
                }`}
                style={{ textShadow: '0 2px 4px rgba(0, 0, 0, 0.8)' }}
              >
                Book Now
              </button>
            </div>
          ))}
        </div>

        <div className="text-center">
          <button
            onClick={scrollToContact}
            className="bg-transparent border-2 border-white/80 hover:border-blue-400 text-white px-10 py-5 rounded-lg text-lg font-bold transition-all duration-300 shadow-xl hover:shadow-blue-400/50 transform hover:scale-105 button-ripple"
            style={{ textShadow: '0 2px 6px rgba(0, 0, 0, 0.9)' }}
          >
            See Available Appointments
          </button>
        </div>
      </div>
    </section>
  );
}
