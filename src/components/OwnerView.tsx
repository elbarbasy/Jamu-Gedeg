import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TrendingUp, Award, BarChart2, CheckCircle, Package, RefreshCw, Eye, EyeOff, Plus, Edit2, Trash2, X, Image as ImageIcon } from 'lucide-react';
import { MenuItem, Order } from '../types';

interface OwnerViewProps {
  menus: MenuItem[];
  orders: Order[];
  onToggleAvailability: (menuId: string) => void;
  onCreateMenu: (newItem: MenuItem) => void;
  onUpdateMenu: (updatedItem: MenuItem) => void;
  onDeleteMenu: (menuId: string) => void;
}

export default function OwnerView({
  menus,
  orders,
  onToggleAvailability,
  onCreateMenu,
  onUpdateMenu,
  onDeleteMenu
}: OwnerViewProps) {
  const activeOrders = orders.filter(o => o.status !== 'Batal');
  const totalRevenue = activeOrders.reduce((sum, o) => sum + o.subtotal, 0);

  // States for CRUD modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingMenu, setEditingMenu] = useState<MenuItem | null>(null);

  // Form states
  const [formData, setFormData] = useState({
    name: '',
    category: 'Segar' as 'Segar' | 'Hangat' | 'Tradisional' | 'Creamy',
    description: '',
    ingredientsStr: '',
    priceCup: 10000,
    priceBottle: 18000,
    image: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=600&q=80',
    color: '#f39c12'
  });

  // Aesthetic Jamu Presets to select
  const imagePresets = [
    { label: 'Lemon & Turmeric', url: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=600&q=80' },
    { label: 'Warm Ginger Infusion', url: 'https://images.unsplash.com/photo-1594911774802-8822a707cff3?w=600&q=80' },
    { label: 'Fresh Lime & Mint', url: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=600&q=80' },
    { label: 'Traditional Herbs', url: 'https://images.unsplash.com/photo-1541658016709-82535e94bc69?w=600&q=80' }
  ];

  // Compute product sales analytics dynamically
  const menuSales: { [key: string]: number } = {};
  orders.forEach(order => {
    if (order.status === 'Batal') return;
    order.items.forEach(itm => {
      menuSales[itm.menuName] = (menuSales[itm.menuName] || 0) + itm.quantity;
    });
  });

  // Top beverage
  const topBeverageEntry = Object.entries(menuSales).sort((a, b) => b[1] - a[1])[0];
  const topBeverageName = topBeverageEntry ? topBeverageEntry[0] : '-';
  const topBeverageCount = topBeverageEntry ? topBeverageEntry[1] : 0;

  // Render SVG-based or elegant CSS-based bar graphics matching the prototype
  const maxSalesCount = Math.max(...Object.values(menuSales), 1);
  const colorPalette = ['bg-[#1a3c2f]', 'bg-[#c9a96e]', 'bg-amber-600', 'bg-emerald-600', 'bg-orange-500', 'bg-indigo-600'];

  const openCreateModal = () => {
    setEditingMenu(null);
    setFormData({
      name: '',
      category: 'Segar',
      description: '',
      ingredientsStr: 'Kunyit, Madu, Asam Jawa',
      priceCup: 12000,
      priceBottle: 22000,
      image: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=600&q=80',
      color: '#f39c12'
    });
    setIsModalOpen(true);
  };

  const openEditModal = (item: MenuItem) => {
    setEditingMenu(item);
    setFormData({
      name: item.name,
      category: item.category as any,
      description: item.description,
      ingredientsStr: item.ingredients.join(', '),
      priceCup: item.priceCup,
      priceBottle: item.priceBottle || (item.priceCup * 1.8),
      image: item.image,
      color: item.color
    });
    setIsModalOpen(true);
  };

  const handleDelete = (id: string, name: string) => {
    if (window.confirm(`Yakin ingin mengeluarkan resep herbal "${name}" dari list menu?`)) {
      onDeleteMenu(id);
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) return;

    const ingredients = formData.ingredientsStr
      .split(',')
      .map(i => i.trim())
      .filter(i => i.length > 0);

    const menuId = editingMenu ? editingMenu.id : 'menu_' + Date.now();

    const finalizedItem: MenuItem = {
      id: menuId,
      name: formData.name,
      category: formData.category,
      description: formData.description,
      ingredients,
      tasteProfile: editingMenu ? editingMenu.tasteProfile : { bitterness: 'low', sourness: 'medium', sweetness: 'medium' },
      temperatureOptions: formData.category === 'Hangat' ? ['warm'] : ['cold', 'bottle'],
      priceCup: Number(formData.priceCup),
      priceBottle: Number(formData.priceBottle),
      isAvailable: editingMenu ? editingMenu.isAvailable : true,
      tags: editingMenu ? editingMenu.tags : ['baru'],
      avoidIf: editingMenu ? editingMenu.avoidIf : [],
      customOptions: editingMenu ? editingMenu.customOptions : ['less-sugar'],
      image: formData.image,
      color: formData.color
    };

    if (editingMenu) {
      onUpdateMenu(finalizedItem);
    } else {
      onCreateMenu(finalizedItem);
    }

    setIsModalOpen(false);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 md:py-12 min-h-[calc(100vh-100px)] font-sans">
      {/* Greetings block */}
      <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <span className="text-stone-400 text-xs tracking-wider uppercase font-semibold">Dashboard Eksekutif</span>
          <h2 className="font-serif text-3xl font-bold text-stone-900 mt-0.5">
            Owner Jamu Gedeg Modern
          </h2>
          <p className="text-stone-500 text-xs sm:text-sm mt-1">
            Kilas balik performa, monitoring profitabilitas, dan manajemen ketersediaan racikan modern.
          </p>
        </div>

        {/* Global CRUD Action triggers */}
        <button
          onClick={openCreateModal}
          className="bg-[#1a3c2f] hover:bg-[#204a3a] text-[#c9a96e] px-5 py-3 rounded-2xl font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer shadow transition-all active:scale-95 shrink-0"
        >
          <Plus size={16} /> Tambah Menu Jamu Baru
        </button>
      </div>

      {/* Grid statistics highlights */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white border border-stone-200/80 p-5 rounded-3xl shadow-sm">
          <span className="text-[10px] text-stone-400 font-bold uppercase tracking-wider block">Pesanan</span>
          <span className="text-2xl sm:text-3xl font-bold font-mono text-stone-900 block mt-1">
            {activeOrders.length}
          </span>
          <span className="text-[10px] text-stone-400">Total hari ini</span>
        </div>

        <div className="bg-white border border-stone-200/80 p-5 rounded-3xl shadow-sm">
          <span className="text-[10px] text-stone-400 font-bold uppercase tracking-wider block">Omset Toko</span>
          <span className="text-xl sm:text-2xl font-bold font-mono text-[#1a3c2f] block mt-1 truncate">
            Rp {totalRevenue.toLocaleString('id')}
          </span>
          <span className="text-[10px] text-emerald-600">↑ 100% Organik</span>
        </div>

        <div className="bg-white border border-stone-200/80 p-5 rounded-3xl shadow-sm">
          <span className="text-[10px] text-stone-400 font-bold uppercase tracking-wider block">Rata-rata Seduh</span>
          <span className="text-2xl sm:text-3xl font-bold font-mono text-stone-900 block mt-1">
            5.5m
          </span>
          <span className="text-[10px] text-yellow-600">Sangat Efisien</span>
        </div>

        <div className="bg-white border border-stone-200/80 p-5 rounded-3xl shadow-sm">
          <span className="text-[10px] text-stone-400 font-bold uppercase tracking-wider block">Terlaris</span>
          <span className="text-sm font-bold text-stone-800 block mt-2 truncate">
            {topBeverageName}
          </span>
          <span className="text-[10px] text-stone-400 block mt-0.5">
            {topBeverageCount ? `${topBeverageCount} cup terjual` : 'Belum ada data'}
          </span>
        </div>
      </div>

      {/* Bar charts blocks */}
      <div className="bg-white border border-stone-200 rounded-3xl p-6 mb-8 shadow-sm">
        <h3 className="font-bold text-stone-800 text-sm flex items-center gap-1.5 mb-6 border-b border-stone-100 pb-3">
          <BarChart2 size={16} className="text-[#c9a96e]" /> Volume Penjualan per Jamu
        </h3>

        {Object.keys(menuSales).length === 0 ? (
          <div className="text-center py-10">
            <span className="text-3xl">🎚️</span>
            <p className="text-stone-400 text-xs mt-2">Belum ada statistik terjual hari ini.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {Object.entries(menuSales).map(([name, count], index) => {
              const widthPct = (count / maxSalesCount) * 100;
              const barBg = colorPalette[index % colorPalette.length];
              return (
                <div key={name} className="flex items-center gap-4 text-xs font-semibold">
                  <span className="w-24 text-stone-700 font-medium truncate sm:w-32">
                    {name}
                  </span>
                  <div className="flex-1 bg-stone-100 h-8 rounded-xl overflow-hidden relative">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.max(widthPct, 12)}%` }}
                      transition={{ duration: 0.8, ease: 'easeOut' }}
                      className={`h-full ${barBg} rounded-xl flex items-center justify-end pr-3.5`}
                    >
                      <span className="text-[10px] font-mono font-bold text-white">
                        {count} Cup
                      </span>
                    </motion.div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Product availability toggling + CRUD lists */}
      <div className="bg-white border border-stone-200 rounded-3xl p-6 shadow-sm">
        <div className="flex items-center justify-between border-b border-stone-100 pb-3 mb-6">
          <h3 className="font-bold text-stone-800 text-sm flex items-center gap-1.5">
            <Package size={16} className="text-[#c9a96e]" /> Kelola Ketersediaan & CRUD Menu
          </h3>
          <span className="text-[10px] bg-stone-100 border border-stone-200 font-bold px-2 py-0.5 rounded text-stone-500 font-sans">
            {menus.length} Jamu Terdaftar
          </span>
        </div>

        <div className="divide-y divide-stone-100">
          {menus.map(beverage => (
            <div key={beverage.id} className="flex items-center justify-between py-4 first:pt-0 last:pb-0 gap-4">
              <div className="flex items-center gap-3.5 min-w-0">
                <img
                  src={beverage.image}
                  alt={beverage.name}
                  className="w-12 h-12 rounded-xl object-cover shrink-0 border border-stone-100"
                />
                <div className="min-w-0">
                  <h4 className="font-serif font-bold text-stone-800 text-sm truncate">{beverage.name}</h4>
                  <p className="text-stone-400 text-xs mt-0.5 font-mono truncate">
                    Cup: Rp {beverage.priceCup.toLocaleString('id')} | Botol: Rp {(beverage.priceBottle || 0).toLocaleString('id')} | {beverage.category}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                {/* Edit Button */}
                <button
                  onClick={() => openEditModal(beverage)}
                  className="p-1 px-2.5 bg-stone-100 hover:bg-stone-200 text-stone-600 rounded-lg text-xs font-semibold flex items-center gap-1 transition-all cursor-pointer"
                  title="Ubah Resep"
                >
                  <Edit2 size={12} />
                  <span className="hidden sm:inline">Ubah</span>
                </button>

                {/* Delete Button */}
                <button
                  onClick={() => handleDelete(beverage.id, beverage.name)}
                  className="p-1 px-2.5 bg-red-50 hover:bg-red-100 text-red-650 text-red-600 rounded-lg text-xs font-semibold flex items-center gap-1 transition-all cursor-pointer"
                  title="Hapus Menu"
                >
                  <Trash2 size={12} />
                  <span className="hidden sm:inline">Hapus</span>
                </button>

                <div className="h-6 w-px bg-stone-200 mx-1 hidden sm:block" />

                {/* Toggle Availability */}
                <span className={`text-[10px] font-bold uppercase tracking-wider hidden md:inline ${
                  beverage.isAvailable ? 'text-emerald-600' : 'text-red-500'
                }`}>
                  {beverage.isAvailable ? 'Kios Aktif' : 'Kosong'}
                </span>

                <button
                  onClick={() => onToggleAvailability(beverage.id)}
                  className={`w-11 h-5 rounded-full p-0.5 transition-all ${
                    beverage.isAvailable ? 'bg-emerald-500' : 'bg-stone-200'
                  } relative flex items-center cursor-pointer`}
                  title={beverage.isAvailable ? "Set Habis" : "Set Tersedia"}
                >
                  <motion.div
                    layout
                    className="w-4 h-4 bg-white rounded-full shadow animate-none"
                    animate={{ x: beverage.isAvailable ? 23 : 0 }}
                    transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                  />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CRUD POPUP CONTROL SHEET (CREATE AND UPDATE DIALOG) */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="bg-white rounded-2xl shadow-2xl p-6 w-full max-w-xl border border-stone-100 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between border-b border-stone-100 pb-3 mb-4">
                <h3 className="font-serif text-lg font-bold text-stone-900">
                  {editingMenu ? `Ubah Racikan: ${editingMenu.name}` : 'Racik Menu Jamu Baru'}
                </h3>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="p-1 text-stone-400 hover:text-stone-700 rounded-full cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>

              <form onSubmit={handleSave} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-stone-700 mb-1">
                      Nama Menu Jamu <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Contoh: Golden Asam, Jahe Sereh"
                      className="w-full px-3 py-2 border border-stone-200 rounded-xl text-xs sm:text-sm outline-none focus:border-[#c9a96e]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-stone-700 mb-1">
                      Kategori Sajian <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value as any })}
                      className="w-full px-3 py-2 border border-stone-200 rounded-xl text-xs sm:text-sm bg-white outline-none focus:border-[#c9a96e]"
                    >
                      <option value="Segar">Segar (Cold Herbs)</option>
                      <option value="Hangat">Hangat (Warm Elixir)</option>
                      <option value="Tradisional">Tradisional (Classic Taste)</option>
                      <option value="Creamy">Creamy (Herbal milk fusion)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    Deskripsi Ringkas Bahan & Khasiat <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    required
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Tulis khasiat utama atau karakter rasanya secara elegan..."
                    rows={2}
                    className="w-full px-3 py-2 border border-stone-200 rounded-xl text-xs sm:text-sm outline-none focus:border-[#c9a96e]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">
                    Komposisi Bahan (dipisahkan koma) <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.ingredientsStr}
                    onChange={(e) => setFormData({ ...formData, ingredientsStr: e.target.value })}
                    placeholder="Kunyit, Jahe Merah, Gula Aren murni, Serai"
                    className="w-full px-3 py-2 border border-stone-200 rounded-xl text-xs sm:text-sm outline-none focus:border-[#c9a96e]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-stone-700 mb-1">
                      Harga Cup Gelas (Rp) <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="number"
                      required
                      min={100}
                      value={formData.priceCup}
                      onChange={(e) => setFormData({ ...formData, priceCup: Number(e.target.value) })}
                      className="w-full px-3 py-2 border border-stone-200 rounded-xl text-xs sm:text-sm outline-none focus:border-[#c9a96e] font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-stone-700 mb-1">
                      Harga Botol Portabel (Rp)
                    </label>
                    <input
                      type="number"
                      min={100}
                      value={formData.priceBottle}
                      onChange={(e) => setFormData({ ...formData, priceBottle: Number(e.target.value) })}
                      className="w-full px-3 py-2 border border-stone-200 rounded-xl text-xs sm:text-sm outline-none focus:border-[#c9a96e] font-mono"
                    />
                  </div>
                </div>

                {/* Unsplash Image presets & preview */}
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1.5 flex items-center gap-1">
                    <ImageIcon size={14} className="text-stone-400" />
                    Ilustrasi Gambar Realistis Unsplash <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="url"
                    required
                    value={formData.image}
                    onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                    placeholder="Tempel tautan url foto atau klik template di bawah"
                    className="w-full px-3 py-2 border border-stone-200 rounded-xl text-xs outline-none focus:border-[#c9a96e] font-mono mb-2"
                  />

                  {/* Preset Buttons row */}
                  <div className="flex flex-wrap gap-2 mb-2">
                    {imagePresets.map((p, idx) => (
                      <button
                        type="button"
                        key={idx}
                        onClick={() => setFormData({ ...formData, image: p.url })}
                        className={`text-[10px] px-2.5 py-1 rounded bg-stone-100 hover:bg-stone-200 text-stone-700 border transition-all cursor-pointer ${
                          formData.image === p.url ? 'border-primary bg-amber-50 font-semibold' : 'border-stone-200'
                        }`}
                      >
                        {p.label}
                      </button>
                    ))}
                  </div>

                  {/* Image preview box */}
                  <div className="flex items-center gap-3 bg-stone-50 p-2 border border-stone-200/60 rounded-xl">
                    <img
                      src={formData.image || 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=200&q=80'}
                      alt="Pratinjau"
                      onError={(e) => {
                        (e.target as any).src = "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=500&q=80";
                      }}
                      className="w-14 h-14 rounded-lg object-cover border border-stone-200 shrink-0"
                    />
                    <div className="min-w-0">
                      <span className="text-[10px] font-bold text-stone-400 block font-mono">LIVE PREVIEW</span>
                      <span className="text-xs text-stone-600 truncate block">Ilustrasi realistik jamu gedeg di menu</span>
                    </div>
                  </div>
                </div>

                {/* Submissions form buttons */}
                <div className="pt-4 border-t border-stone-100 flex items-center justify-end gap-2.5">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="px-4 py-2 bg-stone-100 hover:bg-stone-200 rounded-xl text-stone-700 text-xs font-semibold cursor-pointer"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-[#1a3c2f] hover:bg-emerald-950 text-[#c9a96e] rounded-xl text-xs font-bold cursor-pointer"
                  >
                    Simpan Perubahan
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
