import { Mail, Phone, Clock } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold text-emerald-400 mb-4">Tessy home Service Massage</h3>
            <p className="text-gray-300 leading-relaxed">
              Professional mobile massage and spa services delivered to your home, office, or hotel.
              Experience luxury wellness wherever you are.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Opening Hours</h4>
            <div className="space-y-2 text-gray-300">
              <div className="flex items-start space-x-2">
                <Clock size={20} className="text-emerald-400 mt-0.5" />
                <div>
                  <p>Mon - Fri: 7am - 10pm</p>
                  <p>Saturday: 9am - 10pm</p>
                  <p>Sunday: 9am - 10pm</p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
            <div className="space-y-3 text-gray-300">
              <a
                href="mailto:info@tessy.ng"
                className="flex items-center space-x-2 hover:text-emerald-400 transition-colors"
              >
                <Mail size={20} className="text-emerald-400" />
                <span>info@tessy.ng</span>
              </a>
              <a
                href="https://wa.me/234903690319"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 hover:text-emerald-400 transition-colors"
              >
                <Phone size={20} className="text-emerald-400" />
                <span>+234 903 690 319</span>
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm">
              &copy; {new Date().getFullYear()} Tessy home Service Massage. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm text-gray-400">
              <a href="#" className="hover:text-emerald-400 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-emerald-400 transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
