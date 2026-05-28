import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, Coffee, Flame, Heart, Sparkles, Filter } from 'lucide-react';
import { MenuItem } from '../types';

interface MenuViewProps {
  availableMenus: MenuItem[];
  onSelectMenu: (menuId: string) => void;
  onBack: () => void;
}

const CATEGORIES = [
  { id: 'all', label: 'Semu', desc: 'Semua Racikan' },
  { id: 'Segar', label: 'Segar', desc: 'Kunyit & Asam dingin' },
  { id: 'Hangat', label: 'Hangat', desc: 'Rempah Jahe hangat' },
  { id: 'Tradisional', label: 'Tradisional', desc: 'Beras Kencur klasik' },
  { id: 'Creamy', label: 'Creamy', desc: 'Sari susuan herbal' },
  { id: 'Botol', label: 'Botol', desc: 'Penyajian Botolan' }
];

export default function MenuView({
  availableMenus,
  onSelectMenu,
  onBack
}: MenuViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const handleSelectCategory = (catId: string) => {
    setSelectedCategory(catId);
  };

  const filteredMenus = availableMenus.filter(menu => {
    if (!menu.isAvailable) return false;
    if (selectedCategory === 'all') return true;
    if (selectedCategory === 'Botol') return menu.temperatureOptions.includes('bottle');
    return menu.category === selectedCategory;
  });

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 md:py-12 min-h-[calc(100vh-100px)]">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <button
          onClick={onBack}
          className="w-10 h-10 rounded-full border border-stone-200 bg-white hover:bg-stone-50 active:scale-95 flex items-center justify-center transition-all cursor-pointer shadow-sm text-stone-700"
        >
          <ChevronLeft size={20} />
        </button>
        <div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1a3c2f]">
            Menu Racikan Lengkap
          </h2>
          <p className="text-stone-500 text-xs sm:text-sm">
            Eksplorasi jamu berkhasiat tinggi dengan cita rasa modern nan memikat.
          </p>
        </div>
      </div>

      {/* Categories Horizontal Scroll Layout */}
      <div className="flex gap-2.5 overflow-x-auto pb-4 scrollbar-none snap-x font-sans">
        {CATEGORIES.map(cat => {
          const isActive = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => handleSelectCategory(cat.id)}
              className={`snap-start px-5 py-3 rounded-2xl text-xs font-semibold whitespace-nowrap cursor-pointer transition-all ${
                isActive
                  ? 'bg-[#1a3c2f] text-white shadow-md shadow-[#1a3c2f]/10'
                  : 'bg-white border border-stone-200 text-stone-600 hover:border-stone-300'
              }`}
            >
              <div>{cat.label}</div>
              <div className={`text-[9px] font-light font-sans mt-0.5 ${isActive ? 'text-[#c9a96e]' : 'text-stone-400'}`}>
                {cat.desc}
              </div>
            </button>
          );
        })}
      </div>

      {/* Grid displays */}
      <div className="mt-8">
        {filteredMenus.length === 0 ? (
          <div className="text-center py-16 bg-white border border-dashed border-stone-200 rounded-3xl">
            <div className="text-4xl mb-3">🍯</div>
            <h3 className="font-serif font-bold text-lg text-stone-800">Menu Kosong</h3>
            <p className="text-stone-400 text-xs mt-1">Belum ada menu yang siap di kategori ini.</p>
          </div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-2 md:grid-cols-3 gap-4 lg:gap-6"
          >
            <AnimatePresence mode="popLayout">
              {filteredMenus.map((menu, idx) => (
                <motion.div
                  key={menu.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  onClick={() => onSelectMenu(menu.id)}
                  className="bg-white border border-stone-100 rounded-2xl overflow-hidden hover:shadow-lg hover:border-stone-200 cursor-pointer transition-all duration-300 flex flex-col justify-between"
                >
                  <div className="relative aspect-square w-full bg-stone-100">
                    <img
                      src={menu.image}
                      alt={menu.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-2 left-2 flex gap-1">
                      <span className={`text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                        menu.category === 'Segar' ? 'bg-emerald-500 text-white' :
                        menu.category === 'Hangat' ? 'bg-orange-500 text-white' :
                        menu.category === 'Tradisional' ? 'bg-amber-600 text-white' : 'bg-purple-500 text-white'
                      }`}>
                        {menu.category}
                      </span>
                    </div>
                  </div>
                  
                  <div className="p-4">
                    <span className="text-[9px] text-[#c9a96e] uppercase tracking-wider font-mono font-bold block mb-0.5">
                      {menu.tags.includes('best-seller') ? 'Terlaris' : 'Favorit'}
                    </span>
                    <h3 className="font-serif font-bold text-stone-800 text-sm sm:text-base leading-snug truncate">
                      {menu.name}
                    </h3>
                    <div className="text-[#1a3c2f] font-bold text-xs sm:text-sm font-mono mt-1">
                      Rp {menu.priceCup.toLocaleString('id')}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </div>
  );
}
