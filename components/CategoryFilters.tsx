import React from 'react';

interface CategoryFiltersProps {
  categories: string[];
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
}

const CategoryFilters: React.FC<CategoryFiltersProps> = ({ categories, selectedCategory, onSelectCategory }) => {
  return (
    <div className="flex overflow-x-auto no-scrollbar gap-2 pb-2 mb-8">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => onSelectCategory(cat)}
          className={`whitespace-nowrap px-6 py-2.5 rounded-2xl text-sm font-semibold transition-all ${
            selectedCategory === cat
              ? 'bg-[#EE4D2D] text-white shadow-lg shadow-orange-100 scale-105'
              : 'bg-white text-gray-600 border border-gray-200 hover:border-orange-200 hover:text-[#EE4D2D]'
          }`}
        >
          {cat}
        </button>
      ))}
    </div>
  );
};

export default CategoryFilters;