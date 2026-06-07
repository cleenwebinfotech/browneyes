import { Heart, Award, Users, Sparkles } from 'lucide-react';

interface AboutProps {
  onNavigate: (page: string) => void;
}

export default function About({ onNavigate }: AboutProps) {
  const values = [
    {
      icon: Heart,
      title: 'Client-Centered Care',
      description: 'Your comfort, privacy, and wellness are our top priorities. Every session is tailored to your unique needs.',
    },
    {
      icon: Award,
      title: 'Professional Excellence',
      description: 'Our therapists are highly trained, licensed professionals with years of experience in therapeutic massage.',
    },
    {
      icon: Users,
      title: 'Personalized Service',
      description: 'We take time to understand your preferences and create customized treatment plans for optimal results.',
    },
    {
      icon: Sparkles,
      title: 'Premium Experience',
      description: 'From booking to treatment, we ensure every touchpoint reflects our commitment to luxury and quality.',
    },
  ];

  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            About Tessy home Service Massage
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            Your trusted partner in wellness and relaxation
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 mb-20 max-w-6xl mx-auto">
          <div className="space-y-6">
            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-8 h-full flex items-center justify-center">
              <div className="text-center">
                <Sparkles size={80} className="text-emerald-700 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-gray-900">Premium Mobile Spa</h3>
              </div>
            </div>
          </div>
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-gray-900">Our Story</h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              Founded with a simple yet powerful vision: to bring professional spa-quality massage
              therapy directly to you. We recognized that busy schedules, traffic, and the stress
              of daily life often prevent people from prioritizing their wellness.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              Tessy home Service Massage was born from the belief that everyone deserves access
              to therapeutic, rejuvenating massage therapy in the comfort and privacy of their
              chosen environment. No more rushing to appointments or settling for rushed,
              impersonal service.
            </p>
          </div>
        </div>

        <div className="bg-emerald-700 text-white rounded-3xl p-12 mb-20">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-6">You Deserve Better</h2>
            <p className="text-xl leading-relaxed mb-6">
              Say goodbye to rushed massages by rookie therapists in places that make you feel
              more stressed. We believe your wellness journey should be as relaxing as the
              destination itself.
            </p>
            <p className="text-xl leading-relaxed">
              Our mobile spa brings the ambiance, expertise, and premium service of a luxury
              day spa directly to your home, office, or hotel room. Experience the difference
              that true professionalism makes.
            </p>
          </div>
        </div>

        <div className="mb-20">
          <h2 className="text-4xl font-bold text-gray-900 text-center mb-12">Our Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-white border-2 border-gray-100 rounded-xl p-6 hover:border-emerald-300 hover:shadow-xl transition-all"
              >
                <value.icon size={48} className="text-emerald-700 mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gray-50 rounded-3xl p-12 mb-20">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
              More Than Just Massage
            </h2>
            <div className="space-y-6 text-lg text-gray-600">
              <p className="leading-relaxed">
                Massage therapy is not just a pleasurable indulgence. A regular regimen of
                professional massage can provide transformative health benefits that extend far
                beyond the treatment table.
              </p>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-white rounded-xl p-6">
                  <h3 className="font-semibold text-gray-900 mb-3">Physical Benefits</h3>
                  <ul className="space-y-2 text-gray-600">
                    <li>• Reduces chronic aches and pains</li>
                    <li>• Improves circulation and flexibility</li>
                    <li>• Accelerates injury recovery</li>
                    <li>• Lowers blood pressure</li>
                  </ul>
                </div>
                <div className="bg-white rounded-xl p-6">
                  <h3 className="font-semibold text-gray-900 mb-3">Mental Benefits</h3>
                  <ul className="space-y-2 text-gray-600">
                    <li>• Reduces stress and anxiety</li>
                    <li>• Improves sleep quality</li>
                    <li>• Boosts immune system</li>
                    <li>• Enhances overall well-being</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-3xl p-12">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">
              The Tessy Difference
            </h2>
            <div className="space-y-4 text-lg text-gray-700">
              <p className="leading-relaxed">
                <strong>Convenience Redefined:</strong> We come to you, fully equipped with
                professional massage tables, premium oils, fresh linens, and everything needed
                to transform any space into a tranquil spa environment.
              </p>
              <p className="leading-relaxed">
                <strong>Expert Therapists:</strong> Every member of our team is carefully
                selected, thoroughly trained, and passionate about therapeutic wellness. We
                don't just hire massage therapists; we partner with healing artists.
              </p>
              <p className="leading-relaxed">
                <strong>Flexible Scheduling:</strong> Available 24/7 because we understand that
                wellness doesn't keep a 9-to-5 schedule. Whether you need morning relief before
                a big presentation or late-night relaxation after a long day, we're here.
              </p>
              <p className="leading-relaxed">
                <strong>Privacy & Comfort:</strong> Enjoy your treatment in familiar surroundings
                where you feel most at ease. No shared spaces, no crowds, just you and healing
                therapeutic touch.
              </p>
            </div>
          </div>
        </div>

        <div className="text-center mt-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Ready to Experience the Tessy Difference?
          </h2>
          <button
            onClick={() => onNavigate('book')}
            className="bg-emerald-700 text-white px-10 py-4 rounded-full text-lg font-semibold hover:bg-emerald-800 transition-all hover:shadow-2xl hover:scale-105"
          >
            Book Your Session
          </button>
        </div>
      </div>
    </div>
  );
}
