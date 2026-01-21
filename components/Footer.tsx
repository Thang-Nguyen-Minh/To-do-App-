
import React from 'react';
import { Facebook, Instagram, Mail, Phone, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-gray-100 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-[#EE4D2D] rounded-lg flex items-center justify-center text-white font-bold text-lg">
                TN
              </div>
              <span className="font-bold text-lg tracking-tight">
                Thanh Nhàn <span className="text-[#EE4D2D]">Shop</span>
              </span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed mb-6">
              Chuyên trang săn deal, tổng hợp mã giảm giá và sản phẩm chính hãng Shopee Mall chất lượng nhất từ Thanh Nhàn Shop.
            </p>
            <div className="flex gap-4">
              <a href="https://www.facebook.com/nahnhnaht" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-gray-400 hover:text-[#EE4D2D] hover:bg-orange-50 transition-all">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-gray-400 hover:text-[#EE4D2D] hover:bg-orange-50 transition-all">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 mb-6">Liên Hệ</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#EE4D2D]" />
                <a href="tel:0123456789" className="hover:text-[#EE4D2D]">0123 456 789</a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#EE4D2D]" />
                <a href="mailto:thanhnhan@gmail.com" className="hover:text-[#EE4D2D]">thanhnhan@gmail.com</a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#EE4D2D]" />
                <span>Việt Nam</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 mb-6">Chính Sách</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li><a href="#" className="hover:text-[#EE4D2D] transition-colors">Quy định bảo mật</a></li>
              <li><a href="#" className="hover:text-[#EE4D2D] transition-colors">Điều khoản sử dụng</a></li>
              <li><a href="#" className="hover:text-[#EE4D2D] transition-colors">Liên hệ hợp tác</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 mb-6">Đăng Ký Nhận Deal</h4>
            <p className="text-gray-500 text-sm mb-4 leading-relaxed">
              Nhận ngay thông báo khi Thanh Nhàn Shop cập nhật các đợt Flash Sale lớn nhất.
            </p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Email của bạn" 
                className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 text-sm w-full focus:outline-none focus:border-orange-300 focus:ring-2 focus:ring-orange-100"
              />
              <button className="bg-[#EE4D2D] text-white px-4 py-2 rounded-xl font-bold text-sm hover:bg-[#d73211]">
                Gửi
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-400 text-center md:text-left leading-relaxed max-w-2xl">
            <span className="font-bold">Disclaimer:</span> Website này hoạt động như một nền tảng tiếp thị liên kết của Thanh Nhàn Shop. Chúng tôi không trực tiếp bán sản phẩm. Mọi giao dịch, thanh toán và bảo hành được thực hiện trực tiếp trên nền tảng Shopee. Chúng tôi cam kết chia sẻ các sản phẩm chất lượng, với giá ưu đãi tốt nhất.
          </p>
          <p className="text-xs text-gray-400 whitespace-nowrap">
            © {new Date().getFullYear()} Thanh Nhàn Shop. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
