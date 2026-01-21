
import React from 'react';
import { ShoppingCart, Phone, Mail, Facebook, ExternalLink } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <div className="sticky top-0 z-50">
      {/* Contact Top Bar */}
      <div className="bg-gray-900 text-white text-[10px] sm:text-xs py-2 px-4 border-b border-gray-800">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3 sm:gap-6">
            <a href="tel:0123456789" className="flex items-center gap-1.5 hover:text-[#EE4D2D] transition-colors">
              <Phone className="w-3 h-3 text-[#EE4D2D]" />
              <span className="font-medium">0123 456 789</span>
            </a>
            <a href="mailto:thanhnhan@gmail.com" className="flex items-center gap-1.5 hover:text-[#EE4D2D] transition-colors hidden xs:flex">
              <Mail className="w-3 h-3 text-[#EE4D2D]" />
              <span className="font-medium">thanhnhan@gmail.com</span>
            </a>
          </div>
          <div className="flex items-center gap-4">
            <a 
              href="https://www.facebook.com/nahnhnaht" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center gap-1.5 bg-blue-600/20 hover:bg-blue-600 text-blue-400 hover:text-white px-2 py-0.5 rounded transition-all"
            >
              <Facebook className="w-3 h-3" />
              <span className="font-semibold hidden sm:inline">Facebook</span>
              <ExternalLink className="w-2.5 h-2.5 sm:hidden" />
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <header className="bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-[#EE4D2D] rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-orange-100">
              TN
            </div>
            <div className="flex flex-col -gap-1">
              <span className="font-bold text-lg leading-tight tracking-tight text-gray-900">
                Thanh Nhàn <span className="text-[#EE4D2D]">Shop</span>
              </span>
              <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest leading-none">Official Store</span>
            </div>
          </div>
          
          <div className="flex items-center gap-4 sm:gap-6">
            <nav className="hidden md:flex items-center gap-6">
              <a href="#catalog" className="text-sm font-bold text-gray-600 hover:text-[#EE4D2D] transition-colors">Sản phẩm</a>
              <a href="#benefits" className="text-sm font-bold text-gray-600 hover:text-[#EE4D2D] transition-colors">Lý do chọn TN Shop</a>
            </nav>
            <div className="h-6 w-[1px] bg-gray-200 hidden md:block"></div>
            <button className="p-2 text-gray-600 hover:text-[#EE4D2D] transition-colors relative group">
              <ShoppingCart className="w-5 h-5 group-hover:scale-110 transition-transform" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-[#EE4D2D] rounded-full border-2 border-white animate-pulse"></span>
            </button>
          </div>
        </div>
      </header>
    </div>
  );
};

export default Header;
