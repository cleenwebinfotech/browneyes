import { useState } from 'react';
import { Calendar, Clock, MapPin, User, Mail, Phone, MessageSquare, Send } from 'lucide-react';

export default function Book() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    duration: '',
    date: '',
    time: '',
    location: '',
    address: '',
    additionalInfo: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const services = [
    'Swedish Massage',
    'Deep Tissue Massage',
    'Hot Stone Massage',
    'Nuru Massage',
    'Erotic Massage',
    'Soapy Massage',
    'Head Massage',
    'Couple Deep Tissue Massage',
    'Couple Nuru Massage',
    'Kings Nuru Massage',
    'Premium Nuru Massage',
    'Manicure & Pedicure',
    'Sports Massage',
    'Physiotherapy Massage',
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    const formBody = new FormData();
    formBody.append('name', formData.name);
    formBody.append('email', formData.email);
    formBody.append('phone', formData.phone);
    formBody.append('service', formData.service);
    formBody.append('duration', formData.duration);
    formBody.append('date', formData.date);
    formBody.append('time', formData.time);
    formBody.append('location', formData.location);
    formBody.append('address', formData.address);
    formBody.append('additionalInfo', formData.additionalInfo);
    formBody.append('_to', 'info@tessy.ng');
    formBody.append('_subject', `New Booking Request: ${formData.service}`);

    try {
      const response = await fetch('https://formsubmit.co/info@tessy.ng', {
        method: 'POST',
        body: formBody,
        headers: {
          'Accept': 'application/json',
        },
      });

      if (response.ok) {
        setSubmitStatus('success');
        setFormData({
          name: '',
          email: '',
          phone: '',
          service: '',
          duration: '',
          date: '',
          time: '',
          location: '',
          address: '',
          additionalInfo: '',
        });
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen pt-32 pb-20 bg-gradient-to-br from-emerald-50 to-teal-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Book Your Session
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Ready to experience professional massage therapy in the comfort of your own space?
            Fill out the form below to schedule your appointment.
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
            <div className="bg-gradient-to-br from-emerald-700 to-teal-700 text-white p-8">
              <h2 className="text-3xl font-bold mb-2">Online Appointment</h2>
              <p className="text-emerald-100">
                Complete the form and we'll confirm your booking within 2 hours
              </p>
            </div>

            <form onSubmit={handleSubmit} className="p-8 space-y-6">
              <div className="bg-emerald-50 rounded-2xl p-6 mb-6">
                <h3 className="font-bold text-gray-900 mb-2 flex items-center">
                  <User size={20} className="mr-2 text-emerald-700" />
                  Personal Information
                </h3>
                <p className="text-sm text-gray-600">Let us know who you are</p>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-all outline-none"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-all outline-none"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-all outline-none"
                    placeholder="+234 XXX XXX XXXX"
                  />
                </div>
              </div>

              <div className="bg-emerald-50 rounded-2xl p-6 mt-8 mb-6">
                <h3 className="font-bold text-gray-900 mb-2 flex items-center">
                  <Calendar size={20} className="mr-2 text-emerald-700" />
                  Service Details
                </h3>
                <p className="text-sm text-gray-600">Choose your preferred service and timing</p>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="service" className="block text-sm font-semibold text-gray-700 mb-2">
                    Select Service *
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-all outline-none"
                  >
                    <option value="">Choose a service</option>
                    {services.map((service) => (
                      <option key={service} value={service}>
                        {service}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="duration" className="block text-sm font-semibold text-gray-700 mb-2">
                    Duration *
                  </label>
                  <select
                    id="duration"
                    name="duration"
                    value={formData.duration}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-all outline-none"
                  >
                    <option value="">Select duration</option>
                    <option value="60">60 Minutes</option>
                    <option value="90">90 Minutes</option>
                  </select>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="date" className="block text-sm font-semibold text-gray-700 mb-2">
                    Preferred Date *
                  </label>
                  <input
                    type="date"
                    id="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    required
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-all outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="time" className="block text-sm font-semibold text-gray-700 mb-2">
                    Preferred Time *
                  </label>
                  <input
                    type="time"
                    id="time"
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-all outline-none"
                  />
                </div>
              </div>

              <div className="bg-emerald-50 rounded-2xl p-6 mt-8 mb-6">
                <h3 className="font-bold text-gray-900 mb-2 flex items-center">
                  <MapPin size={20} className="mr-2 text-emerald-700" />
                  Location Details
                </h3>
                <p className="text-sm text-gray-600">Where should we come to?</p>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="location" className="block text-sm font-semibold text-gray-700 mb-2">
                    Location Type *
                  </label>
                  <select
                    id="location"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-all outline-none"
                  >
                    <option value="">Select location type</option>
                    <option value="home">Home</option>
                    <option value="office">Office</option>
                    <option value="hotel">Hotel</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="address" className="block text-sm font-semibold text-gray-700 mb-2">
                    Full Address *
                  </label>
                  <input
                    type="text"
                    id="address"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-all outline-none"
                    placeholder="Complete address with landmarks"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="additionalInfo" className="block text-sm font-semibold text-gray-700 mb-2">
                  Additional Information
                </label>
                <textarea
                  id="additionalInfo"
                  name="additionalInfo"
                  value={formData.additionalInfo}
                  onChange={handleChange}
                  rows={4}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-all outline-none resize-none"
                  placeholder="Any special requests or preferences? (e.g., allergies, pressure preferences, specific areas of focus)"
                />
              </div>

              {submitStatus === 'success' && (
                <div className="bg-green-50 border-2 border-green-200 text-green-800 px-4 py-3 rounded-lg">
                  <strong>Booking Submitted!</strong> We'll confirm your appointment within 2 hours.
                  Check your email or expect a call from us shortly.
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="bg-red-50 border-2 border-red-200 text-red-800 px-4 py-3 rounded-lg">
                  Oops! Something went wrong. Please try again or book via WhatsApp: +234 903 690 319
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-emerald-700 text-white py-4 rounded-full text-lg font-semibold hover:bg-emerald-800 transition-all hover:shadow-xl disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
              >
                <span>{isSubmitting ? 'Submitting...' : 'Book Now'}</span>
                <Send size={20} />
              </button>

              <p className="text-center text-gray-600 text-sm">
                By booking, you agree to our terms of service. We'll contact you within 2 hours to
                confirm your appointment. For immediate booking, WhatsApp us at +234 903 690 319
              </p>
            </form>
          </div>

          <div className="mt-12 grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl p-6 shadow-lg text-center">
              <Clock size={32} className="text-emerald-700 mx-auto mb-3" />
              <h3 className="font-bold text-gray-900 mb-2">Quick Response</h3>
              <p className="text-gray-600 text-sm">Confirmation within 2 hours of booking</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-lg text-center">
              <Phone size={32} className="text-emerald-700 mx-auto mb-3" />
              <h3 className="font-bold text-gray-900 mb-2">24/7 Available</h3>
              <p className="text-gray-600 text-sm">Book anytime that suits your schedule</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-lg text-center">
              <MapPin size={32} className="text-emerald-700 mx-auto mb-3" />
              <h3 className="font-bold text-gray-900 mb-2">We Come to You</h3>
              <p className="text-gray-600 text-sm">Service at home, office, or hotel</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
