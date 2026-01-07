import { useState } from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const { elementRef: headerRef, isVisible: headerVisible } = useScrollAnimation();
  const { elementRef: formRef, isVisible: formVisible } = useScrollAnimation();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      console.log('Form submitted:', formData);
      setIsSubmitting(false);
      setSubmitSuccess(true);

      setTimeout(() => {
        setSubmitSuccess(false);
        setFormData({ name: '', phone: '', email: '', message: '' });
      }, 3000);
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="contact" className="py-20 bg-white relative z-10 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-50"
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
            Contact & Booking
          </h2>
          <div className="w-24 h-1 bg-blue-400 mx-auto mb-4 shadow-lg"></div>
          <p className="text-white text-lg font-medium" style={{ textShadow: '0 1px 4px rgba(0, 0, 0, 0.8)' }}>
            We respond quickly and make scheduling easy.
          </p>
        </div>

        <div ref={formRef} className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div
            className={`bg-transparent border-2 border-white/40 p-8 rounded-xl transition-all duration-700 ${
              formVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
            }`}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-bold text-white mb-2" style={{ textShadow: '0 1px 3px rgba(0, 0, 0, 0.8)' }}>
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-white/95 border-2 border-gray-300 text-slate-900 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-bold text-white mb-2" style={{ textShadow: '0 1px 3px rgba(0, 0, 0, 0.8)' }}>
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-white/95 border-2 border-gray-300 text-slate-900 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-bold text-white mb-2" style={{ textShadow: '0 1px 3px rgba(0, 0, 0, 0.8)' }}>
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-white/95 border-2 border-gray-300 text-slate-900 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-bold text-white mb-2" style={{ textShadow: '0 1px 3px rgba(0, 0, 0, 0.8)' }}>
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  className="w-full px-4 py-3 bg-white/95 border-2 border-gray-300 text-slate-900 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={isSubmitting || submitSuccess}
                className={`w-full px-6 py-4 rounded-lg font-bold transition-all duration-300 transform hover:scale-105 button-ripple relative ${
                  submitSuccess
                    ? 'bg-transparent border-2 border-green-500 text-green-700'
                    : 'bg-transparent border-2 border-blue-600 hover:border-blue-500 text-blue-700 hover:shadow-lg hover:shadow-blue-400/30'
                } ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
                style={{ textShadow: submitSuccess ? 'none' : '0 1px 2px rgba(0, 0, 0, 0.1)' }}
              >
                {isSubmitting ? (
                  <div className="flex items-center justify-center">
                    <div className="loading-spinner mr-3"></div>
                    <span>Sending...</span>
                  </div>
                ) : submitSuccess ? (
                  'Message Sent Successfully!'
                ) : (
                  'Send Message'
                )}
              </button>
            </form>
          </div>

          <div
            className={`space-y-8 bg-transparent p-8 rounded-xl border-2 border-white/40 transition-all duration-700 ${
              formVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
            }`}
            style={{ transitionDelay: '200ms' }}
          >
            <div className="bg-transparent border-2 border-white/40 p-8 rounded-xl">
              <div className="flex items-start space-x-4">
                <div className="bg-transparent border-2 border-blue-400 p-3 rounded-lg">
                  <Phone className="w-6 h-6 text-blue-400" strokeWidth={2.5} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-2" style={{ textShadow: '0 2px 4px rgba(0, 0, 0, 0.9)' }}>Phone</h3>
                  <a
                    href="tel:954-907-6549"
                    className="text-blue-400 hover:text-white text-2xl font-bold transition-colors"
                    style={{ textShadow: '0 2px 4px rgba(0, 0, 0, 0.9)' }}
                  >
                    954-907-6549
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-transparent border-2 border-white/40 p-8 rounded-xl">
              <div className="flex items-start space-x-4">
                <div className="bg-transparent border-2 border-blue-400 p-3 rounded-lg">
                  <Mail className="w-6 h-6 text-blue-400" strokeWidth={2.5} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-2" style={{ textShadow: '0 2px 4px rgba(0, 0, 0, 0.9)' }}>Email</h3>
                  <a
                    href="mailto:info@zentroautodetailing.com"
                    className="text-white hover:text-blue-400 transition-colors font-medium"
                    style={{ textShadow: '0 1px 3px rgba(0, 0, 0, 0.8)' }}
                  >
                    info@zentroautodetailing.com
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-transparent border-2 border-white/40 p-8 rounded-xl">
              <div className="flex items-start space-x-4">
                <div className="bg-transparent border-2 border-blue-400 p-3 rounded-lg">
                  <MapPin className="w-6 h-6 text-blue-400" strokeWidth={2.5} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-2" style={{ textShadow: '0 2px 4px rgba(0, 0, 0, 0.9)' }}>Service Area</h3>
                  <p className="text-white font-medium" style={{ textShadow: '0 1px 3px rgba(0, 0, 0, 0.8)' }}>
                    Serving South Florida
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
