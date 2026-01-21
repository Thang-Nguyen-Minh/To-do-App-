
import React from 'react';
import { ShoppingBag, ShieldCheck, Zap, RefreshCw } from 'lucide-react';
import { Product, Benefit } from './types';

/** 
 * EDIT PRODUCT LIST HERE 
 * All products will automatically render in the catalog.
 */
// Fix: Category enum was removed from types.ts in favor of string, updating mock data to use strings.
export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Tai nghe Bluetooth Chống Ồn Cao Cấp',
    image: 'https://picsum.photos/seed/tech1/600/600',
    originalPrice: 1250000,
    salePrice: 890000,
    category: 'Điện tử',
    tag: 'Deal hot',
    affiliateUrl: 'https://shopee.vn'
  },
  {
    id: '2',
    name: 'Áo Khoác Nam Phong Cách Hàn Quốc',
    image: 'https://picsum.photos/seed/fashion1/600/600',
    originalPrice: 450000,
    salePrice: 299000,
    category: 'Thời trang',
    tag: 'Bán chạy',
    affiliateUrl: 'https://shopee.vn'
  },
  {
    id: '3',
    name: 'Bộ Nồi Inox 3 Đáy Cao Cấp Sunhouse',
    image: 'https://picsum.photos/seed/home1/600/600',
    originalPrice: 950000,
    salePrice: 650000,
    category: 'Gia dụng',
    tag: 'Giảm sâu',
    affiliateUrl: 'https://shopee.vn'
  },
  {
    id: '4',
    name: 'Serum Dưỡng Da Cấp Ẩm Chuyên Sâu',
    image: 'https://picsum.photos/seed/beauty1/600/600',
    originalPrice: 580000,
    salePrice: 420000,
    category: 'Làm đẹp',
    tag: 'Deal hot',
    affiliateUrl: 'https://shopee.vn'
  },
  {
    id: '5',
    name: 'Chuột Không Dây Silent Office',
    image: 'https://picsum.photos/seed/gadget1/600/600',
    originalPrice: 350000,
    salePrice: 185000,
    category: 'Phụ kiện',
    tag: 'Giảm sâu',
    affiliateUrl: 'https://shopee.vn'
  },
  {
    id: '6',
    name: 'Máy Pha Cà Phê Mini Tiện Lợi',
    image: 'https://picsum.photos/seed/home2/600/600',
    originalPrice: 2100000,
    salePrice: 1550000,
    category: 'Gia dụng',
    tag: 'Bán chạy',
    affiliateUrl: 'https://shopee.vn'
  },
  {
    id: '7',
    name: 'Đồng Hồ Thông Minh Theo Dõi Sức Khỏe',
    image: 'https://picsum.photos/seed/tech2/600/600',
    originalPrice: 1800000,
    salePrice: 1200000,
    category: 'Điện tử',
    tag: 'Giảm sâu',
    affiliateUrl: 'https://shopee.vn'
  },
  {
    id: '8',
    name: 'Túi Xách Nữ Da Thật Sang Trọng',
    image: 'https://picsum.photos/seed/fashion2/600/600',
    originalPrice: 850000,
    salePrice: 590000,
    category: 'Thời trang',
    tag: 'Deal hot',
    affiliateUrl: 'https://shopee.vn'
  },
  {
    id: '9',
    name: 'Sạc Dự Phòng 20000mAh Sạc Nhanh',
    image: 'https://picsum.photos/seed/gadget2/600/600',
    originalPrice: 600000,
    salePrice: 399000,
    category: 'Phụ kiện',
    tag: 'Bán chạy',
    affiliateUrl: 'https://shopee.vn'
  }
];

export const BENEFITS: Benefit[] = [
  {
    title: 'Chọn lọc deal thật',
    description: 'Đội ngũ săn deal kiểm tra kỹ lưỡng các mã giảm giá và chất lượng cửa hàng trước khi đăng tải.',
    icon: <ShoppingBag className="w-6 h-6 text-white" />
  },
  {
    title: 'Không tăng giá ảo',
    description: 'Cam kết chỉ chia sẻ các sản phẩm có giá trị thực tế tốt nhất, không thông qua các chiêu trò nâng giá.',
    icon: <Zap className="w-6 h-6 text-white" />
  },
  {
    title: 'Sản Phẩm Chính Hãng',
    description: '100% link dẫn tới các gian hàng Shopee Mall hoặc Shop Yêu Thích có lượt mua và đánh giá cao.',
    icon: <ShieldCheck className="w-6 h-6 text-white" />
  },
  {
    title: 'Cập nhật hằng ngày',
    description: 'Kho sản phẩm được cập nhật liên tục 24/7 để bạn không bỏ lỡ bất kỳ chương trình Flash Sale nào.',
    icon: <RefreshCw className="w-6 h-6 text-white" />
  }
];
