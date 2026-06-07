import { Star, Quote } from 'lucide-react';

interface TestimonialsProps {
  onNavigate: (page: string) => void;
}

export default function Testimonials({ onNavigate }: TestimonialsProps) {
  const testimonials = [
    {
      name: 'Lisa Moreno',
      text: 'Thank you so much for a great treatment and amazing atmosphere in your center! I loved being there and having the best service during all procedures. I would recommend your experts to everyone!',
      rating: 5,
    },
    {
      name: 'Victoria Lee',
      text: 'I feel like a completely different person after the massage that I received here. In the best way possible! I enjoyed every second of it and will definitely recommend it to all my friends. Thank you!',
      rating: 5,
    },
    {
      name: 'Kelly Walker',
      text: 'This was one of the best experiences in my life at a spa center! I appreciate the effective service and multiple features that come along with standard procedures. Please continue the great job!',
      rating: 5,
    },
    {
      name: 'Michael Okonkwo',
      text: 'The convenience of having professional massage therapy at my home is unbeatable. The therapist was punctual, professional, and the massage was exceptional. Worth every naira!',
      rating: 5,
    },
    {
      name: 'Sarah Johnson',
      text: 'After a stressful week, I booked a deep tissue massage. The therapist arrived with everything needed and transformed my living room into a tranquil spa. Absolutely incredible service!',
      rating: 5,
    },
    {
      name: 'David Adebayo',
      text: 'I was skeptical about home massage services, but Tessy exceeded all expectations. The professionalism, quality, and attention to detail rival any high-end spa I have visited. Highly recommended!',
      rating: 5,
    },
  ];

  const stats = [
    { number: '500+', label: 'Happy Clients' },
    { number: '2000+', label: 'Sessions Completed' },
    { number: '4.9/5', label: 'Average Rating' },
    { number: '24/7', label: 'Availability' },
  ];

  return (
    <div className="min-h-screen pt-32 pb-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Client Testimonials
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Don't just take our word for it. Hear from our happy clients who have experienced
            the Tessy difference firsthand.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20 max-w-5xl mx-auto">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-all"
            >
              <p className="text-4xl font-bold text-emerald-700 mb-2">{stat.number}</p>
              <p className="text-gray-600 font-medium">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all hover:-translate-y-1"
            >
              <Quote size={40} className="text-emerald-200 mb-4" />
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={20} className="text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <p className="text-gray-700 leading-relaxed mb-6 italic">
                "{testimonial.text}"
              </p>
              <div className="border-t pt-4">
                <p className="font-bold text-gray-900">{testimonial.name}</p>
                <p className="text-sm text-gray-500">Verified Client</p>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-br from-emerald-700 to-teal-700 text-white rounded-3xl p-12 mb-20">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-6">What Our Clients Love Most</h2>
            <div className="grid md:grid-cols-3 gap-8 text-left">
              <div className="bg-white/10 rounded-xl p-6 backdrop-blur">
                <h3 className="font-bold text-xl mb-3">Convenience</h3>
                <p>No travel, no traffic, no stress. Just pure relaxation in your own space.</p>
              </div>
              <div className="bg-white/10 rounded-xl p-6 backdrop-blur">
                <h3 className="font-bold text-xl mb-3">Professionalism</h3>
                <p>Expert therapists who arrive on time with all equipment and supplies.</p>
              </div>
              <div className="bg-white/10 rounded-xl p-6 backdrop-blur">
                <h3 className="font-bold text-xl mb-3">Quality</h3>
                <p>Premium products, techniques, and attention to detail in every session.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-12 shadow-xl mb-20">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">
              Why Clients Choose Tessy
            </h2>
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="bg-emerald-100 rounded-full p-2 flex-shrink-0">
                  <Star size={24} className="text-emerald-700" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-2">Consistent Excellence</h3>
                  <p className="text-gray-600">
                    Every therapist on our team meets rigorous standards. You can expect the same
                    high-quality experience, every single time.
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="bg-emerald-100 rounded-full p-2 flex-shrink-0">
                  <Star size={24} className="text-emerald-700" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-2">Privacy & Comfort</h3>
                  <p className="text-gray-600">
                    Enjoy your treatment in the privacy of your own environment, without the
                    discomfort of shared spaces or unfamiliar settings.
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="bg-emerald-100 rounded-full p-2 flex-shrink-0">
                  <Star size={24} className="text-emerald-700" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-2">Personalized Care</h3>
                  <p className="text-gray-600">
                    We listen to your needs and customize each session to address your specific
                    concerns and preferences.
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="bg-emerald-100 rounded-full p-2 flex-shrink-0">
                  <Star size={24} className="text-emerald-700" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-2">Flexible Scheduling</h3>
                  <p className="text-gray-600">
                    Available 24/7 to accommodate your schedule, whether you need early morning,
                    late evening, or weekend appointments.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-emerald-50 rounded-3xl p-12 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Join Our Happy Clients
          </h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Experience the difference that professional, convenient, and personalized massage
            therapy can make in your life. Book your first session today.
          </p>
          <button
            onClick={() => onNavigate('book')}
            className="bg-emerald-700 text-white px-10 py-4 rounded-full text-lg font-semibold hover:bg-emerald-800 transition-all hover:shadow-2xl hover:scale-105"
          >
            Book Your First Session
          </button>
        </div>
      </div>
    </div>
  );
}
