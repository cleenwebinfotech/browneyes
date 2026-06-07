import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Sparkles, Clock, Shield, Heart } from 'lucide-react';

interface HomeProps {
  onNavigate: (page: string) => void;
}

export default function Home({ onNavigate }: HomeProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: 'You Deserve Better',
      subtitle: 'Experience luxury massage therapy in the comfort of your own space',
      description: 'Professional therapists, premium service, delivered to your doorstep',
      cta: 'Book Your Session',
      image: '/relaxation massage.jpg',
    },
    {
      title: 'Professional Home Service',
      subtitle: 'Transform your home into a luxury spa retreat',
      description: 'Expert massage therapy without leaving your comfort zone',
      cta: 'Explore Services',
      image: '/deep tissue.jpg',
    },
    {
      title: 'Wellness Delivered',
      subtitle: 'Available 24/7 for your convenience',
      description: 'Reduce stress, boost immunity, improve sleep quality',
      cta: 'Get Started',
      image: '/Aromatic.jpg',
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  const services = [
    {
      icon: Heart,
      title: 'Massage Therapy',
      description: 'Professional massage treatment for stress relief and pain management with expert pressure techniques.',
    },
    {
      icon: Sparkles,
      title: 'Hot Stone Massage',
      description: 'Smooth, heated rocks placed at key points to release tension and promote deep relaxation.',
    },
    {
      icon: Shield,
      title: 'Physio Therapy',
      description: 'Focused sessions to provide ease of movement without pain, stiffness, or discomfort.',
    },
    {
      icon: Heart,
      title: 'Sports Massage',
      description: 'Specialized treatment for joints and soft tissues to enhance athletic performance and recovery.',
    },
  ];

  const benefits = [
    { icon: Clock, text: '24/7 Availability' },
    { icon: Shield, text: 'Licensed Therapists' },
    { icon: Heart, text: 'Premium Service' },
  ];

  return (
    <div className="min-h-screen">
      <div className="relative h-screen overflow-hidden">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <div className="absolute inset-0">
              <img
                src={slide.image}
                alt={slide.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent"></div>
            </div>
            <div className="relative container mx-auto px-4 h-full flex items-center">
              <div className="max-w-3xl text-white">
                <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight animate-fade-in drop-shadow-lg">
                  {slide.title}
                </h1>
                <p className="text-2xl md:text-3xl text-emerald-300 mb-4 font-medium drop-shadow-lg">
                  {slide.subtitle}
                </p>
                <p className="text-xl text-gray-100 mb-8 drop-shadow-lg">
                  {slide.description}
                </p>
                <button
                  onClick={() => onNavigate('book')}
                  className="bg-emerald-700 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-emerald-800 transition-all hover:shadow-2xl hover:scale-105"
                >
                  {slide.cta}
                </button>
              </div>
            </div>
          </div>
        ))}

        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 p-3 rounded-full shadow-lg transition-all hover:scale-110"
        >
          <ChevronLeft size={24} />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 p-3 rounded-full shadow-lg transition-all hover:scale-110"
        >
          <ChevronRight size={24} />
        </button>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex space-x-3">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all ${
                index === currentSlide
                  ? 'bg-emerald-700 w-8'
                  : 'bg-gray-300 hover:bg-gray-400'
              }`}
            />
          ))}
        </div>
      </div>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-slide-in-left">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Why Choose Tessy?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              More than just a pleasurable indulgence. Regular professional massage therapy reduces chronic pain,
              boosts immunity, improves sleep, and enhances your overall quality of life.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="flex flex-col items-center text-center p-6 rounded-xl bg-emerald-50 hover:bg-emerald-100 transition-all hover:shadow-lg hover:scale-105 animate-scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <benefit.icon size={48} className="text-emerald-700 mb-4 animate-float" />
                <h3 className="text-xl font-semibold text-gray-900">{benefit.text}</h3>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            <div className="relative h-96 rounded-2xl overflow-hidden shadow-2xl animate-slide-in-left">
              <img
                src="/deep tissue.jpg"
                alt="Professional Deep Tissue Massage"
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-8 hover:from-black/40 transition-all duration-500">
                <div className="text-white">
                  <h3 className="text-3xl font-bold mb-2">Expert Therapists</h3>
                  <p className="text-lg">Professionally trained and licensed</p>
                </div>
              </div>
            </div>
            <div className="relative h-96 rounded-2xl overflow-hidden shadow-2xl animate-slide-in-right">
              <img
                src="/Aromatic.jpg"
                alt="Hot Stone Aromatherapy Massage"
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-8 hover:from-black/40 transition-all duration-500">
                <div className="text-white">
                  <h3 className="text-3xl font-bold mb-2">Premium Experience</h3>
                  <p className="text-lg">Luxury treatments with finest oils</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white border-2 border-gray-100 rounded-xl p-6 hover:border-emerald-300 hover:shadow-xl transition-all hover:scale-105 animate-scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <service.icon size={40} className="text-emerald-700 mb-4 animate-pulse-soft" />
                <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-4">{service.description}</p>
                <button
                  onClick={() => onNavigate('services')}
                  className="text-emerald-700 font-semibold hover:text-emerald-800 transition-colors"
                >
                  Read More →
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-slide-in-left">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Gallery of Wellness
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Experience the luxury and comfort of our services
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
            <div className="relative h-56 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all animate-scale-in hover:-translate-y-2 cursor-pointer group">
              <img
                src="/relaxation massage.jpg"
                alt="Relaxation Massage"
                className="w-full h-full object-cover group-hover:scale-125 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-4">
                <span className="text-white font-semibold text-sm">Relaxation</span>
              </div>
            </div>

            <div className="relative h-56 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all animate-scale-in hover:-translate-y-2 cursor-pointer group" style={{ animationDelay: '0.1s' }}>
              <img
                src="/deep tissue.jpg"
                alt="Deep Tissue Massage"
                className="w-full h-full object-cover group-hover:scale-125 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-4">
                <span className="text-white font-semibold text-sm">Deep Tissue</span>
              </div>
            </div>

            <div className="relative h-56 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all animate-scale-in hover:-translate-y-2 cursor-pointer group" style={{ animationDelay: '0.2s' }}>
              <img
                src="/Aromatic.jpg"
                alt="Aromatherapy"
                className="w-full h-full object-cover group-hover:scale-125 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-4">
                <span className="text-white font-semibold text-sm">Aromatherapy</span>
              </div>
            </div>

            <div className="relative h-56 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all animate-scale-in hover:-translate-y-2 cursor-pointer group" style={{ animationDelay: '0.3s' }}>
              <img
                src="/fourhands.jpg"
                alt="Couple Massage"
                className="w-full h-full object-cover group-hover:scale-125 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-4">
                <span className="text-white font-semibold text-sm">Couples</span>
              </div>
            </div>

            <div className="relative h-56 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all animate-scale-in hover:-translate-y-2 cursor-pointer group" style={{ animationDelay: '0.4s' }}>
              <img
                src="/sport massage.jpeg"
                alt="Sports Massage"
                className="w-full h-full object-cover group-hover:scale-125 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-4">
                <span className="text-white font-semibold text-sm">Sports</span>
              </div>
            </div>
          </div>

          <div className="text-center">
            <button
              onClick={() => onNavigate('services')}
              className="bg-emerald-700 text-white px-8 py-3 rounded-full text-lg font-semibold hover:bg-emerald-800 transition-all hover:shadow-xl hover:scale-105 animate-slide-in-left"
            >
              Explore All Services
            </button>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-emerald-700 to-teal-700 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="grid grid-cols-4 gap-4 h-full">
            <img src="/relaxation massage.jpg" alt="" className="w-full h-full object-cover" />
            <img src="/deep tissue.jpg" alt="" className="w-full h-full object-cover" />
            <img src="/Aromatic.jpg" alt="" className="w-full h-full object-cover" />
            <img src="/fourhands.jpg" alt="" className="w-full h-full object-cover" />
          </div>
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 animate-slide-in-left">
              Mobile Spa Excellence
            </h2>
            <p className="text-xl mb-8 leading-relaxed animate-slide-in-right">
              Our services are designed to be deployable in homes, offices, and hotels. We are equipped
              to set up a spa anywhere without losing the scenery and ambiance expected at a day spa.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 animate-fade-in">
              <button
                onClick={() => onNavigate('book')}
                className="bg-white text-emerald-700 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transition-all hover:shadow-2xl hover:scale-105"
              >
                Book Now
              </button>
              <button
                onClick={() => onNavigate('services')}
                className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-white hover:text-emerald-700 transition-all hover:scale-105"
              >
                View Pricing
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-slide-in-left">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Our Pricing
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Transparent pricing for all our premium services. Choose the perfect treatment for your needs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all hover:scale-105 animate-scale-in">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Swedish Massage</h3>
              <div className="space-y-2 mb-4">
                <p className="text-gray-700">60 Minutes: <span className="font-bold text-emerald-700">₦50,000</span></p>
                <p className="text-gray-700">90 Minutes: <span className="font-bold text-emerald-700">₦65,000</span></p>
              </div>
            </div>

            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all border-2 border-emerald-500 hover:scale-105 animate-scale-in" style={{ animationDelay: '0.1s' }}>
              <div className="bg-emerald-500 text-white text-xs font-bold px-3 py-1 rounded-full inline-block mb-2 animate-pulse-soft">POPULAR</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Deep Tissue Massage</h3>
              <div className="space-y-2 mb-4">
                <p className="text-gray-700">60 Minutes: <span className="font-bold text-emerald-700">₦55,000</span></p>
                <p className="text-gray-700">90 Minutes: <span className="font-bold text-emerald-700">₦65,000</span></p>
              </div>
            </div>

            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all hover:scale-105 animate-scale-in" style={{ animationDelay: '0.2s' }}>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Hot Stone Massage</h3>
              <div className="space-y-2 mb-4">
                <p className="text-gray-700">60 Minutes: <span className="font-bold text-emerald-700">₦60,000</span></p>
                <p className="text-gray-700">90 Minutes: <span className="font-bold text-emerald-700">₦75,000</span></p>
              </div>
            </div>

            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all hover:scale-105 animate-scale-in" style={{ animationDelay: '0.3s' }}>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Nuru Massage</h3>
              <div className="space-y-2 mb-4">
                <p className="text-gray-700">60 Minutes: <span className="font-bold text-emerald-700">₦80,000</span></p>
                <p className="text-gray-700">90 Minutes: <span className="font-bold text-emerald-700">₦100,000</span></p>
              </div>
            </div>

            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all hover:scale-105 animate-scale-in" style={{ animationDelay: '0.4s' }}>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Erotic Massage</h3>
              <div className="space-y-2 mb-4">
                <p className="text-gray-700">60 Minutes: <span className="font-bold text-emerald-700">₦65,000</span></p>
                <p className="text-gray-700">90 Minutes: <span className="font-bold text-emerald-700">₦80,000</span></p>
              </div>
            </div>

            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all hover:scale-105 animate-scale-in" style={{ animationDelay: '0.5s' }}>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Soapy Massage</h3>
              <div className="space-y-2 mb-4">
                <p className="text-gray-700">60 Minutes: <span className="font-bold text-emerald-700">₦80,000</span></p>
                <p className="text-gray-700">90 Minutes: <span className="font-bold text-emerald-700">₦100,000</span></p>
              </div>
            </div>

            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all hover:scale-105 animate-scale-in" style={{ animationDelay: '0.6s' }}>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Head Massage</h3>
              <div className="space-y-2 mb-4">
                <p className="text-gray-700">Session: <span className="font-bold text-emerald-700">₦40,000</span></p>
              </div>
            </div>

            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all border-2 border-emerald-500 hover:scale-105 animate-scale-in" style={{ animationDelay: '0.7s' }}>
              <div className="bg-emerald-500 text-white text-xs font-bold px-3 py-1 rounded-full inline-block mb-2 animate-pulse-soft">POPULAR</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Couple Deep Tissue</h3>
              <div className="space-y-2 mb-4">
                <p className="text-gray-700">60 Minutes: <span className="font-bold text-emerald-700">₦85,000</span></p>
                <p className="text-gray-700">90 Minutes: <span className="font-bold text-emerald-700">₦100,000</span></p>
              </div>
            </div>

            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all hover:scale-105 animate-scale-in" style={{ animationDelay: '0.8s' }}>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Couple Nuru Massage</h3>
              <div className="space-y-2 mb-4">
                <p className="text-gray-700">60 Minutes: <span className="font-bold text-emerald-700">₦150,000</span></p>
                <p className="text-gray-700">90 Minutes: <span className="font-bold text-emerald-700">₦170,000</span></p>
              </div>
            </div>

            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all hover:scale-105 animate-scale-in" style={{ animationDelay: '0.9s' }}>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Kings Nuru Massage</h3>
              <div className="space-y-2 mb-4">
                <p className="text-gray-700">60 Minutes: <span className="font-bold text-emerald-700">₦150,000</span></p>
                <p className="text-gray-700">90 Minutes: <span className="font-bold text-emerald-700">₦170,000</span></p>
              </div>
            </div>

            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all hover:scale-105 animate-scale-in" style={{ animationDelay: '1s' }}>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Premium Nuru Massage</h3>
              <div className="space-y-2 mb-4">
                <p className="text-gray-700">60 Minutes: <span className="font-bold text-emerald-700">₦160,000</span></p>
                <p className="text-gray-700">90 Minutes: <span className="font-bold text-emerald-700">₦200,000</span></p>
              </div>
            </div>

            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all hover:scale-105 animate-scale-in" style={{ animationDelay: '1.1s' }}>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Manicure & Pedicure</h3>
              <div className="space-y-2 mb-4">
                <p className="text-gray-700">Pedicure: <span className="font-bold text-emerald-700">₦30,000</span></p>
                <p className="text-gray-700">Manicure: <span className="font-bold text-emerald-700">₦20,000</span></p>
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <button
              onClick={() => onNavigate('services')}
              className="bg-white border-2 border-emerald-700 text-emerald-700 px-8 py-3 rounded-full text-lg font-semibold hover:bg-emerald-700 hover:text-white transition-all"
            >
              View All Services
            </button>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-8 animate-slide-in-left">
            Ready to Experience True Relaxation?
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto animate-slide-in-right">
            Join hundreds of satisfied clients who have discovered the convenience and luxury of
            professional home massage services.
          </p>
          <button
            onClick={() => onNavigate('book')}
            className="bg-emerald-700 text-white px-10 py-4 rounded-full text-lg font-semibold hover:bg-emerald-800 transition-all hover:shadow-2xl hover:scale-105 animate-fade-in"
          >
            Book Your First Session
          </button>
        </div>
      </section>
    </div>
  );
}
