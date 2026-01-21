
import React from 'react';
import { CheckCircle, ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative overflow-hidden pt-12 pb-16 lg:pt-20 lg:pb-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col items-center text-center">
          {/* Official Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-50 border border-green-100 mb-8 animate-fade-in">
            <CheckCircle className="w-4 h-4 text-green-600" />
            <span className="text-xs font-semibold text-green-700 uppercase tracking-wider">
              Link Sản Phẩm Chính Hãng 100%
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
            Deal ngon mỗi ngày – <br className="hidden sm:block" />
            <span className="text-[#EE4D2D]">mua đúng giá, đúng chỗ</span>
          </h1>
          
          <p className="text-lg text-gray-600 max-w-2xl mb-10 leading-relaxed">
            Săn deal Shopee chưa bao giờ dễ dàng hơn. Chúng tôi tổng hợp những sản phẩm chất lượng nhất, 
            giá tốt nhất và cam kết link chính hãng để bạn yên tâm mua sắm.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <a 
              href="#catalog"
              className="inline-flex items-center justify-center px-8 py-4 bg-[#EE4D2D] text-white font-bold rounded-2xl shadow-lg shadow-orange-200 hover:bg-[#d73211] transition-all transform hover:scale-105 active:scale-95 group"
            >
              Xem deal hot hôm nay
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a 
              href="#benefits"
              className="inline-flex items-center justify-center px-8 py-4 bg-gray-50 text-gray-700 font-semibold rounded-2xl hover:bg-gray-100 transition-colors border border-gray-200"
            >
              Tìm hiểu thêm
            </a>
          </div>
          
          {/* Hero Decorative Elements */}
          <div className="mt-16 grid grid-cols-3 sm:grid-cols-6 gap-8 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
             {/* Simple placeholders for brands/trust icons */}
             <div className="text-sm font-bold text-gray-400 text-center uppercase">Shopee Mall</div>
             <div className="text-sm font-bold text-gray-400 text-center uppercase">Yêu Thích+</div>
             <div className="text-sm font-bold text-gray-400 text-center uppercase">FreeShip</div>
             <div className="text-sm font-bold text-gray-400 text-center uppercase hidden sm:block">Xtra</div>
             <div className="text-sm font-bold text-gray-400 text-center uppercase hidden sm:block">Flash Sale</div>
             <div className="text-sm font-bold text-gray-400 text-center uppercase hidden sm:block">Hoàn Xu</div>
          </div>
        </div>
      </div>
      
      {/* Background decoration */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-orange-100 rounded-full blur-3xl opacity-30 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-96 h-96 bg-blue-50 rounded-full blur-3xl opacity-50 pointer-events-none"></div>
    </section>
  );
};

export default Hero;
