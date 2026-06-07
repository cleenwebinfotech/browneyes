import { Menu, X, Phone, Sparkles } from 'lucide-react';
import { useState } from 'react';

interface HeaderProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export default function Header({ currentPage, onNavigate }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { name: 'Home', page: 'home' },
    { name: 'About Us', page: 'about' },
    { name: 'Services', page: 'services' },
    { name: 'Testimonials', page: 'testimonials' },
    { name: 'Contact', page: 'contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 bg-white shadow-md z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <button
            onClick={() => onNavigate('home')}
            className="flex items-center space-x-3 hover:opacity-90 transition-opacity"
          >
            <div className="bg-gradient-to-br from-emerald-600 to-teal-600 rounded-full p-2">
              <Sparkles size={32} className="text-white" />
            </div>
            <div className="text-left">
              <div className="text-2xl font-bold text-emerald-700">Tessy</div>
              <div className="text-xs text-gray-600 -mt-1">home Service Massage</div>
            </div>
          </button>

          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.page}
                onClick={() => onNavigate(item.page)}
                className={`text-sm font-medium transition-colors ${
                  currentPage === item.page
                    ? 'text-emerald-700 border-b-2 border-emerald-700'
                    : 'text-gray-700 hover:text-emerald-700'
                }`}
              >
                {item.name}
              </button>
            ))}
            <button
              onClick={() => onNavigate('book')}
              className="bg-emerald-700 text-white px-6 py-2.5 rounded-full font-medium hover:bg-emerald-800 transition-all hover:shadow-lg"
            >
              Book Now
            </button>
          </nav>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-gray-700 hover:text-emerald-700"
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden pb-4 animate-fade-in">
            <nav className="flex flex-col space-y-3">
              {navItems.map((item) => (
                <button
                  key={item.page}
                  onClick={() => {
                    onNavigate(item.page);
                    setIsMenuOpen(false);
                  }}
                  className={`text-left px-4 py-2 rounded transition-colors ${
                    currentPage === item.page
                      ? 'bg-emerald-100 text-emerald-700 font-medium'
                      : 'text-gray-700 hover:bg-emerald-50'
                  }`}
                >
                  {item.name}
                </button>
              ))}
              <button
                onClick={() => {
                  onNavigate('book');
                  setIsMenuOpen(false);
                }}
                className="bg-emerald-700 text-white px-4 py-2.5 rounded-full font-medium hover:bg-emerald-800 transition-all"
              >
                Book Now
              </button>
            </nav>
          </div>
        )}
      </div>

      <div className="bg-emerald-700 text-white py-2">
        <div className="container mx-auto px-4 flex items-center justify-center space-x-6 text-sm">
          <a href="https://wa.me/234903690319" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 hover:text-emerald-200 transition-colors">
            <Phone size={16} />
            <span>WhatsApp: +234 903 690 319</span>
          </a>
          <span className="hidden sm:inline">|</span>
          <span className="hidden sm:inline">24/7 Available</span>
        </div>
      </div>
    </header>
  );
}
