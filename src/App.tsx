import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

// Component imports
import RoleSwitcher from './components/RoleSwitcher';
import HeroView from './components/HeroView';
import QuizView from './components/QuizView';
import RecommendationsView from './components/RecommendationsView';
import DetailView from './components/DetailView';
import MenuView from './components/MenuView';
import SummaryView from './components/SummaryView';
import CashierView from './components/CashierView';
import OwnerView from './components/OwnerView';

// Core data and declarations
import { initialMenus, questions } from './data';
import { MenuItem, CartItem, Order } from './types';

export default function App() {
  // Roles Support: customer, cashier, owner
  const [currentRole, setCurrentRole] = useState<'customer' | 'cashier' | 'owner'>('customer');
  
  // Navigation Routing inside Customer Role
  const [currentCustomerView, setCurrentCustomerView] = useState<
    'viewHero' | 'viewQuiz' | 'viewRecommendations' | 'viewDetail' | 'viewMenu' | 'viewSummary'
  >('viewHero');
  
  // Model and Cart data state
  const [menus, setMenus] = useState<MenuItem[]>(initialMenus);
  const [selectedMenuId, setSelectedMenuId] = useState<string | null>(null);
  
  // Multi-step Quiz Answers
  const [quizAnswers, setQuizAnswers] = useState<{ [key: number]: string }>({});
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState<number>(0);
  
  // Shopping Cart & Order Backlog
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [orderCounter, setOrderCounter] = useState<number>(3); // starts at 3 due to preloaded mock orders

  // Toast status
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Pre-load mock orders upon initial render, matching the original prototype HTML
  useEffect(() => {
    const mockOrder1: Order = {
      id: 'ord_2026-05-28_001',
      orderNumber: 'A-001',
      customerName: 'Anindya Sasikirana',
      customerPhone: '081234567890',
      status: 'Baru',
      items: [
        {
          id: 'cart_preload_1',
          menuId: 'menu_golden_asam',
          menuName: 'Golden Asam',
          quantity: 1,
          format: 'cup',
          temperature: 'cold',
          customizations: ['less-sugar'],
          notes: 'Es batu sedikit saja ya...',
          price: 12000,
          image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=600&q=80'
        }
      ],
      subtotal: 12000,
      createdAt: new Date().toISOString(),
      paymentMethod: 'cash'
    };

    const mockOrder2: Order = {
      id: 'ord_2026-05-28_002',
      orderNumber: 'A-002',
      customerName: 'Bagus Wicaksono',
      customerPhone: '085678901234',
      status: 'Diproses',
      items: [
        {
          id: 'cart_preload_2',
          menuId: 'menu_jahe_madu',
          menuName: 'Jahe Madu',
          quantity: 2,
          format: 'cup',
          temperature: 'warm',
          customizations: [],
          notes: '',
          price: 10000,
          image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=600&q=80'
        }
      ],
      subtotal: 20000,
      createdAt: new Date(Date.now() - 300000).toISOString(),
      paidAt: new Date(Date.now() - 240000).toISOString(),
      paymentMethod: 'qris'
    };

    setOrders([mockOrder1, mockOrder2]);
  }, []);

  // Show Toast messaging function
  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  // Switch role and automatically set up best view routers
  const handleChangeRole = (role: 'customer' | 'cashier' | 'owner') => {
    setCurrentRole(role);
    triggerToast(`Beralih ke Panel ${role === 'customer' ? 'Kios Pelanggan' : role === 'cashier' ? 'Kassa Kasir' : 'Owner Kantor'}`);
  };

  // Selector for specific menu detail item
  const handleSelectMenu = (menuId: string) => {
    setSelectedMenuId(menuId);
    setCurrentCustomerView('viewDetail');
  };

  // Add items into cart
  const handleAddToCart = (item: CartItem) => {
    setCart([...cart, item]);
    triggerToast(`${item.menuName} berhasil ditambahkan!`);
    setCurrentCustomerView('viewSummary');
  };

  // Remove items from cart
  const handleRemoveCartItem = (itemId: string) => {
    const item = cart.find(c => c.id === itemId);
    setCart(cart.filter(c => c.id !== itemId));
    if (item) {
      triggerToast(`Dihapus: ${item.menuName}`);
    }
  };

  // Handler to edit/modify item (navigates back to details)
  const handleModifyCartItem = (menuId: string) => {
    setSelectedMenuId(menuId);
    setCurrentCustomerView('viewDetail');
  };

  // Update order workflow status (triggered inside Cashier View)
  const handleUpdateOrderStatus = (
    orderId: string,
    nextStatus: 'Baru' | 'Diproses' | 'Siap' | 'Selesai' | 'Batal'
  ) => {
    setOrders(prevOrders =>
      prevOrders.map(o => {
        if (o.id === orderId) {
          const updated: Order = { ...o, status: nextStatus };
          if (nextStatus === 'Selesai') {
            updated.completedAt = new Date().toISOString();
          }
          if (nextStatus === 'Diproses') {
            updated.paidAt = new Date().toISOString();
          }
          return updated;
        }
        return o;
      })
    );

    const matchOrder = orders.find(o => o.id === orderId);
    if (matchOrder) {
      triggerToast(`Pesanan ${matchOrder.orderNumber} diubah ke [${nextStatus}]`);
    }
  };

  // Submit and finalize Order
  const handleFinishCustomCheckout = (payment: 'cash' | 'qris', name: string, phone: string) => {
    const newOrderNumber = 'A-' + String(orderCounter).padStart(3, '0');
    
    // Package whole cart items as a single compiled order
    const finishedOrder: Order = {
      id: 'ord_' + Date.now(),
      orderNumber: newOrderNumber,
      customerName: name,
      customerPhone: phone,
      status: 'Baru',
      items: [...cart],
      subtotal: cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
      createdAt: new Date().toISOString(),
      paymentMethod: payment
    };

    setOrders([...orders, finishedOrder]);
    setCart([]);
    setOrderCounter(orderCounter + 1);
    
    triggerToast(`Sukses memesan! Nomor Antrean: ${newOrderNumber}`);
    
    // Reset view
    setCurrentCustomerView('viewHero');
  };

  // Toggle availability of drink items (Owner Dashboard)
  const handleToggleMenuAvailability = (menuId: string) => {
    setMenus(prevMenus =>
      prevMenus.map(m => {
        if (m.id === menuId) {
          const nextState = !m.isAvailable;
          triggerToast(`${m.name} sekarang ${nextState ? 'Tersedia' : 'Kosong'}`);
          return { ...m, isAvailable: nextState };
        }
        return m;
      })
    );
  };

  const handleCreateMenu = (newItem: MenuItem) => {
    setMenus(prev => [...prev, newItem]);
    triggerToast(`Sukses menambah resep: ${newItem.name}`);
  };

  const handleUpdateMenu = (updatedItem: MenuItem) => {
    setMenus(prev => prev.map(m => m.id === updatedItem.id ? updatedItem : m));
    triggerToast(`Resep "${updatedItem.name}" berhasil diubah!`);
  };

  const handleDeleteMenu = (menuId: string) => {
    const target = menus.find(m => m.id === menuId);
    setMenus(prev => prev.filter(m => m.id !== menuId));
    if (target) {
      triggerToast(`Meniadakan menu: ${target.name}`);
    }
  };

  const handleSelectQuizOption = (questionId: number, value: string) => {
    setQuizAnswers({ ...quizAnswers, [questionId]: value });
    
    // Stagger layout screen advance delay
    setTimeout(() => {
      if (currentQuestionIdx < questions.length - 1) {
        setCurrentQuestionIdx(currentQuestionIdx + 1);
      } else {
        setCurrentCustomerView('viewRecommendations');
      }
    }, 350);
  };

  const handlePrevQuestion = () => {
    if (currentQuestionIdx > 0) {
      setCurrentQuestionIdx(currentQuestionIdx - 1);
    } else {
      setCurrentCustomerView('viewHero');
    }
  };

  const selectedMenu = menus.find(m => m.id === selectedMenuId);

  // Auto calculate values for badge counter inside Role switcher
  const totalOrdersCount = orders.length;
  const newOrdersCount = orders.filter(o => o.status === 'Baru').length;

  return (
    <div className="min-h-screen bg-stone-100 flex flex-col font-sans overflow-x-hidden antialiased">
      {/* Dynamic role simulator banner at the top of everything */}
      <RoleSwitcher
        currentRole={currentRole}
        onChangeRole={handleChangeRole}
        ordersCount={totalOrdersCount}
        newOrdersCount={newOrdersCount}
      />

      {/* Floating active Toast Alerts */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -50, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: -50, x: '-50%' }}
            className="fixed top-16 left-1/2 -translate-x-1/2 bg-[#1a3c2f] border border-[#c9a96e]/30 z-[999] px-6 py-3.5 rounded-2xl shadow-xl text-white flex items-center gap-2.5 font-sans text-xs sm:text-sm font-semibold whitespace-nowrap"
          >
            <span className="w-2 h-2 rounded-full bg-accent animate-ping" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Primary viewport framing wrapper */}
      <div className="flex-1 bg-stone-50 text-stone-900 border-x border-stone-200/50 w-full max-w-5xl mx-auto shadow-sm min-h-[calc(100vh-60px)]">
        <AnimatePresence mode="wait">
          {currentRole === 'customer' && (
            <motion.div
              key="customerView"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {currentCustomerView === 'viewHero' && (
                <HeroView
                  onStartQuiz={() => {
                    setQuizAnswers({});
                    setCurrentQuestionIdx(0);
                    setCurrentCustomerView('viewQuiz');
                  }}
                  onViewMenu={() => {
                    setCurrentCustomerView('viewMenu');
                  }}
                />
              )}

              {currentCustomerView === 'viewQuiz' && (
                <QuizView
                  questions={questions}
                  currentQuestionIndex={currentQuestionIdx}
                  answers={quizAnswers}
                  onSelectOption={handleSelectQuizOption}
                  onPrevQuestion={handlePrevQuestion}
                  onExit={() => setCurrentCustomerView('viewHero')}
                />
              )}

              {currentCustomerView === 'viewRecommendations' && (
                <RecommendationsView
                  answers={quizAnswers}
                  availableMenus={menus}
                  onSelectMenu={handleSelectMenu}
                  onViewAllMenu={() => setCurrentCustomerView('viewMenu')}
                  onResetQuiz={() => {
                    setQuizAnswers({});
                    setCurrentQuestionIdx(0);
                    setCurrentCustomerView('viewQuiz');
                  }}
                />
              )}

              {currentCustomerView === 'viewDetail' && selectedMenu && (
                <DetailView
                  selectedMenu={selectedMenu}
                  onBack={() => {
                    if (cart.length > 0) {
                      setCurrentCustomerView('viewSummary');
                    } else {
                      setCurrentCustomerView('viewRecommendations');
                    }
                  }}
                  onAddToCart={handleAddToCart}
                />
              )}

              {currentCustomerView === 'viewMenu' && (
                <MenuView
                  availableMenus={menus}
                  onSelectMenu={handleSelectMenu}
                  onBack={() => setCurrentCustomerView('viewHero')}
                />
              )}

              {currentCustomerView === 'viewSummary' && (
                <SummaryView
                  cart={cart}
                  orderCounter={orderCounter}
                  onRemoveItem={handleRemoveCartItem}
                  onModifyItem={handleModifyCartItem}
                  onBackToMenu={() => setCurrentCustomerView('viewMenu')}
                  onFinishOrder={handleFinishCustomCheckout}
                />
              )}
            </motion.div>
          )}

          {currentRole === 'cashier' && (
            <motion.div
              key="cashierView"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <CashierView
                orders={orders}
                onUpdateStatus={handleUpdateOrderStatus}
              />
            </motion.div>
          )}

          {currentRole === 'owner' && (
            <motion.div
              key="ownerView"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <OwnerView
                menus={menus}
                orders={orders}
                onToggleAvailability={handleToggleMenuAvailability}
                onCreateMenu={handleCreateMenu}
                onUpdateMenu={handleUpdateMenu}
                onDeleteMenu={handleDeleteMenu}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Subtle global branding signoff block */}
      <footer className="py-6 border-t border-stone-200 bg-stone-50 text-center text-[11px] text-stone-400 font-medium tracking-wider uppercase flex items-center justify-center gap-1 shrink-0 select-none">
        <span>© 2026 Jamu Gedeg Modern</span>
        <span className="text-[#c9a96e]">•</span>
        <span>Asli Indonesia, Selera Masa Depan</span>
      </footer>
    </div>
  );
}
