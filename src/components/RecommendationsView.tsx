import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Eye, ShoppingCart, Info, RotateCcw } from 'lucide-react';
import { MenuItem } from '../types';

interface RecommendationsViewProps {
  answers: { [key: number]: string };
  availableMenus: MenuItem[];
  onSelectMenu: (menuId: string) => void;
  onViewAllMenu: () => void;
  onResetQuiz: () => void;
}

export default function RecommendationsView({
  answers,
  availableMenus,
  onSelectMenu,
  onViewAllMenu,
  onResetQuiz
}: RecommendationsViewProps) {
  const mood = answers[1]; // segar/hangat/tradisional/creamy
  const familiarity = answers[2]; // baru/pernah/sering
  const format = answers[3]; // cup/bottle/warm
  const avoid = answers[4]; // none/sensitif-asam/tidak-suka-pedas/alergi-susu
  const sweetness = answers[5]; // less-sugar/normal/extra-sweet

  // Smart matching algorithm from prototype
  let recommendations = availableMenus.filter(m => m.isAvailable);

  // Filter based on Mood
  if (mood && mood !== 'all') {
    recommendations = recommendations.filter(
      m => m.category.toLowerCase() === mood || m.tags.includes(mood)
    );
  }

  // Filter out avoided ingredients
  if (avoid && avoid !== 'none') {
    recommendations = recommendations.filter(m => !m.avoidIf.includes(avoid));
  }

  // Sort based on "best-seller" status for ranking
  recommendations.sort((a, b) => {
    let scoreA = 0;
    let scoreB = 0;
    if (a.tags.includes('best-seller')) scoreA += 2;
    if (b.tags.includes('best-seller')) scoreB += 2;
    // Boost score if tags match mood selection specifically
    if (mood && a.tags.includes(mood)) scoreA += 1;
    if (mood && b.tags.includes(mood)) scoreB += 1;
    return scoreB - scoreA;
  });

  // Take top 3 recommendations
  const finalRecs = recommendations.slice(0, 3);

  // If no accurate matches found due to harsh avoid conditions, fallback to general best sellers
  const listToRender = finalRecs.length > 0 
    ? finalRecs 
    : availableMenus.filter(m => m.isAvailable).slice(0, 3);

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 md:py-12 min-h-[calc(100vh-100px)]">
      {/* Header */}
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#1a3c2f]/10 border border-[#1a3c2f]/20 rounded-full text-xs font-semibold text-[#1a3c2f] mb-3">
          <Sparkles size={12} className="text-[#c9a96e]" /> Smart Recommendation Engine
        </div>
        <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1a3c2f]">
          Rekomendasi Racikan Khusus
        </h2>
        <p className="text-stone-500 text-sm mt-2 max-w-md mx-auto">
          Berdasarkan mood rasa, kesukaan, dan bahan yang ingin Anda hindari. Racikan ini paling cocok untuk dinikmati saat ini!
        </p>
      </div>

      {/* Grid List */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        {listToRender.map((menu, i) => {
          const categoryClassMap: { [key: string]: string } = {
            segar: 'bg-emerald-50 text-emerald-800 border-emerald-200/50',
            hangat: 'bg-orange-50 text-orange-800 border-orange-200/50',
            tradisional: 'bg-stone-100 text-stone-800 border-stone-200/50',
            creamy: 'bg-purple-50 text-purple-800 border-purple-200/50',
          };
          const badgeClass = categoryClassMap[menu.category.toLowerCase()] || 'bg-stone-50 text-stone-700';

          return (
            <motion.div
              key={menu.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              onClick={() => onSelectMenu(menu.id)}
              className="group bg-white border border-stone-100 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between cursor-pointer"
            >
              {/* Image Header wrapper */}
              <div className="relative aspect-video w-full overflow-hidden">
                <img
                  src={menu.image}
                  alt={menu.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                  <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${badgeClass}`}>
                    {menu.category}
                  </span>
                  {menu.tags.includes('best-seller') && (
                    <span className="bg-amber-100 text-amber-800 border border-amber-200 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">
                      Terlaris
                    </span>
                  )}
                </div>
              </div>

              {/* Body details */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-serif text-xl font-bold text-stone-900 group-hover:text-[#1a3c2f] transition-colors mb-2">
                    {menu.name}
                  </h3>
                  <p className="text-stone-500 text-xs sm:text-sm font-light leading-relaxed mb-4 line-clamp-3">
                    {menu.description}
                  </p>
                </div>

                <div>
                  <div className="flex items-center gap-1 flex-wrap mb-4">
                    {menu.ingredients.slice(0, 3).map(ing => (
                      <span key={ing} className="bg-stone-50 text-stone-600 text-[10px] px-2 py-0.5 rounded border border-stone-200/60 font-mono">
                        {ing}
                      </span>
                    ))}
                    {menu.ingredients.length > 3 && (
                      <span className="text-[10px] text-stone-400 font-mono pl-1">
                        +{menu.ingredients.length - 3} lainnya
                      </span>
                    )}
                  </div>

                  <div className="pt-4 border-t border-stone-100 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-stone-400 uppercase tracking-widest font-mono">
                        Mulai dari
                      </span>
                      <div className="text-[#1a3c2f] font-bold text-lg font-mono">
                        Rp {menu.priceCup.toLocaleString('id')}
                      </div>
                    </div>
                    
                    <button className="bg-[#1a3c2f] hover:bg-[#2d5a48] text-white p-2.5 rounded-xl transition-all duration-300">
                      <ShoppingCart size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Back tools & View All option */}
      <div className="border-t border-stone-200 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <button
          onClick={onResetQuiz}
          className="flex items-center gap-2 text-stone-500 hover:text-stone-700 font-medium text-xs sm:text-sm py-2 cursor-pointer"
        >
          <RotateCcw size={16} />
          Ulangi Cari Racikan (Quiz)
        </button>

        <div className="flex gap-3">
          <button
            onClick={onViewAllMenu}
            className="bg-[#c9a96e] hover:bg-[#e8d5a3] text-[#1a3c2f] font-semibold text-xs sm:text-sm px-6 py-3 rounded-xl shadow-md cursor-pointer transition-all active:scale-95 flex items-center gap-2"
          >
            <Eye size={16} />
            Lihat Menu Lengkap
          </button>
        </div>
      </div>
    </div>
  );
}
