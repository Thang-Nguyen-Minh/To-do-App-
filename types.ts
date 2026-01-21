import React from 'react';

export type Tag = 'Deal hot' | 'Bán chạy' | 'Giảm sâu';

export interface Product {
  id: string;
  name: string;
  image: string;
  originalPrice: number;
  salePrice: number;
  category: string; // Đổi từ enum sang string để hỗ trợ danh mục tự động từ Sheet
  tag: Tag;
  affiliateUrl: string;
}

export interface Benefit {
  title: string;
  description: string;
  icon: React.ReactNode;
}