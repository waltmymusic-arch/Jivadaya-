import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CartItem } from '../types';
import { X, ShoppingBag, Trash2, Plus, Minus, Gift, CheckCircle2, ShieldCheck, Check, ArrowRight } from 'lucide-react';
import { formatUsd } from '../utils/formatters';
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
  onBrowse?: () => void;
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
  onBrowse,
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
          className="w-full max-w-md bg-[#faf7f2] text-stone-900 h-full shadow-2xl flex flex-col border-l border-stone-200"
        >
          {/* Drawer Header */}
          <div className="relative px-5 sm:px-6 py-5 bg-gradient-to-b from-white to-[#fdf6ea] text-stone-900 flex items-center justify-between flex-shrink-0 border-b border-stone-200/80">
            <div className="flex items-center gap-3.5">
              <div
                id="cart-drawer-header-circle"
                className={`w-11 h-11 rounded-2xl flex items-center justify-center relative transition-all duration-500 ${
                  isCircleGlowing
                    ? 'bg-gradient-to-tr from-[#E17726] via-amber-400 to-yellow-300 border-2 border-yellow-200 text-stone-950 scale-125 shadow-[0_0_24px_rgba(245,158,11,0.9)] ring-4 ring-amber-400/50'
                    : 'bg-gradient-to-br from-[#E17726] to-amber-600 text-white shadow-lg shadow-orange-500/30 scale-100'
                }`}
              >
                <ShoppingBag className={`w-5 h-5 transition-transform duration-300 ${isCircleGlowing ? 'scale-110 stroke-[2.5]' : ''}`} />
                {isCircleGlowing && (
                  <span className="absolute -inset-1 rounded-2xl animate-ping bg-amber-400/40 pointer-events-none" />
                )}
              </div>
              <div>
                <h2 className="font-serif text-xl font-bold text-stone-900 leading-tight tracking-tight">Your Cart</h2>
                <p className="text-xs text-stone-500 font-sans mt-0.5">
                  {cartItems.length === 0
                    ? 'No books added yet'
                    : `${totalItemCount} ${totalItemCount === 1 ? 'book' : 'books'} · ${selectedItems.length} of ${cartItems.length} selected`}
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="w-9 h-9 flex items-center justify-center rounded-full text-stone-500 hover:text-stone-900 bg-stone-100 hover:bg-stone-200 transition-colors cursor-pointer"
              title="Close cart"
              aria-label="Close cart"
            >
              <X className="w-5 h-5" />
            </button>
            <span className="absolute left-5 right-5 sm:left-6 sm:right-6 bottom-[-1px] h-[2px] rounded-full bg-gradient-to-r from-[#E17726]/0 via-[#E17726]/70 to-[#E17726]/0" />
          </div>

          {/* Drawer Body */}
          <div ref={scrollContainerRef} data-lenis-prevent className="px-4 sm:px-5 py-5 flex-1 overflow-y-auto overscroll-contain space-y-4 scroll-smooth">
            {checkoutStep === 'cart' && (
              <>
                {cartItems.length === 0 ? (
                  <div className="h-full min-h-[60vh] flex flex-col items-center justify-center text-center px-6">
                    <div className="relative mb-7">
                      <div className="absolute inset-0 rounded-full bg-amber-300/30 blur-2xl" />
                      <div className="relative w-28 h-28 rounded-full bg-gradient-to-br from-white to-amber-50 border border-amber-200/70 shadow-[0_18px_40px_-12px_rgba(225,119,38,0.35)] flex items-center justify-center">
                        <ShoppingBag className="w-12 h-12 text-[#E17726]" strokeWidth={1.5} />
                      </div>
                    </div>
                    <h3 className="font-serif text-2xl font-bold text-stone-900">Your cart is empty</h3>
                    <p className="mt-2 text-sm text-stone-500 leading-relaxed max-w-[260px]">
                      Books you add will wait for you here. Start exploring the sacred literature.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        playPageTurnSound();
                        if (onBrowse) onBrowse();
                        else onClose();
                      }}
                      className="mt-7 inline-flex items-center gap-2 px-7 py-3 rounded-full bg-gradient-to-r from-[#E17726] to-orange-600 text-white text-xs font-bold tracking-[0.12em] uppercase shadow-lg shadow-orange-500/30 hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer"
                    >
                      Browse the bookstore
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <div className="space-y-3.5">
                    {/* Select All / Deselect All Controls */}
                    <div className="flex items-center justify-between px-1 text-xs text-stone-600">
                      <button
                        type="button"
                        onClick={handleSelectAllToggle}
                        className="flex items-center gap-2 font-semibold text-stone-800 hover:text-[#E17726] transition-colors cursor-pointer"
                      >
                        <div
                          className={`w-[18px] h-[18px] rounded-md border flex items-center justify-center transition-all ${
                            allSelected
                              ? 'bg-[#E17726] border-[#E17726] text-white shadow-xs'
                              : 'bg-white border-stone-300 text-transparent'
                          }`}
                        >
                          <Check className="w-3 h-3 stroke-[3]" />
                        </div>
                        <span>{allSelected ? 'Deselect all' : 'Select all'}</span>
                      </button>

                      <span className="text-[11px] font-medium text-stone-500">
                        {selectedItems.length} selected · {selectedItemCount} {selectedItemCount === 1 ? 'copy' : 'copies'}
                      </span>
                    </div>

                    {/* Cart Items List */}
                    <div className="space-y-3">
                      {cartItems.map((item) => {
                        const isChecked = item.selected !== false;
                        const isOnlyOne = item.quantity === 1;
                        const isHighlighted = highlightedBookId === item.book.id;

                        return (
                          <motion.div
                            key={item.book.id}
                            id={`cart-item-${item.book.id}`}
                            layout
                            className={`relative flex gap-3.5 p-3.5 rounded-2xl border bg-white transition-all duration-700 ease-out ${
                              isHighlighted
                                ? 'border-[#E17726] shadow-[0_10px_30px_-8px_rgba(225,119,38,0.45)] ring-2 ring-[#E17726]/50 scale-[1.02]'
                                : isChecked
                                ? 'border-stone-200 shadow-[0_6px_20px_-10px_rgba(60,40,20,0.25)]'
                                : 'border-stone-200/80 opacity-70 hover:opacity-100'
                            }`}
                          >
                            {/* Cover with selection checkbox */}
                            <div className="relative flex-shrink-0">
                              <div
                                className="w-[76px] h-[104px] rounded-xl overflow-hidden border border-stone-200 shadow-md"
                                style={item.book.coverImage ? undefined : { background: item.book.coverColor || '#3b2a1c' }}
                              >
                                {item.book.coverImage && (
                                  <img
                                    src={item.book.coverImage}
                                    alt={item.book.title}
                                    referrerPolicy="no-referrer"
                                    className="w-full h-full object-cover"
                                  />
                                )}
                              </div>
                              <button
                                type="button"
                                onClick={() => {
                                  playPageTurnSound();
                                  if (onToggleSelectItem) onToggleSelectItem(item.book.id);
                                }}
                                className={`absolute -top-2 -left-2 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all cursor-pointer shadow-md ${
                                  isChecked ? 'bg-[#E17726] border-white text-white' : 'bg-white border-stone-300 text-transparent hover:border-[#E17726]'
                                }`}
                                title={isChecked ? 'Included in this order. Click to leave out.' : 'Left out of this order. Click to include.'}
                                aria-label={isChecked ? 'Remove from order' : 'Include in order'}
                              >
                                <Check className="w-3.5 h-3.5 stroke-[3]" />
                              </button>
                            </div>

                            {/* Details */}
                            <div className="flex-1 min-w-0 flex flex-col justify-between">
                              <div className="flex items-start justify-between gap-2">
                                <div className="min-w-0">
                                  <h4 className="text-[13px] sm:text-sm font-semibold text-stone-900 leading-snug line-clamp-2">
                                    {item.book.title}
                                  </h4>
                                  <p className="text-[11px] text-stone-500 mt-0.5 truncate">{item.book.author}</p>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => {
                                    playPageTurnSound();
                                    onRemoveItem(item.book.id);
                                  }}
                                  className="text-stone-300 hover:text-rose-600 p-1 -mr-1 -mt-1 rounded-full hover:bg-rose-50 transition-colors cursor-pointer flex-shrink-0"
                                  title="Remove from cart"
                                  aria-label="Remove from cart"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>

                              {item.dedicationName && (
                                <p className="text-[10px] text-stone-500 italic flex items-center gap-1 truncate mt-1">
                                  <Gift className="w-3 h-3 text-amber-700 flex-shrink-0" />
                                  <span className="truncate">"{item.dedicationName}"</span>
                                </p>
                              )}

                              <div className="flex items-end justify-between gap-2 mt-2">
                                {/* Quantity stepper */}
                                <div className="flex items-center rounded-full bg-stone-100 p-0.5 font-outfit">
                                  <button
                                    type="button"
                                    disabled={isOnlyOne}
                                    onClick={() => onUpdateQuantity(item.book.id, -1)}
                                    className="w-7 h-7 flex items-center justify-center rounded-full text-stone-600 hover:bg-white hover:shadow-sm disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:shadow-none transition-all cursor-pointer disabled:cursor-not-allowed"
                                    title="Decrease quantity"
                                    aria-label="Decrease quantity"
                                  >
                                    <Minus className="w-3.5 h-3.5" />
                                  </button>
                                  <span className="w-7 text-center text-xs font-bold text-stone-900 tabular-nums">{item.quantity}</span>
                                  <button
                                    type="button"
                                    onClick={() => onUpdateQuantity(item.book.id, 1)}
                                    className="w-7 h-7 flex items-center justify-center rounded-full text-stone-600 hover:bg-white hover:shadow-sm transition-all cursor-pointer"
                                    title="Add one more"
                                    aria-label="Add one more"
                                  >
                                    <Plus className="w-3.5 h-3.5" />
                                  </button>
                                </div>

                                {/* Price */}
                                <div className="text-right leading-tight">
                                  <div className="text-sm font-bold text-stone-900 tabular-nums">
                                    {formatUsd(item.book.price * item.quantity)}
                                  </div>
                                  {item.quantity > 1 && (
                                    <div className="text-[10px] text-stone-400 tabular-nums">{formatUsd(item.book.price)} each</div>
                                  )}
                                </div>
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
                  PLACE ORDER ({formatUsd(selectedSubtotal)})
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
            <div className="flex-shrink-0 px-5 sm:px-6 pt-4 pb-5 bg-white border-t border-stone-200 shadow-[0_-12px_30px_-18px_rgba(60,40,20,0.35)] space-y-3.5">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-[13px] text-stone-600">
                  <span>Subtotal ({selectedItemCount} {selectedItemCount === 1 ? 'item' : 'items'})</span>
                  <span className="font-semibold text-stone-800 tabular-nums">{formatUsd(selectedSubtotal)}</span>
                </div>
                <div className="flex items-center justify-between text-[13px] text-stone-600">
                  <span>Delivery</span>
                  <span className="text-stone-500">Calculated at checkout</span>
                </div>
                <div className="flex items-end justify-between pt-2.5 mt-1 border-t border-dashed border-stone-200">
                  <span className="text-xs font-bold uppercase tracking-[0.12em] text-stone-500">Total</span>
                  <span className="text-2xl font-bold text-stone-900 tabular-nums leading-none">{formatUsd(selectedSubtotal)}</span>
                </div>
                {unselectedItems.length > 0 && (
                  <p className="text-[11px] text-stone-400">
                    {unselectedItems.length} {unselectedItems.length === 1 ? 'book is' : 'books are'} saved in your cart and left out of this order.
                  </p>
                )}
              </div>

              {selectedItems.length > 0 ? (
                <button
                  type="button"
                  onClick={handleGoToCheckoutPage}
                  className="group w-full py-4 rounded-2xl bg-gradient-to-r from-[#E17726] via-amber-600 to-orange-600 text-white font-bold text-[13px] tracking-[0.12em] uppercase shadow-lg shadow-orange-500/30 hover:shadow-xl hover:shadow-orange-500/40 hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer flex items-center justify-center gap-2.5"
                >
                  <span>Checkout</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleSelectAllToggle}
                  className="w-full py-4 rounded-2xl bg-stone-800 text-amber-100 font-bold text-[13px] tracking-[0.12em] uppercase hover:bg-stone-900 transition-all shadow-md cursor-pointer flex items-center justify-center"
                >
                  Select items to checkout
                </button>
              )}

              <p className="flex items-center justify-center gap-1.5 text-[11px] text-stone-400">
                <ShieldCheck className="w-3.5 h-3.5" />
                100% tax-deductible charitable purchase receipt included
              </p>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

