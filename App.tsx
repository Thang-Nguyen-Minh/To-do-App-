
import React, { useState, useMemo, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import CategoryFilters from './components/CategoryFilters';
import ProductCard from './components/ProductCard';
import Benefits from './components/Benefits';
import Footer from './components/Footer';
import { Product } from './types';
import { PRODUCTS as MOCK_PRODUCTS } from './constants';
import { Sparkles, Loader2, AlertCircle } from 'lucide-react';

const SHEET_ID = "2PACX-1vQPa5YeOkZ7ghJ498LLB_Lg6AZjRUE1Dpc6Ez-2BQRpEyqgmmZMybGTs_3ZpupGwxW0JShwiq3zTueu";

const App: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('Tất cả');
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProducts = async () => {
    try {
      setIsLoading(true);
      // Sử dụng timestamp để tránh cache của Vercel Edge Network hoặc Browser
      const csvUrl = `https://docs.google.com/spreadsheets/d/e/${SHEET_ID}/pub?gid=0&single=true&output=csv&t=${Date.now()}`;
      
      const response = await fetch(csvUrl, { cache: 'no-store' });
      if (!response.ok) throw new Error('Không thể kết nối với dữ liệu Google Sheets');
      
      const csvText = await response.text();
      const lines = csvText.split(/\r?\n/);
      
      const parseCSVLine = (text: string) => {
        const result = [];
        let cur = '';
        let inQuote = false;
        for (let i = 0; i < text.length; i++) {
          const char = text[i];
          if (char === '"') inQuote = !inQuote;
          else if (char === ',' && !inQuote) {
            result.push(cur.trim());
            cur = '';
          } else cur += char;
        }
        result.push(cur.trim());
        return result;
      };

      const formattedProducts: Product[] = lines.slice(1)
        .map(line => parseCSVLine(line))
        .filter(row => row.length >= 6 && row[1] !== "")
        .map((row, index) => {
          const cleanPrice = (val: string) => parseInt(val.replace(/\D/g, '')) || 0;
          const originalPrice = cleanPrice(row[4] || "0");
          const salePrice = cleanPrice(row[5] || "0");

          return {
            id: `product-${index}`,
            category: row[0] || 'Khác',
            name: row[1],
            affiliateUrl: row[2],
            image: row[3],
            originalPrice,
            salePrice,
            tag: salePrice < originalPrice * 0.7 ? 'Giảm sâu' : 'Deal hot'
          };
        });

      if (formattedProducts.length === 0) throw new Error("Sheet rỗng");

      setProducts(formattedProducts);
      setError(null);
    } catch (err) {
      console.error("Fetch Error:", err);
      setError("Dữ liệu đang được cập nhật, vui lòng thử lại sau.");
      setProducts(MOCK_PRODUCTS.map(p => ({...p, category: p.category.toString()})));
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const categories = useMemo(() => {
    const cats = Array.from(new Set(products.map(p => p.category)));
    return ['Tất cả', ...cats];
  }, [products]);

  const filteredProducts = useMemo(() => {
    if (selectedCategory === 'Tất cả') return products;
    return products.filter(p => p.category === selectedCategory);
  }, [selectedCategory, products]);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />
      <main className="flex-grow">
        <Hero />
        <section id="catalog" className="py-16 bg-white border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Sparkles className="w-5 h-5 text-[#EE4D2D]" />
                  <span className="text-sm font-bold text-[#EE4D2D] uppercase tracking-wider">Live Sync</span>
                </div>
                <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">
                  Danh Mục <span className="text-[#EE4D2D]">Săn Sale</span>
                </h2>
              </div>
              <div className="flex flex-col items-start md:items-end gap-2">
                <p className="text-gray-500 text-sm md:text-right">Tự động cập nhật từ Google Sheets.</p>
                {error && (
                  <div className="text-amber-600 text-xs font-bold bg-amber-50 px-3 py-1 rounded-full flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" /> {error}
                  </div>
                )}
              </div>
            </div>

            <CategoryFilters 
              categories={categories}
              selectedCategory={selectedCategory} 
              onSelectCategory={setSelectedCategory} 
            />

            {isLoading ? (
              <div className="py-24 flex flex-col items-center justify-center gap-4">
                <Loader2 className="w-12 h-12 text-[#EE4D2D] animate-spin" />
                <p className="text-gray-500 font-bold animate-pulse">Đang lấy dữ liệu từ kho...</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredProducts.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
            
            <div className="mt-12 text-center">
              <button 
                onClick={fetchProducts}
                className="px-10 py-4 rounded-2xl bg-gray-900 text-white font-bold hover:bg-[#EE4D2D] transition-all shadow-lg active:scale-95"
              >
                Cập Nhật Deal Mới
              </button>
            </div>
          </div>
        </section>
        <Benefits />
      </main>
      <Footer />
    </div>
  );
};

export default App;
