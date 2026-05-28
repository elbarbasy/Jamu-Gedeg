import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Clipboard, CheckCircle, Clock, XCircle, Play, Check, Printer, Phone, User, CheckSquare } from 'lucide-react';
import { Order } from '../types';

interface CashierViewProps {
  orders: Order[];
  onUpdateStatus: (orderId: string, nextStatus: 'Baru' | 'Diproses' | 'Siap' | 'Selesai' | 'Batal') => void;
}

export default function CashierView({ orders, onUpdateStatus }: CashierViewProps) {
  const [activeReceipt, setActiveReceipt] = useState<Order | null>(null);

  // Stats
  const activeOrders = orders.filter(o => o.status !== 'Batal');
  const todayOrdersCount = activeOrders.length;
  // Revenue counts all non-canceled orders
  const revenueTotal = activeOrders.reduce((sum, o) => sum + o.subtotal, 0);

  const newOrdersList = orders.filter(o => o.status === 'Baru');
  const processingOrdersList = orders.filter(o => o.status === 'Diproses');
  const readyOrdersList = orders.filter(o => o.status === 'Siap');
  const completedOrdersList = orders.filter(o => o.status === 'Selesai' || o.status === 'Batal');

  // Trigger auto print modal on payment confirmation
  const handleConfirmPaymentAndBuildReceipt = (order: Order) => {
    // 1. Update status to 'Diproses'
    onUpdateStatus(order.id, 'Diproses');
    // 2. Open thermal receipt print view automatically
    setActiveReceipt(order);
  };

  const executeTriggerPrint = () => {
    window.print();
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Baru': return 'border-l-amber-500 bg-amber-50/20';
      case 'Diproses': return 'border-l-blue-500 bg-blue-50/20';
      case 'Siap': return 'border-l-emerald-500 bg-emerald-50/20';
      case 'Selesai': return 'border-l-stone-300 bg-stone-50/10 opacity-70';
      case 'Batal': return 'border-l-rose-400 bg-rose-50/10 opacity-60';
      default: return 'border-l-stone-200';
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Baru': return <span className="bg-amber-100 text-amber-800 text-[10px] font-bold px-2 py-0.5 rounded-full font-mono">Baru</span>;
      case 'Diproses': return <span className="bg-blue-100 text-blue-800 text-[10px] font-bold px-2 py-0.5 rounded-full font-mono font-semibold">Diseduh (Paid)</span>;
      case 'Siap': return <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-full font-mono font-semibold">Siap Ambil</span>;
      case 'Selesai': return <span className="bg-stone-150 text-stone-600 text-[10px] font-bold px-2 py-0.5 rounded-full font-mono font-semibold">Selesai</span>;
      case 'Batal': return <span className="bg-red-100 text-red-800 text-[10px] font-bold px-2 py-0.5 rounded-full font-mono">Batal</span>;
      default: return null;
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 md:py-12 min-h-[calc(100vh-100px)] font-sans">
      {/* Header Dashboard Metrics */}
      <div className="bg-[#1a3c2f] text-white rounded-3xl p-6 mb-8 shadow-sm">
        <div className="flex items-center justify-between mb-4 pb-4 border-b border-white/10">
          <div>
            <h2 className="font-serif text-xl font-bold">Kassa Monitoring</h2>
            <p className="text-[10px] font-mono text-[#c9a96e]">Real-time Transaction Simulator & Printer System</p>
          </div>
          <div className="flex items-center gap-2 text-xs bg-white/10 px-3 py-1.5 rounded-full">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>Kasir Online</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white/5 border border-white/10 p-4 rounded-2xl">
            <span className="text-[10px] text-stone-300 uppercase tracking-widest block font-bold">
              Pesanan Hari Ini
            </span>
            <span className="text-3xl font-bold font-mono text-accent">
              {todayOrdersCount}
            </span>
          </div>

          <div className="bg-white/5 border border-white/10 p-4 rounded-2xl">
            <span className="text-[10px] text-stone-300 uppercase tracking-widest block font-bold">
              Omset Cashflow
            </span>
            <span className="text-3xl font-bold font-mono text-accent">
              Rp {revenueTotal.toLocaleString('id')}
            </span>
          </div>
        </div>
      </div>

      {/* Orders pipeline columns */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left Column: Active Queue */}
        <div>
          <div className="flex items-center justify-between mb-4 border-b border-stone-200 pb-2">
            <h3 className="font-bold text-stone-800 text-sm flex items-center gap-1.5">
              <Clock size={16} className="text-[#c9a96e]" /> Antrean Penyeduhan ({newOrdersList.length + processingOrdersList.length + readyOrdersList.length})
            </h3>
            <span className="text-[10px] bg-amber-100 text-amber-800 font-bold px-2 py-0.5 rounded-full animate-pulse">
              {newOrdersList.length} baru
            </span>
          </div>

          {orders.filter(o => o.status !== 'Selesai' && o.status !== 'Batal').length === 0 ? (
            <div className="text-center py-20 bg-stone-50 border border-stone-200 border-dashed rounded-3xl">
              <span className="text-3xl block mb-2">🍵</span>
              <h4 className="font-serif font-bold text-stone-700 text-sm mt-2">Koleksi Antrean Kosong</h4>
              <p className="text-xs text-stone-400">Belum ada pelanggan memesan saat ini.</p>
            </div>
          ) : (
            <div className="space-y-4">
              <AnimatePresence>
                {orders
                  .filter(o => o.status !== 'Selesai' && o.status !== 'Batal')
                  .map(order => (
                    <motion.div
                      key={order.id}
                      layout
                      initial={{ opacity: 0, x: -15 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className={`border border-stone-200 border-l-4 rounded-2xl p-4 shadow-sm hover:shadow-md transition-all ${getStatusColor(
                        order.status
                      )}`}
                    >
                      <div className="flex items-start justify-between border-b border-stone-100 pb-2.5 mb-2.5">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-serif text-lg font-bold text-primary">
                              {order.orderNumber}
                            </span>
                            <span className="text-[10px] text-[#c9a96e] bg-[#c9a96e]/10 px-2 py-0.5 rounded font-bold uppercase">
                              {order.paymentMethod === 'cash' ? 'Cash' : 'QRIS'}
                            </span>
                          </div>
                          
                          {/* Mie Gacoan Style Customer Info Callouts */}
                          <div className="mt-1.5 space-y-0.5">
                            <div className="flex items-center gap-1 text-xs font-bold text-stone-800">
                              <User size={12} className="text-stone-500" />
                              <span>{order.customerName || 'Pelanggan Jamu'}</span>
                            </div>
                            <div className="flex items-center gap-1 text-[11px] text-stone-550 font-mono text-stone-550">
                              <Phone size={10} className="text-stone-400" />
                              <span>{order.customerPhone || '08xx-xxxx'}</span>
                            </div>
                          </div>
                        </div>

                        <div className="text-right">
                          <span className="text-[10px] text-stone-400 font-mono block">
                            {new Date(order.createdAt).toLocaleTimeString('id', {
                              hour: '2-digit',
                              minute: '2-digit'
                            })}
                          </span>
                          <div className="mt-1">{getStatusBadge(order.status)}</div>
                        </div>
                      </div>

                      {/* Purchased Itemizes */}
                      <div className="space-y-1.5 py-1">
                        {order.items.map((item, index) => (
                          <div key={index} className="text-xs sm:text-sm text-stone-700 flex justify-between gap-1">
                            <span className="truncate pr-4">
                              <strong className="text-primary font-mono text-amber-900 pr-1">{item.quantity}x</strong> {item.menuName}
                            </span>
                            <span className="text-stone-400 text-xs shrink-0 font-mono">
                              {item.format === 'bottle' ? 'Botol' : 'Gelas'} • {item.temperature === 'warm' ? 'Hgt' : 'Dgn'}
                            </span>
                          </div>
                        ))}
                      </div>

                      {/* Custom options and special instructions */}
                      {order.items[0] && (
                        <div className="mt-2 text-[11px] text-stone-400 space-y-0.5 border-t border-stone-100 pt-1.5">
                          {order.items[0].customizations.length > 0 && (
                            <div>
                              <strong className="text-amber-800">Profil Rasa:</strong> {order.items[0].customizations.map(c => c.split('-').join(' ')).join(', ')}
                            </div>
                          )}
                          {order.items[0].notes && (
                            <div className="italic">
                              "Note: {order.items[0].notes}"
                            </div>
                          )}
                        </div>
                      )}

                      {/* Flow action controls */}
                      <div className="border-t border-stone-100/80 pt-3 mt-3 flex items-center justify-between">
                        <span className="font-mono text-xs font-bold text-stone-800">
                          Total: Rp {order.subtotal.toLocaleString('id')}
                        </span>

                        <div className="flex gap-2">
                          {/* Manual Print Trigger */}
                          <button
                            onClick={() => setActiveReceipt(order)}
                            className="p-1 px-2 border border-stone-200 text-stone-500 hover:text-[#1a3c2f] hover:bg-stone-50 rounded-lg text-xs flex items-center gap-1 transition-all"
                            title="Print Struk / Receipt"
                          >
                            <Printer size={13} />
                            <span>Struk</span>
                          </button>

                          {order.status === 'Baru' && (
                            <>
                              <button
                                onClick={() => onUpdateStatus(order.id, 'Batal')}
                                className="px-2.5 py-1.5 border border-stone-200 text-red-600 bg-white hover:bg-red-50 text-xs font-bold rounded-lg cursor-pointer transition-all"
                              >
                                Tolak
                              </button>
                              <button
                                onClick={() => handleConfirmPaymentAndBuildReceipt(order)}
                                className="px-3.5 py-1.5 bg-[#1a3c2f] text-[#c9a96e] hover:bg-amber-900 hover:text-white text-xs font-bold rounded-lg cursor-pointer transition-all flex items-center gap-1"
                              >
                                <Play size={10} className="fill-[#c9a96e]" /> Confirm & Auto-Print
                              </button>
                            </>
                          )}

                          {order.status === 'Diproses' && (
                            <button
                              onClick={() => onUpdateStatus(order.id, 'Siap')}
                              className="px-4 py-1.5 bg-blue-600 text-white hover:bg-blue-700 hover:shadow text-xs font-bold rounded-lg cursor-pointer transition-all flex items-center gap-1"
                            >
                              <Check size={12} strokeWidth={2.5} /> Siap Ambil
                            </button>
                          )}

                          {order.status === 'Siap' && (
                            <button
                              onClick={() => {
                                onUpdateStatus(order.id, 'Selesai');
                                setActiveReceipt(order);
                              }}
                              className="px-4 py-1.5 bg-[#c9a96e] hover:bg-amber-500 font-bold text-xs rounded-lg cursor-pointer transition-all text-white flex items-center gap-1"
                            >
                              <CheckSquare size={13} /> Close Order (Print)
                            </button>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  ))}
              </AnimatePresence>
            </div>
          )}
        </div>

        {/* Right Column: Order History */}
        <div>
          <div className="flex items-center justify-between mb-4 border-b border-stone-200 pb-2">
            <h3 className="font-bold text-stone-800 text-sm flex items-center gap-1.5">
              <CheckCircle size={16} className="text-stone-400" /> Riwayat Selesai ({completedOrdersList.length})
            </h3>
          </div>

          {completedOrdersList.length === 0 ? (
            <div className="text-center py-20 bg-stone-50 border border-stone-200 border-dashed rounded-3xl">
              <span className="text-2xl">⏳</span>
              <h4 className="font-serif font-bold text-stone-400 text-sm mt-2">Belum Ada Riwayat</h4>
              <p className="text-xs text-stone-400">Riwayat penyelesaian transaksi hari ini.</p>
            </div>
          ) : (
            <div className="space-y-3 opacity-80">
              {completedOrdersList.map(order => (
                <div
                  key={order.id}
                  className={`border border-stone-100 border-l-4 rounded-xl p-3.5 ${getStatusColor(
                    order.status
                  )}`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <div className="flex items-center gap-1">
                        <span className="font-mono font-bold text-stone-700 text-sm">{order.orderNumber}</span>
                        <span className="text-[10px] text-stone-500 font-bold">({order.customerName})</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] text-stone-400">
                        {order.completedAt ? new Date(order.completedAt).toLocaleTimeString('id', { hour: '2-digit', minute: '2-digit' }) : ''}
                      </span>
                      {getStatusBadge(order.status)}
                    </div>
                  </div>
                  
                  <div className="text-xs text-stone-500 truncate mb-2">
                    {order.items.map(item => `${item.quantity}x ${item.menuName}`).join(', ')}
                  </div>

                  <div className="pt-2 border-t border-stone-100/50 flex justify-between items-center text-xs font-bold text-stone-700">
                    <button
                      onClick={() => setActiveReceipt(order)}
                      className="text-[#c9a96e] hover:underline flex items-center gap-1 text-[11px] font-normal"
                    >
                      <Printer size={11} /> Lihat Struk Belanja
                    </button>
                    <span>Rp {order.subtotal.toLocaleString('id')}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* RETAIL THERMAL RECEIPT MODAL (AUTO PRINT SIMULATION / REAL CHROMIUM PRINT SUPPORT) */}
      <AnimatePresence>
        {activeReceipt && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white rounded-2xl shadow-2xl p-6 w-full max-w-sm border border-stone-100 relative max-h-[90vh] overflow-y-auto"
            >
              <button
                onClick={() => setActiveReceipt(null)}
                className="absolute top-4 right-4 text-stone-400 hover:text-stone-700 font-mono text-lg font-bold"
              >
                ✕
              </button>

              {/* Thermal paper envelope style */}
              <div className="bg-stone-50 border border-emerald-900/10 p-5 font-mono text-xs text-stone-800 rounded-lg shadow-inner">
                {/* Header info */}
                <div className="text-center space-y-1 mb-4">
                  <h3 className="font-serif font-black text-[#1a3c2f] text-base leading-tight uppercase font-sans tracking-wide">
                    JAMU GEDEG CO. ☕
                  </h3>
                  <p className="text-[10px] text-stone-400">Jl. RingRoad No. 45 Yogyakarta</p>
                  <p className="text-[10px] text-stone-400">Telp: +62 822-1234-9988</p>
                  <div className="border-b border-dashed border-stone-300 py-1" />
                </div>

                {/* Queue ticket detail info */}
                <div className="space-y-1 text-[11px]">
                  <div className="flex justify-between">
                    <span>No Antrean:</span>
                    <strong className="text-sm font-bold text-[#1a3c2f]">{activeReceipt.orderNumber}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Nama Pelanggan:</span>
                    <span className="font-bold">{activeReceipt.customerName || 'Customer'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Nomor HP:</span>
                    <span>{activeReceipt.customerPhone || '-'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Kasir ID:</span>
                    <span>KAS-0199</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Waktu:</span>
                    <span>{new Date(activeReceipt.createdAt).toLocaleDateString('id')} {new Date(activeReceipt.createdAt).toLocaleTimeString('id')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Status Bayar:</span>
                    <span className="text-emerald-700 font-bold font-sans">LUNAS ({activeReceipt.paymentMethod.toUpperCase()})</span>
                  </div>
                  <div className="border-b border-dashed border-stone-300 py-1" />
                </div>

                {/* Items purchase rows */}
                <div className="py-2.5 space-y-2">
                  {activeReceipt.items.map((item, id) => (
                    <div key={id} className="text-[11px]">
                      <div className="flex justify-between font-bold">
                        <span>{item.menuName}</span>
                        <span>Rp {(item.price * item.quantity).toLocaleString('id')}</span>
                      </div>
                      <div className="flex justify-between text-[10px] text-stone-450 text-stone-500 pl-2">
                        <span>{item.quantity} x Rp {item.price.toLocaleString('id')} ({item.format === 'bottle' ? 'Botol' : 'Gelas'})</span>
                      </div>
                      {item.customizations && item.customizations.length > 0 && (
                        <div className="text-[9px] text-amber-800 font-sans italic pl-2">
                          * {item.customizations.join(', ')}
                        </div>
                      )}
                    </div>
                  ))}
                  <div className="border-b border-dashed border-stone-300 py-1" />
                </div>

                {/* Calculations summary row */}
                <div className="space-y-1 text-[11px]">
                  <div className="flex justify-between">
                    <span>Subtotal:</span>
                    <span>Rp {activeReceipt.subtotal.toLocaleString('id')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Pajak (0% Pb1-Free):</span>
                    <span>Rp 0</span>
                  </div>
                  <div className="flex justify-between text-stone-900 border-t border-stone-200 pt-1 text-sm font-black">
                    <span>TOTAL CASH:</span>
                    <span>Rp {activeReceipt.subtotal.toLocaleString('id')}</span>
                  </div>
                  <div className="border-b border-dashed border-stone-300 py-1" />
                </div>

                <div className="text-center mt-4 text-[9px] text-stone-400 leading-relaxed font-sans mt-3">
                  <p className="font-bold">TERIMA KASIH ATAS KUNJUNGANNYA</p>
                  <p>Semoga sehat bugar & bertenaga selalu dengan Jamu Gedeg Nusantara!</p>
                </div>
              </div>

              {/* Action commands */}
              <div className="mt-5 space-y-2">
                <button
                  onClick={executeTriggerPrint}
                  className="w-full bg-[#1a3c2f] hover:bg-[#204a3a] text-[#c9a96e] py-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 cursor-pointer shadow-md transition-all active:scale-95"
                >
                  <Printer size={14} /> Cetak Struk Fisik (Thermal Print)
                </button>
                <button
                  onClick={() => setActiveReceipt(null)}
                  className="w-full bg-stone-100 hover:bg-stone-200 text-stone-600 py-2.5 rounded-xl text-xs font-semibold cursor-pointer text-center block transition-all"
                >
                  Tutup Simulator Struk
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
