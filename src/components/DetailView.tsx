import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, Scale, Plus, Minus, FileText, ShoppingBag } from 'lucide-react';
import { MenuItem, CartItem } from '../types';

interface DetailViewProps {
  selectedMenu: MenuItem;
  onBack: () => void;
  onAddToCart: (cartItem: CartItem) => void;
}

export default function DetailView({
  selectedMenu,
  onBack,
  onAddToCart
}: DetailViewProps) {
  const [format, setFormat] = useState<'cup' | 'bottle'>('cup');
  const [customizations, setCustomizations] = useState<('less-sugar' | 'no-lemon' | 'extra-ginger')[]>([]);
  const [quantity, setQuantity] = useState<number>(1);
  const [notes, setNotes] = useState<string>('');
  const [totalPrice, setTotalPrice] = useState<number>(0);

  // Auto configure correct default format based on menu availability
  useEffect(() => {
    if (selectedMenu.temperatureOptions.includes('cold') || selectedMenu.temperatureOptions.includes('warm')) {
      setFormat('cup');
    } else {
      setFormat('bottle');
    }
  }, [selectedMenu]);

  // Pricing updates
  useEffect(() => {
    const basePrice = format === 'bottle' ? selectedMenu.priceBottle : selectedMenu.priceCup;
    // extra-ginger adds Rp 2,000
    const extraGingerCharge = customizations.includes('extra-ginger') ? 2000 : 0;
    const unitPrice = basePrice + extraGingerCharge;
    setTotalPrice(unitPrice * quantity);
  }, [format, customizations, quantity, selectedMenu]);

  const handleSelectFormat = (fmt: 'cup' | 'bottle') => {
    setFormat(fmt);
  };

  const handleToggleCustom = (custom: 'less-sugar' | 'no-lemon' | 'extra-ginger') => {
    if (customizations.includes(custom)) {
      setCustomizations(customizations.filter(c => c !== custom));
    } else {
      setCustomizations([...customizations, custom]);
    }
  };

  const handleQtyChange = (delta: number) => {
    const nextQty = quantity + delta;
    if (nextQty >= 1 && nextQty <= 10) {
      setQuantity(nextQty);
    }
  };

  const handleAddClick = () => {
    const basePrice = format === 'bottle' ? selectedMenu.priceBottle : selectedMenu.priceCup;
    const extraGingerCharge = customizations.includes('extra-ginger') ? 2000 : 0;
    const finalUnitPrice = basePrice + extraGingerCharge;

    const cartItem: CartItem = {
      id: 'cart_' + Date.now() + '_' + Math.random().toString(36).substr(2, 4),
      menuId: selectedMenu.id,
      menuName: selectedMenu.name,
      quantity,
      format,
      temperature: selectedMenu.temperatureOptions.includes('warm') && format === 'cup' ? 'warm' : 'cold',
      customizations,
      notes,
      price: finalUnitPrice,
      image: selectedMenu.image
    };

    onAddToCart(cartItem);
  };

  const tasteKeys: ('bitterness' | 'sourness' | 'sweetness')[] = ['bitterness', 'sourness', 'sweetness'];
  const tasteLabels: { [key: string]: string } = {
    bitterness: 'Pahit',
    sourness: 'Asam',
    sweetness: 'Manis'
  };

  const getTasteProgress = (level: 'low' | 'medium' | 'high') => {
    switch (level) {
      case 'low': return { width: '30%', bg: 'bg-emerald-500' };
      case 'medium': return { width: '60%', bg: 'bg-amber-500' };
      case 'high': return { width: '95%', bg: 'bg-rose-500' };
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-white min-h-[calc(100vh-100px)] relative flex flex-col justify-between">
      {/* Visual Image Header */}
      <div className="relative h-64 sm:h-80 w-full overflow-hidden">
        <img
          src={selectedMenu.image}
          alt={selectedMenu.name}
          className="w-full h-full object-cover filter brightness-[0.80]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-white via-white/10 to-transparent" />
        
        {/* Back Button */}
        <button
          onClick={onBack}
          className="absolute top-4 left-4 w-10 h-10 rounded-full bg-white/95 text-stone-800 hover:bg-white active:scale-95 flex items-center justify-center transition-all cursor-pointer shadow-md"
        >
          <ChevronLeft size={20} />
        </button>
      </div>

      {/* Detail Content Section */}
      <div className="px-6 pb-28 -mt-8 relative z-10 flex-1">
        <div className="bg-white rounded-3xl p-5 shadow-sm border border-stone-100/50">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span className="bg-[#1a3c2f]/10 text-primary text-[10px] font-bold uppercase px-2.5 py-1 rounded-full border border-[#1a3c2f]/15">
              {selectedMenu.category}
            </span>
            {selectedMenu.tags.includes('best-seller') && (
              <span className="bg-amber-50 border border-amber-200 text-amber-800 text-[10px] font-bold uppercase px-2.5 py-1 rounded-full">
                Favorit Warga
              </span>
            )}
          </div>

          <h1 className="font-serif text-3xl font-bold text-stone-900 leading-tight">
            {selectedMenu.name}
          </h1>
          <p className="text-stone-500 text-sm mt-2 font-light leading-relaxed">
            {selectedMenu.description}
          </p>
        </div>

        {/* Ingredients */}
        <div className="mt-6">
          <h3 className="text-xs font-bold uppercase tracking-widest text-stone-400 font-sans mb-3 flex items-center gap-1.5">
            <Scale size={12} className="text-[#c9a96e]" /> Komposisi Bahan
          </h3>
          <div className="flex flex-wrap gap-2">
            {selectedMenu.ingredients.map(ing => (
              <span key={ing} className="bg-stone-50 border border-stone-200 text-stone-700 text-xs px-3 py-1.5 rounded-xl font-medium">
                {ing}
              </span>
            ))}
          </div>
        </div>

        {/* Taste Metrics */}
        <div className="mt-8">
          <h3 className="text-xs font-bold uppercase tracking-widest text-stone-400 font-sans mb-4">
            Profil Karakter Rasa
          </h3>
          <div className="bg-stone-50 border border-stone-100/80 rounded-2xl p-4 space-y-3.5">
            {tasteKeys.map(key => {
              const info = getTasteProgress(selectedMenu.tasteProfile[key]);
              return (
                <div key={key} className="flex items-center gap-4">
                  <span className="w-16 text-xs text-stone-500 font-semibold">
                    {tasteLabels[key]}
                  </span>
                  <div className="flex-1 bg-stone-200/70 h-2.5 rounded-full overflow-hidden relative">
                    <div className={`h-full rounded-full ${info.bg}`} style={{ width: info.width }} />
                  </div>
                  <span className="text-[10px] uppercase font-bold text-stone-400 min-w-10 text-right font-mono">
                    {selectedMenu.tasteProfile[key]}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Serving Format Selection */}
        <div className="mt-8">
          <h3 className="text-xs font-bold uppercase tracking-widest text-stone-400 font-sans mb-3">
            Format Saji
          </h3>
          <div className="grid grid-cols-2 gap-4">
            {(selectedMenu.temperatureOptions.includes('cold') || selectedMenu.temperatureOptions.includes('warm')) && (
              <div
                onClick={() => handleSelectFormat('cup')}
                className={`p-4 border-2 rounded-2xl cursor-pointer transition-all ${
                  format === 'cup'
                    ? 'border-[#c9a96e] bg-[#c9a96e]/5 shadow-sm'
                    : 'border-stone-100 hover:border-stone-200 bg-white'
                }`}
              >
                <div className="text-xl mb-1">🥤</div>
                <div className="font-semibold text-sm text-stone-800">Gelas (Cup)</div>
                <div className="text-xs text-stone-400 mt-0.5">Rp {selectedMenu.priceCup.toLocaleString('id')}</div>
              </div>
            )}

            {selectedMenu.temperatureOptions.includes('bottle') && (
              <div
                onClick={() => handleSelectFormat('bottle')}
                className={`p-4 border-2 rounded-2xl cursor-pointer transition-all ${
                  format === 'bottle'
                    ? 'border-[#c9a96e] bg-[#c9a96e]/5 shadow-sm'
                    : 'border-stone-100 hover:border-stone-200 bg-white'
                }`}
              >
                <div className="text-xl mb-1">🏺</div>
                <div className="font-semibold text-sm text-stone-800">Botol Portabel</div>
                <div className="text-xs text-stone-400 mt-0.5">Rp {selectedMenu.priceBottle.toLocaleString('id')}</div>
              </div>
            )}
          </div>
        </div>

        {/* Customizable add-ons */}
        {selectedMenu.customOptions && selectedMenu.customOptions.length > 0 && (
          <div className="mt-8">
            <h3 className="text-xs font-bold uppercase tracking-widest text-stone-400 font-sans mb-3">
              Kustomisasi Tambahan
            </h3>
            <div className="space-y-3">
              {selectedMenu.customOptions.map(opt => {
                const labels: { [key: string]: { title: string; desc: string; icon: string } } = {
                  'less-sugar': { title: 'Less Sugar', desc: 'Rendah gula / kalori', icon: '🍃' },
                  'no-lemon': { title: 'No Lemon', desc: 'Tanpa irisan lemon', icon: '🍋' },
                  'extra-ginger': { title: 'Ekstra Jahe Bakar', desc: '+ Rp 2.000 (Menghangatkan)', icon: '🔥' }
                };
                const spec = labels[opt] || { title: opt, desc: '', icon: '🌱' };
                const isSelected = customizations.includes(opt);

                return (
                  <div
                    key={opt}
                    onClick={() => handleToggleCustom(opt)}
                    className={`flex items-center justify-between p-3.5 border-2 rounded-xl cursor-pointer transition-all ${
                      isSelected
                        ? 'border-[#c9a96e] bg-[#c9a96e]/5'
                        : 'border-stone-100 hover:border-stone-200 bg-white'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-lg">{spec.icon}</span>
                      <div>
                        <div className="text-xs sm:text-sm font-semibold text-stone-800">{spec.title}</div>
                        <div className="text-[11px] text-stone-400 mt-0.5">{spec.desc}</div>
                      </div>
                    </div>
                    <div className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${
                      isSelected ? 'bg-[#c9a96e] border-[#c9a96e]' : 'border-stone-300'
                    }`}>
                      {isSelected && (
                        <span className="text-white text-[10px] font-bold">✓</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Quantity selector */}
        <div className="mt-8">
          <h3 className="text-xs font-bold uppercase tracking-widest text-stone-400 font-sans mb-3">
            Jumlah Takaran
          </h3>
          <div className="flex items-center gap-6 p-3 bg-stone-50 rounded-2xl border border-stone-100 justify-center">
            <button
              onClick={() => handleQtyChange(-1)}
              className="w-10 h-10 rounded-full bg-white hover:bg-stone-100 border border-stone-200 text-stone-800 font-bold text-lg active:scale-90 flex items-center justify-center cursor-pointer"
            >
              <Minus size={14} />
            </button>
            <span className="text-xl font-bold font-mono text-stone-800 w-12 text-center">
              {quantity}
            </span>
            <button
              onClick={() => handleQtyChange(1)}
              className="w-10 h-10 rounded-full bg-white hover:bg-stone-100 border border-stone-200 text-stone-800 font-bold text-lg active:scale-90 flex items-center justify-center cursor-pointer"
            >
              <Plus size={14} />
            </button>
          </div>
        </div>

        {/* Interactive notes */}
        <div className="mt-8 mb-12">
          <h3 className="text-xs font-bold uppercase tracking-widest text-stone-400 font-sans mb-3 flex items-center gap-1.5">
            <FileText size={12} className="text-stone-400" /> Catatan untuk Peracik (Opsional)
          </h3>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Contoh: Es batu sedikit saja, atau kemanisan madu dikurangi..."
            className="w-full p-4 border-2 border-stone-200 hover:border-stone-300 focus:border-[#c9a96e] rounded-2xl text-xs sm:text-sm outline-none transition-all resize-none font-sans"
            rows={2}
          />
        </div>
      </div>

      {/* Floating Bottom Sticky Bar */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-2xl bg-white border-t border-stone-100 px-6 py-4 flex items-center justify-between gap-4 z-40 shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
        <div>
          <span className="text-[10px] text-stone-400 uppercase tracking-widest block font-mono">
            Subtotal Takaran
          </span>
          <span className="text-xl sm:text-2xl font-bold font-mono text-[#1a3c2f]">
            Rp {totalPrice.toLocaleString('id')}
          </span>
        </div>

        <button
          onClick={handleAddClick}
          className="bg-[#c9a96e] hover:bg-[#e8d5a3] text-primary hover:shadow-lg active:scale-[0.98] transition-all px-6 py-4 rounded-2xl text-sm font-semibold flex items-center gap-2 group cursor-pointer shadow-md shadow-[#c9a96e]/20"
        >
          <ShoppingBag size={16} />
          Tambahkan ke Pesanan
        </button>
      </div>
    </div>
  );
}
