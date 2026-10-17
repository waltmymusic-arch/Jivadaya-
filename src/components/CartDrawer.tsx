import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CartItem } from '../types';
import { X, ShoppingBag, Trash2, Plus, Minus, Gift, CheckCircle2, ShieldCheck, Check, BookmarkCheck, CheckSquare, Square } from 'lucide-react';
import { formatCurrency } from '../utils/formatters';
import { playPageTurnSound, playSingingBowlSound, playCartChimeSound } from '../utils/sound';
import { cartAnimationManager } from '../utils/cartAnimationManager';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (bookId: string, delta: number) => void;
  onRemoveItem: (bookId: string) => void;
  onToggleSelectItem?: (bookId: string) => void;
  onToggleSelectAll?: (select: boolean) => void;
  currency: string;
  onChangeCurrency: (curr: string) => void;
  onClearCart: () => void;
  onNavigateToCheckout?: () => void;
  highlightedBookId?: string | null;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onToggleSelectItem,
  onToggleSelectAll,
  currency,
  onChangeCurrency,
  onClearCart,
  onNavigateToCheckout,
  highlightedBookId,
}) => {
  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'shipping' | 'confirmed'>('cart');
  const [customerName, setCustomerName] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [isCircleGlowing, setIsCircleGlowing] = useState(false);
  const scrollContainerRef = React.useRef<HTMLDivElement | null>(null);

  // Subscribe to cart impact so the circle pulses with color and chimes when book enters
  useEffect(() => {
    const unsub = cartAnimationManager.onImpact(() => {
      setIsCircleGlowing(true);
      playCartChimeSound();
      setTimeout(() => {
        setIsCircleGlowing(false);
      }, 1200);
    });
    return () => unsub();
  }, []);

  // Automatically scroll down to the highlighted newly-added book so it is always visible
  useEffect(() => {
    if (highlightedBookId) {
      // Allow slight delay for drawer to open and DOM to render before smooth scrolling
      const timer = setTimeout(() => {
        const itemEl = document.getElementById(`cart-item-${highlightedBookId}`);
        if (itemEl) {
          itemEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        } else if (scrollContainerRef.current) {
          scrollContainerRef.current.scrollTo({
            top: scrollContainerRef.current.scrollHeight,
            behavior: 'smooth'
          });
        }
      }, 150);
      return () => clearTimeout(timer);
    }
  }, [highlightedBookId]);

  // Selected items calculation (default to true if undefined)
  const selectedItems = cartItems.filter((item) => item.selected !== false);
  const unselectedItems = cartItems.filter((item) => item.selected === false);
  const totalItemCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const selectedItemCount = selectedItems.reduce((acc, item) => acc + item.quantity, 0);
  const selectedSubtotal = selectedItems.reduce((acc, item) => acc + item.book.price * item.quantity, 0);
  const allSelected = cartItems.length > 0 && selectedItems.length === cartItems.length;

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    playSingingBowlSound();
    setCheckoutStep('confirmed');
  };

  const handleFinish = () => {
    onClearCart();
    setCheckoutStep('cart');
    onClose();
  };

  const handleGoToCheckoutPage = () => {
    playPageTurnSound();
    onClose();
    if (onNavigateToCheckout) {
      onNavigateToCheckout();
    } else {
      setCheckoutStep('shipping');
    }
  };

  const handleSelectAllToggle = () => {
    playPageTurnSound();
    if (onToggleSelectAll) {
      onToggleSelectAll(!allSelected);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[3000] bg-stone-950/80 backdrop-blur-md flex justify-end">
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="w-full max-w-md bg-[#fdfbf7] text-stone-900 h-full shadow-2xl flex flex-col justify-between border-l border-amber-300"
        >
          {/* Drawer Header */}
          <div className="p-5 sm:p-6 bg-stone-900 text-amber-100 flex items-center justify-between border-b border-amber-900/30">
            <div className="flex items-center space-x-2.5">
              <div
                id="cart-drawer-header-circle"
                className={`w-9 h-9 rounded-full flex items-center justify-center relative transition-all duration-500 ${
                  isCircleGlowing
                    ? 'bg-gradient-to-tr from-[#E17726] via-amber-400 to-yellow-300 border-2 border-yellow-200 text-stone-950 scale-125 shadow-[0_0_24px_rgba(245,158,11,0.9)] ring-4 ring-amber-400/50'
                    : 'bg-amber-500/20 border border-amber-400/40 text-amber-400 scale-100'
                }`}
              >
                <ShoppingBag className={`w-4 h-4 transition-transform duration-300 ${isCircleGlowing ? 'scale-110 stroke-[2.5]' : ''}`} />
                {isCircleGlowing && (
                  <span className="absolute -inset-1 rounded-full animate-ping bg-amber-400/40 pointer-events-none" />
                )}
              </div>
              <div>
                <span className="font-cinzel text-xs tracking-widest uppercase font-bold text-amber-200 block">
                  Sacred Book Cart
                </span>
                <span className="text-[11px] text-stone-400 font-sans">
                  {selectedItems.length} of {cartItems.length} items checked for order
                </span>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-full text-stone-400 hover:text-amber-300 hover:bg-stone-800 transition-colors cursor-pointer"
              title="Close cart"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Drawer Body */}
          <div ref={scrollContainerRef} className="p-5 sm:p-6 flex-1 overflow-y-auto space-y-4 scroll-smooth">
            {/* Currency Indicator */}
            <div className="flex items-center justify-between pb-2 border-b border-stone-200 text-xs">
              <span className="text-stone-600 font-medium">Pricing Currency:</span>
              <span className="px-2.5 py-0.5 rounded-full bg-amber-100/80 border border-amber-300/80 text-xs font-bold text-amber-900">
                INR (₹) Indian Rupees
              </span>
            </div>

            {checkoutStep === 'cart' && (
              <>
                {cartItems.length === 0 ? (
                  <div className="text-center py-16 space-y-3 text-stone-500">
                    <ShoppingBag className="w-12 h-12 text-amber-300 mx-auto opacity-50" />
                    <p className="font-serif italic text-base">Your sacred cart is empty.</p>
                    <p className="text-xs">Explore our bookstore to add literature.</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {/* Top Select All / Deselect All Controls */}
                    <div className="flex items-center justify-between bg-amber-50/70 border border-amber-200/80 rounded-xl px-3.5 py-2 text-xs text-stone-700">
                      <button
                        type="button"
                        onClick={handleSelectAllToggle}
                        className="flex items-center space-x-2 font-bold text-stone-900 hover:text-[#E17726] transition-colors cursor-pointer"
                      >
                        <div
                          className={`w-4 h-4 rounded border flex items-center justify-center transition-all ${
                            allSelected
                              ? 'bg-[#E17726] border-[#E17726] text-white shadow-xs'
                              : 'bg-white border-stone-400 text-transparent'
                          }`}
                        >
                          <Check className="w-3 h-3 stroke-[3]" />
                        </div>
                        <span>{allSelected ? 'Deselect All' : 'Select All Items'}</span>
                      </button>

                      <span className="text-[11px] font-medium text-amber-900">
                        {selectedItems.length} selected ({selectedItemCount} units)
                      </span>
                    </div>

                    {/* Cart Items List with Corner Checkbox */}
                    <div className="space-y-3 pt-1">
                      {cartItems.map((item) => {
                        const isChecked = item.selected !== false;
                        const isOnlyOne = item.quantity === 1;
                        const isHighlighted = highlightedBookId === item.book.id;

                        return (
                          <motion.div
                            key={item.book.id}
                            id={`cart-item-${item.book.id}`}
                            layout
                            className={`relative p-3.5 rounded-2xl border transition-all duration-1000 ease-out ${
                              isHighlighted
                                ? 'bg-amber-100/90 border-[#E17726] shadow-lg ring-2 ring-[#E17726]/60 scale-[1.02]'
                                : isChecked
                                ? 'bg-white border-amber-200 shadow-sm ring-1 ring-amber-300/30'
                                : 'bg-stone-50/80 border-stone-200 opacity-75 hover:opacity-100'
                            }`}
                          >
                            {/* CORNER SELECTION CHECKBOX (Top-Left Corner) */}
                            {/* Single Unified Row: [ Checkbox ] [ Thumbnail + Details ] [ Quantity Controls + Delete ] */}
                            <div className="flex items-center justify-between space-x-3">
                              {/* Left Checkbox (no text) */}
                              <div
                                className="cursor-pointer flex-shrink-0"
                                onClick={(e) => {
                                  e.preventDefault();
                                  playPageTurnSound();
                                  if (onToggleSelectItem) {
                                    onToggleSelectItem(item.book.id);
                                  }
                                }}
                              >
                                <div
                                  className={`w-5 h-5 rounded-md border flex items-center justify-center transition-all ${
                                    isChecked
                                      ? 'bg-[#E17726] border-[#E17726] text-white shadow-xs scale-100'
                                      : 'bg-white border-stone-300 hover:border-[#E17726] text-transparent'
                                  }`}
                                  title={isChecked ? 'Uncheck to exclude from checkout' : 'Check to select for checkout'}
                                >
                                  <Check
                                    className={`w-3.5 h-3.5 stroke-[3] transition-transform ${
                                      isChecked ? 'scale-100' : 'scale-0'
                                    }`}
                                  />
                                </div>
                              </div>

                              {/* Book Cover Thumbnail & Details */}
                              <div className="flex items-center space-x-2.5 flex-1 min-w-0">
                                {item.book.coverImage && (
                                  <div className="w-11 h-14 rounded-md overflow-hidden bg-stone-900 border border-stone-200 flex-shrink-0">
                                    <img
                                      src={item.book.coverImage}
                                      alt={item.book.title}
                                      referrerPolicy="no-referrer"
                                      className="w-full h-full object-cover"
                                    />
                                  </div>
                                )}
                                <div className="flex-1 min-w-0">
                                  <h4 className="font-della text-xs sm:text-sm font-bold text-stone-900 leading-snug truncate">
                                    {item.book.title}
                                  </h4>
                                  <div className="flex items-center space-x-2 text-[11px] font-semibold text-amber-900 font-outfit tabular-nums">
                                    <span>{formatCurrency(item.book.price, currency)} each</span>
                                  </div>

                                  {item.dedicationName && (
                                    <p className="text-[10px] text-stone-500 italic flex items-center space-x-1 truncate mt-0.5">
                                      <Gift className="w-3 h-3 text-amber-700 flex-shrink-0" />
                                      <span className="truncate">"{item.dedicationName}"</span>
                                    </p>
                                  )}
                                </div>
                              </div>

                              {/* Right Actions: Quantity Controls + Delete Button (no text) */}
                              <div className="flex items-center space-x-2 flex-shrink-0">
                                {/* Quantity controls */}
                                <div className="flex items-center border border-stone-300 rounded-full bg-stone-50 px-1 py-0.5 flex-shrink-0 shadow-2xs font-outfit">
                                  {isOnlyOne ? (
                                    <button
                                      type="button"
                                      onClick={() => onRemoveItem(item.book.id)}
                                      className="p-1 text-rose-600 hover:text-rose-700 rounded-full hover:bg-rose-50 transition-colors cursor-pointer"
                                      title="Remove item"
                                    >
                                      <Trash2 className="w-3 h-3" />
                                    </button>
                                  ) : (
                                    <button
                                      type="button"
                                      onClick={() => onUpdateQuantity(item.book.id, -1)}
                                      className="p-1 text-stone-600 hover:text-stone-900 rounded-full hover:bg-stone-200 transition-colors cursor-pointer"
                                      title="Decrease quantity"
                                    >
                                      <Minus className="w-3 h-3" />
                                    </button>
                                  )}
                                  <span className="px-2 text-xs font-bold text-stone-900 tabular-nums">{item.quantity}</span>
                                  <button
                                    type="button"
                                    onClick={() => onUpdateQuantity(item.book.id, 1)}
                                    className="p-1 text-stone-600 hover:text-stone-900 rounded-full hover:bg-stone-200 transition-colors cursor-pointer"
                                    title="Add more quantity"
                                  >
                                    <Plus className="w-3 h-3" />
                                  </button>
                                </div>

                                {/* Delete Button on Far Right Corner */}
                                <button
                                  type="button"
                                  onClick={() => {
                                    playPageTurnSound();
                                    onRemoveItem(item.book.id);
                                  }}
                                  className="text-stone-400 hover:text-rose-600 p-1.5 rounded-full hover:bg-rose-50 transition-colors cursor-pointer flex-shrink-0"
                                  title="Remove from cart"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </div>
                          </motion.div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </>
            )}

            {checkoutStep === 'shipping' && (
              <form onSubmit={handleCheckoutSubmit} className="space-y-4 py-2">
                <h3 className="font-serif text-lg font-bold text-stone-900">
                  Shipping & Dedication Address
                </h3>

                <div>
                  <label className="block text-xs text-stone-700 mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g. Ananda Das"
                    className="w-full px-4 py-2 rounded-xl border border-stone-300 text-xs focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-xs text-stone-700 mb-1">Delivery Address</label>
                  <textarea
                    rows={3}
                    required
                    value={customerAddress}
                    onChange={(e) => setCustomerAddress(e.target.value)}
                    placeholder="Street address, city, postal code, country..."
                    className="w-full px-4 py-2 rounded-xl border border-stone-300 text-xs focus:outline-none focus:ring-2 focus:ring-amber-500 resize-none"
                  />
                </div>

                <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-[11px] text-amber-900 flex items-center space-x-2">
                  <ShieldCheck className="w-4 h-4 text-amber-700 flex-shrink-0" />
                  <span>100% Tax-Deductible Charitable Purchase Receipt Included.</span>
                </div>

                <button
                  type="submit"
                  disabled={selectedItems.length === 0}
                  className="w-full py-3.5 rounded-full bg-amber-800 text-amber-100 font-bold text-xs tracking-wider hover:bg-amber-900 disabled:opacity-50 transition-colors shadow-lg"
                >
                  PLACE ORDER ({formatCurrency(selectedSubtotal, currency)})
                </button>
              </form>
            )}

            {checkoutStep === 'confirmed' && (
              <div className="text-center py-8 space-y-4">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto animate-bounce" />
                <h3 className="font-serif text-2xl font-bold text-stone-900">
                  Order Placed, {customerName}!
                </h3>
                <p className="text-xs text-stone-600 leading-relaxed">
                  Thank you for supporting JIVADAYA. Your sacred volumes will be dispatched shortly to {customerAddress}.
                </p>
                <button
                  onClick={handleFinish}
                  className="px-6 py-2.5 rounded-full bg-amber-800 text-amber-100 text-xs font-bold"
                >
                  DONE
                </button>
              </div>
            )}
          </div>

          {/* Drawer Footer */}
          {checkoutStep === 'cart' && cartItems.length > 0 && (
            <div className="p-5 sm:p-6 bg-stone-100 border-t border-stone-200 space-y-3">
              <div className="space-y-1">
                <div className="flex items-center justify-between text-sm font-bold text-stone-900 font-serif">
                  <span>Selected Subtotal:</span>
                  <span className="text-[#E17726]">{formatCurrency(selectedSubtotal, currency)}</span>
                </div>
                {unselectedItems.length > 0 && (
                  <p className="text-[11px] text-stone-500 italic">
                    {unselectedItems.length} item(s) saved in cart (unselected)
                  </p>
                )}
              </div>

              {selectedItems.length > 0 ? (
                <button
                  type="button"
                  onClick={handleGoToCheckoutPage}
                  className="w-full py-3.5 rounded-full bg-gradient-to-r from-[#E17726] via-amber-600 to-orange-700 text-white font-bold text-xs tracking-wider hover:brightness-105 transition-all shadow-md cursor-pointer flex items-center justify-center space-x-2"
                >
                  <span>CHECK OUT NOW ({selectedItemCount} items • {formatCurrency(selectedSubtotal, currency)})</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleSelectAllToggle}
                  className="w-full py-3.5 rounded-full bg-stone-800 text-amber-200 font-bold text-xs tracking-wider hover:bg-stone-900 transition-all shadow-md cursor-pointer flex items-center justify-center space-x-2"
                >
                  <span>SELECT ITEMS TO CHECKOUT ({cartItems.length} SAVED)</span>
                </button>
              )}
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

