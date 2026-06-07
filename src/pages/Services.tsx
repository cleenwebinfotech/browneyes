import { Sparkles, Heart, Flame, Users } from 'lucide-react';

interface ServicesProps {
  onNavigate: (page: string) => void;
}

export default function Services({ onNavigate }: ServicesProps) {
  const services = [
    {
      name: 'Swedish Massage',
      price: '₦50,000',
      duration: ['60 Mins: ₦50,000', '90 Mins: ₦65,000'],
      description: 'Classic relaxation massage with flowing strokes to ease tension and improve circulation.',
      icon: Heart,
      popular: false,
      image: '/relaxation massage.jpg',
    },
    {
      name: 'Deep Tissue Massage',
      price: '₦55,000',
      duration: ['60 Mins: ₦55,000', '90 Mins: ₦65,000'],
      description: 'Intense pressure targeting deep muscle layers to release chronic tension and knots.',
      icon: Flame,
      popular: true,
      image: '/deep tissue.jpg',
    },
    {
      name: 'Hot Stone Massage',
      price: '₦60,000',
      duration: ['60 Mins: ₦60,000', '90 Mins: ₦75,000'],
      description: 'Heated stones placed on key points to melt away tension and promote deep relaxation.',
      icon: Sparkles,
      popular: true,
      image: '/Aromatic.jpg',
    },
    {
      name: 'Nuru Massage',
      price: '₦80,000',
      duration: ['60 Mins: ₦80,000', '90 Mins: ₦100,000'],
      description: 'Sensual body-to-body massage using special gel for ultimate relaxation experience.',
      icon: Sparkles,
      popular: false,
      image: '/relaxation massage.jpg',
    },
    {
      name: 'Erotic Massage',
      price: '₦65,000',
      duration: ['60 Mins: ₦65,000', '90 Mins: ₦80,000'],
      description: 'Intimate massage focusing on sensual energy and complete body awareness.',
      icon: Heart,
      popular: false,
      image: '/deep tissue.jpg',
    },
    {
      name: 'Soapy Massage',
      price: '₦80,000',
      duration: ['60 Mins: ₦80,000', '90 Mins: ₦100,000'],
      description: 'Luxurious body massage with rich lather for silky smooth skin and relaxation.',
      icon: Sparkles,
      popular: false,
      image: '/Aromatic.jpg',
    },
    {
      name: 'Head Massage',
      price: '₦40,000',
      duration: ['Session: ₦40,000'],
      description: 'Focused scalp and head treatment to relieve tension headaches and promote mental clarity.',
      icon: Heart,
      popular: false,
      image: '/relaxation massage.jpg',
    },
    {
      name: 'Couple Deep Tissue',
      price: '₦85,000',
      duration: ['60 Mins: ₦85,000', '90 Mins: ₦100,000'],
      description: 'Side-by-side deep tissue massage for couples seeking shared relaxation experience.',
      icon: Users,
      popular: true,
      image: '/fourhands.jpg',
    },
    {
      name: 'Couple Nuru Massage',
      price: '₦150,000',
      duration: ['60 Mins: ₦150,000', '90 Mins: ₦170,000'],
      description: 'Premium couples nuru experience for ultimate bonding and relaxation together.',
      icon: Users,
      popular: false,
      image: '/fourhands.jpg',
    },
    {
      name: 'Kings Nuru Massage',
      price: '₦150,000',
      duration: ['60 Mins: ₦150,000', '90 Mins: ₦170,000'],
      description: 'Royal treatment with premium nuru techniques and exclusive attention to detail.',
      icon: Sparkles,
      popular: false,
      image: '/deep tissue.jpg',
    },
    {
      name: 'Premium Nuru Massage',
      price: '₦160,000',
      duration: ['60 Mins: ₦160,000', '90 Mins: ₦200,000'],
      description: 'Our most luxurious nuru experience with top-tier therapists and premium products.',
      icon: Sparkles,
      popular: false,
      image: '/Aromatic.jpg',
    },
    {
      name: 'Manicure & Pedicure',
      price: '₦30,000',
      duration: ['Pedicure: ₦30,000', 'Manicure: ₦20,000'],
      description: 'Professional nail care and hand/foot treatment for polished, pampered results.',
      icon: Sparkles,
      popular: false,
      image: '/relaxation massage.jpg',
    },
  ];

  const specialties = [
    {
      title: 'Sports Massage',
      description: 'Specialized procedures for athletes and active individuals. Direct hand contact treats joints and soft tissues to enhance performance and speed recovery.',
      features: ['Pre-event preparation', 'Post-workout recovery', 'Injury prevention', 'Flexibility improvement'],
    },
    {
      title: 'Physiotherapy Massage',
      description: 'Therapeutic focus on restoring ease of movement. Professional treatment eliminates pain, stiffness, and discomfort through targeted techniques.',
      features: ['Pain management', 'Mobility restoration', 'Injury rehabilitation', 'Chronic condition relief'],
    },
  ];

  return (
    <div className="min-h-screen pt-32 pb-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Our Services
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Choose from our comprehensive menu of professional massage and spa treatments.
            All services delivered to your preferred location with complete setup included.
          </p>
        </div>

        <div className="bg-emerald-700 text-white rounded-2xl p-8 mb-16 text-center">
          <h2 className="text-3xl font-bold mb-4">Best Deals - Special Pricing</h2>
          <p className="text-lg">Experience luxury wellness at exceptional value</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {services.map((service, index) => (
            <div
              key={index}
              className={`bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all hover:-translate-y-1 ${
                service.popular ? 'ring-2 ring-emerald-500' : ''
              }`}
            >
              {service.popular && (
                <div className="bg-emerald-500 text-white text-center py-2 font-semibold text-sm">
                  POPULAR CHOICE
                </div>
              )}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-4 right-4 bg-white/95 rounded-lg px-3 py-2 backdrop-blur-sm">
                  <p className="text-xs text-gray-600">Starting from</p>
                  <p className="text-xl font-bold text-emerald-700">{service.price}</p>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <service.icon size={40} className="text-emerald-700" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{service.name}</h3>
                <p className="text-gray-600 mb-4 leading-relaxed">{service.description}</p>
                <div className="border-t pt-4 space-y-2">
                  {service.duration.map((dur, idx) => (
                    <p key={idx} className="text-sm text-gray-700 font-medium">
                      {dur}
                    </p>
                  ))}
                </div>
              </div>
              <div className="px-6 pb-6">
                <button
                  onClick={() => onNavigate('book')}
                  className="w-full bg-emerald-700 text-white py-3 rounded-full font-semibold hover:bg-emerald-800 transition-all"
                >
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mb-20">
          <h2 className="text-4xl font-bold text-gray-900 text-center mb-12">
            Specialized Treatments
          </h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {specialties.map((specialty, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all"
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{specialty.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-6">{specialty.description}</p>
                <ul className="space-y-2">
                  {specialty.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-gray-700">
                      <span className="text-emerald-700 mr-2">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-br from-emerald-700 to-teal-700 text-white rounded-3xl p-12 mb-20">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-6">What's Included</h2>
            <div className="grid md:grid-cols-3 gap-8 text-left">
              <div>
                <h3 className="font-semibold text-xl mb-3">Professional Setup</h3>
                <p>Premium massage table, fresh linens, and ambient music to create the perfect spa atmosphere.</p>
              </div>
              <div>
                <h3 className="font-semibold text-xl mb-3">Quality Products</h3>
                <p>High-grade massage oils, lotions, and aromatherapy essentials for your treatment.</p>
              </div>
              <div>
                <h3 className="font-semibold text-xl mb-3">Expert Therapists</h3>
                <p>Licensed, experienced professionals who prioritize your comfort and therapeutic goals.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-12 shadow-xl">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Available Anywhere, Anytime
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              We bring the full spa experience to your home, office, or hotel room. Our mobile setup
              maintains the ambiance and professionalism of a luxury day spa, ensuring you receive
              the same quality treatment in the comfort of your chosen environment.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => onNavigate('book')}
                className="bg-emerald-700 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-emerald-800 transition-all hover:shadow-xl"
              >
                Book Your Session
              </button>
              <button
                onClick={() => onNavigate('contact')}
                className="bg-gray-100 text-gray-900 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-200 transition-all"
              >
                Ask a Question
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
