import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Info, Trash2, ArrowLeft, Wallet, Coins, RefreshCw } from 'lucide-react';
import { CartItem } from '../types';

interface SummaryViewProps {
  cart: CartItem[];
  orderCounter: number;
  onRemoveItem: (itemId: string) => void;
  onModifyItem: (menuId: string) => void;
  onBackToMenu: () => void;
  onFinishOrder: (paymentMethod: 'cash' | 'qris', name: string, phone: string) => void;
}

export default function SummaryView({
  cart,
  orderCounter,
  onRemoveItem,
  onModifyItem,
  onBackToMenu,
  onFinishOrder
}: SummaryViewProps) {
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'qris'>('cash');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});

  const subtotalSum = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const orderNumber = 'A-' + String(orderCounter).padStart(3, '0');

  const handleFinish = () => {
    if (cart.length === 0) return;
    
    // Validate inputs
    const tempErrors: { name?: string; phone?: string } = {};
    if (!customerName.trim()) {
      tempErrors.name = 'Nama pemesan wajib diisi (untuk dipanggil di kasir)';
    }
    if (!customerPhone.trim()) {
      tempErrors.phone = 'No. Handphone wajib diisi';
    } else if (customerPhone.trim().length < 9) {
      tempErrors.phone = 'No. HP tidak valid';
    }

    if (Object.keys(tempErrors).length > 0) {
      setErrors(tempErrors);
      return;
    }

    setErrors({});
    onFinishOrder(paymentMethod, customerName.trim(), customerPhone.trim());
  };

  const getCustomLabel = (c: string) => {
    switch (c) {
      case 'less-sugar': return 'Kurang Gula';
      case 'no-lemon': return 'Tanpa Lemon';
      case 'extra-ginger': return 'Ekstra Jahe Bakar';
      default: return c;
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8 md:py-12 min-h-[calc(100vh-100px)] flex flex-col justify-between">
      <div>
        {/* Success Header Status */}
        <div className="text-center mb-8">
          <div className="w-14 h-14 rounded-full bg-emerald-500 text-white flex items-center justify-center mx-auto mb-4 scale-100 animate-pulse shadow-md">
            <Check size={28} />
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1a3c2f]">
            Pesanan Tersimpan
          </h2>
          <div className="inline-block bg-[#c9a96e]/20 border border-[#c9a96e]/30 px-5 py-2.5 rounded-full font-mono text-xl font-bold text-[#c9a96e] mt-4 tracking-wider">
            {orderNumber}
          </div>
          <p className="text-stone-500 text-xs sm:text-sm mt-3">
            Tunjukkan nomor pesanan di atas ke kasir untuk proses penyeduhan.
          </p>
        </div>

        {/* Cart Itemize Cards */}
        <div className="bg-white rounded-3xl p-5 md:p-6 border border-stone-100 shadow-sm mb-6">
          <div className="flex items-center justify-between border-b border-stone-100 pb-3 mb-4">
            <h3 className="font-semibold text-stone-800 text-sm">Rincian Racikan</h3>
            <span className="text-xs text-stone-400 font-mono font-semibold">
              {cart.length} Resep
            </span>
          </div>

          {cart.length === 0 ? (
            <div className="text-center py-10">
              <span className="text-4xl">🍯</span>
              <p className="text-stone-400 text-sm mt-2">Daftar pesanan Anda kosong.</p>
              <button
                onClick={onBackToMenu}
                className="text-xs text-[#c9a96e] font-semibold underline mt-1"
              >
                Pilih racikan baru
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {cart.map(item => (
                <div key={item.id} className="flex gap-4 pb-4 border-b border-stone-100/70 last:border-0 last:pb-0">
                  <img
                    src={item.image}
                    alt={item.menuName}
                    className="w-16 h-16 rounded-xl object-cover shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="font-bold text-stone-800 text-sm truncate">
                        {item.menuName}
                      </h4>
                      <button
                        onClick={() => onRemoveItem(item.id)}
                        className="text-stone-300 hover:text-red-500 transition-colors p-0.5 cursor-pointer"
                        title="Hapus"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>

                    <p className="text-xs text-[#c9a96e] font-medium mt-0.5">
                      {item.quantity}x • {item.format === 'bottle' ? 'Botol' : 'Gelas'} ({item.temperature === 'warm' ? 'Hangat' : 'Dingin'})
                    </p>

                    {item.customizations.length > 0 && (
                      <div className="flex flex-wrap gap-1 mt-1.5">
                        {item.customizations.map(c => (
                          <span key={c} className="bg-amber-50 text-amber-700 border border-amber-100 text-[9px] font-semibold px-2 py-0.5 rounded">
                            {getTasteProgressName(c)}
                          </span>
                        ))}
                      </div>
                    )}

                    {item.notes && (
                      <p className="text-[11px] text-stone-400 italic mt-1.5 block max-w-xs truncate">
                        "Catatan: {item.notes}"
                      </p>
                    )}
                  </div>
                  
                  <div className="text-right">
                    <span className="font-mono font-bold text-stone-800 text-xs sm:text-sm">
                      Rp {(item.price * item.quantity).toLocaleString('id')}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Subtotal summing row */}
          <div className="border-t border-stone-100/80 pt-4 mt-4 flex items-center justify-between">
            <span className="text-stone-500 text-xs font-semibold">Total Pembayaran</span>
            <span className="text-lg font-bold font-mono text-[#1a3c2f]">
              Rp {subtotalSum.toLocaleString('id')}
            </span>
          </div>
        </div>

        {/* Customer Identity Form (Mie Gacoan Style name-calling preparation) */}
        <div className="bg-white rounded-3xl p-5 md:p-6 border border-stone-100 shadow-sm mb-6 font-sans">
          <h3 className="text-xs font-bold uppercase tracking-widest text-[#1a3c2f] mb-4 flex items-center gap-1.5">
            <span className="w-1.5 h-3 bg-[#c9a96e] rounded-sm block" />
            Identitas Pengambil Pesanan (Antrean)
          </h3>
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-stone-600 mb-1.5">
                Nama Pelanggan <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={customerName}
                onChange={(e) => {
                  setCustomerName(e.target.value);
                  if (errors.name) setErrors(prev => ({ ...prev, name: undefined }));
                }}
                placeholder="Masukkan nama untuk dipanggil (misal: Budi, Ani)"
                className={`w-full px-4 py-3 rounded-xl border text-sm outline-none transition-all ${
                  errors.name
                    ? 'border-red-400 bg-red-50/10 focus:border-red-500'
                    : 'border-stone-200 focus:border-[#c9a96e] hover:border-stone-300'
                }`}
              />
              {errors.name && (
                <p className="text-[11px] text-red-500 font-medium mt-1">{errors.name}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-600 mb-1.5">
                Nomor WhatsApp / HP Aktif <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                value={customerPhone}
                onChange={(e) => {
                  setCustomerPhone(e.target.value.replace(/[^0-9]/g, ''));
                  if (errors.phone) setErrors(prev => ({ ...prev, phone: undefined }));
                }}
                placeholder="Contoh: 08123456789"
                className={`w-full px-4 py-3 rounded-xl border text-sm outline-none transition-all font-mono ${
                  errors.phone
                    ? 'border-red-400 bg-red-50/10 focus:border-red-500'
                    : 'border-stone-200 focus:border-[#c9a96e] hover:border-stone-300'
                }`}
              />
              {errors.phone && (
                <p className="text-[11px] text-red-500 font-medium mt-1">{errors.phone}</p>
              )}
              <p className="text-[10px] text-stone-400 font-light mt-1">
                Digunakan untuk notifikasi whatsapp jika ramuan selesai diseduh.
              </p>
            </div>
          </div>
        </div>

        {/* Payment selector */}
        <div className="mb-6">
          <h3 className="text-xs font-bold uppercase tracking-widest text-stone-450 font-sans mb-3 text-stone-400">
            Cara Pembayaran Kasir
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <div
              onClick={() => setPaymentMethod('cash')}
              className={`p-4 border-2 rounded-2xl cursor-pointer flex items-center gap-3 transition-all ${
                paymentMethod === 'cash'
                  ? 'border-[#c9a96e] bg-[#c9a96e]/5'
                  : 'border-stone-100 bg-white hover:border-stone-200'
              }`}
            >
              <div className="w-10 h-10 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center">
                <Coins size={18} />
              </div>
              <div className="text-left">
                <div className="text-xs sm:text-sm font-bold text-stone-800">Tunai</div>
                <div className="text-[10px] text-stone-400">Bayar di Kasir</div>
              </div>
            </div>

            <div
              onClick={() => setPaymentMethod('qris')}
              className={`p-4 border-2 rounded-2xl cursor-pointer flex items-center gap-3 transition-all ${
                paymentMethod === 'qris'
                  ? 'border-[#c9a96e] bg-[#c9a96e]/5'
                  : 'border-stone-100 bg-white hover:border-stone-200'
              }`}
            >
              <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                <Wallet size={18} />
              </div>
              <div className="text-left">
                <div className="text-xs sm:text-sm font-bold text-stone-800">QRIS Pay</div>
                <div className="text-[10px] text-stone-400">Scan QR Code</div>
              </div>
            </div>
          </div>
        </div>

        {/* Steps info boxes */}
        <div className="bg-stone-50 border border-stone-200 rounded-2xl p-4 flex gap-3">
          <Info size={16} className="text-[#c9a96e] shrink-0 mt-0.5" />
          <div>
            <h4 className="font-bold text-stone-800 text-xs">Petunjuk Selanjutnya</h4>
            <p className="text-stone-500 text-[11px] sm:text-xs mt-1 leading-relaxed">
              Tulis atau ingat nomor antrean <span className="text-[#c9a96e] font-bold">{orderNumber}</span>. Beritahu nomor ini kepada petugas jika Anda hendak membayar melalui {paymentMethod === 'cash' ? 'Tunai' : 'QRIS digital'}. Seduhan pesanan akan segera diracik secara higienis dalam 5-7 menit.
            </p>
          </div>
        </div>
      </div>

      {/* Primary Complete Buttons */}
      <div className="mt-10 flex flex-col sm:flex-row gap-3">
        <button
          onClick={onBackToMenu}
          className="flex-1 bg-stone-100 hover:bg-stone-200 border border-stone-200 text-stone-700 py-4 rounded-2xl font-semibold text-xs sm:text-sm cursor-pointer transition-all active:scale-95 text-center flex items-center justify-center gap-2"
        >
          <ArrowLeft size={14} /> Tambah Racikan Lain
        </button>

        <button
          disabled={cart.length === 0}
          onClick={handleFinish}
          className="flex-2 bg-[#1a3c2f] hover:bg-[#2d5a48] disabled:bg-stone-300 text-white py-4 rounded-2xl font-bold text-xs sm:text-sm shadow-md transition-all active:scale-95 cursor-pointer flex items-center justify-center gap-2"
        >
          Konfirmasi Ke Kasir
        </button>
      </div>
    </div>
  );
}

// Helper translator
function getTasteProgressName(c: string) {
  switch (c) {
    case 'less-sugar': return 'Less Sugar';
    case 'no-lemon': return 'No Lemon';
    case 'extra-ginger': return 'Extra Jahe';
    default: return c;
  }
}
