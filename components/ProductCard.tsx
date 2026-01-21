
import React from 'react';
import { ShoppingCart, ExternalLink } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const discount = Math.round(((product.originalPrice - product.salePrice) / product.originalPrice) * 100);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
  };

  const getTagColor = (tag: string) => {
    switch (tag) {
      case 'Deal hot': return 'bg-red-500';
      case 'Bán chạy': return 'bg-orange-500';
      case 'Giảm sâu': return 'bg-purple-600';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="group bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
      <div className="relative aspect-square overflow-hidden bg-gray-100">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          loading="lazy"
        />
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          <span className={`${getTagColor(product.tag)} text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider shadow-lg`}>
            {product.tag}
          </span>
          <span className="bg-white/90 backdrop-blur-sm text-[#EE4D2D] text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider shadow-md">
            -{discount}%
          </span>
        </div>
      </div>

      <div className="p-5">
        <p className="text-xs font-medium text-[#EE4D2D] mb-1.5 uppercase tracking-wide">
          {product.category}
        </p>
        <h3 className="text-base font-semibold text-gray-900 mb-3 line-clamp-2 h-12 leading-snug group-hover:text-[#EE4D2D] transition-colors">
          {product.name}
        </h3>

        <div className="flex items-end gap-2 mb-6">
          <span className="text-xl font-bold text-gray-900">
            {formatPrice(product.salePrice)}
          </span>
          <span className="text-sm text-gray-400 line-through mb-1">
            {formatPrice(product.originalPrice)}
          </span>
        </div>

        <a 
          href={product.affiliateUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full inline-flex items-center justify-center gap-2 bg-[#EE4D2D] text-white py-3 px-4 rounded-xl font-bold shadow-md hover:bg-[#d73211] hover:shadow-orange-200 transition-all active:scale-95"
        >
          <ShoppingCart className="w-4 h-4" />
          Mua Ngay
          <ExternalLink className="w-3.5 h-3.5 opacity-60" />
        </a>
      </div>
    </div>
  );
};

export default ProductCard;
