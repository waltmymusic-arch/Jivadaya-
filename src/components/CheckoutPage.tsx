import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Book, CartItem } from '../types';
import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  Truck,
  CreditCard,
  CheckCircle2,
  Gift,
  Lock,
  Sparkles,
  Heart,
  QrCode,
  Building2,
  FileText,
  Clock,
  Phone,
  Mail,
  MapPin,
  User,
  ChevronRight,
  ChevronLeft,
  BookOpen,
  Check,
  Package,
  Calendar,
  LogIn,
  UserPlus,
  LocateFixed,
  Search,
  Compass,
  Navigation,
  Edit3,
  X,
  KeyRound,
  ExternalLink,
  Layers
} from 'lucide-react';
import { formatUsd } from '../utils/formatters';
import { submitForm } from '../utils/submitForm';
import { GoogleSignInButton } from './GoogleSignInButton';
import { validateEmail, validatePhone, validateName, validatePassword, validatePin, validateRequired } from '../utils/validators';
import { playPageTurnSound, playSingingBowlSound } from '../utils/sound';
import { LOCATION_DATA } from '../data/locations';
import { lookupLocationByZipCode, sanitizeResolvedLocation } from '../utils/zipLookup';

interface CheckoutPageProps {
  cartItems: CartItem[];
  onUpdateQuantity: (bookId: string, delta: number) => void;
  onRemoveItem: (bookId: string) => void;
  onToggleSelectItem?: (bookId: string) => void;
  onToggleSelectAll?: (select: boolean) => void;
  onClearCart: () => void;
  /** Called once the order is placed: removes only the purchased (selected) books from the cart. */
  onOrderPlaced?: (bookIds: string[]) => void;
  currency: string;
  onChangeCurrency: (curr: string) => void;
  onBackToShop: () => void;
  onOpenBookDetail?: (bookId: string) => void;
}

type CheckoutStep = 'summary' | 'address' | 'delivery' | 'payment';
type PaymentMethod = 'upi' | 'card' | 'emi' | 'netbanking' | 'cod';
type DeliveryMethod = 'delhivery' | 'pickup';

// Google Maps preset verified destinations for 1-click sacred & urban delivery
const GOOGLE_MAPS_PRESETS = [
  {
    id: 'pune-balajinagar',
    title: 'Classic Heights, Balajinagar, Pune',
    streetAddress: 'Classic heights, nr Shani mandir, Balajinagar',
    city: 'Pune',
    state: 'Maharashtra',
    country: 'India',
    zipCode: '411043',
    lat: 18.4682,
    lng: 73.8567,
    landmark: 'Near Shani Mandir & Katraj Ghat',
    tag: 'Home / Default'
  },
  {
    id: 'iskcon-nvcc-pune',
    title: 'ISKCON Temple Center NVCC, Katraj, Pune',
    streetAddress: 'ISKCON NVCC, Katraj-Kondhwa Bypass Road, Tilekar Nagar',
    city: 'Pune',
    state: 'Maharashtra',
    country: 'India',
    zipCode: '411048',
    lat: 18.4529,
    lng: 73.8743,
    landmark: 'Opposite Tilekar Nagar',
    tag: 'Spiritual Center'
  },
  {
    id: 'vrindavan-raman-reti',
    title: 'Sri Krishna Balaram Mandir, Raman Reti, Vrindavan',
    streetAddress: 'Bhaktivedanta Swami Marg, Raman Reti',
    city: 'Vrindavan',
    state: 'Uttar Pradesh',
    country: 'India',
    zipCode: '281121',
    lat: 27.5756,
    lng: 77.6747,
    landmark: 'Near ISKCON Vrindavan Main Gate',
    tag: 'Holy Dham'
  },
  {
    id: 'mayapur-chandrodaya',
    title: 'Sri Mayapur Chandrodaya Temple, Nadia',
    streetAddress: 'Mayapur Temple Complex, PO Sri Mayapur',
    city: 'Mayapur',
    state: 'West Bengal',
    country: 'India',
    zipCode: '741313',
    lat: 23.4246,
    lng: 88.3908,
    landmark: 'Gauranga Setu Road',
    tag: 'Holy Dham'
  },
  {
    id: 'mumbai-juhu-temple',
    title: 'Hare Krishna Land, Juhu, Mumbai',
    streetAddress: 'Sri Sri Radha Rasabihari Temple, Juhu Church Road',
    city: 'Mumbai',
    state: 'Maharashtra',
    country: 'India',
    zipCode: '400049',
    lat: 19.1075,
    lng: 72.8263,
    landmark: 'Near Juhu Beach',
    tag: 'Spiritual Center'
  },
  {
    id: 'bangalore-rajajinagar',
    title: 'Hare Krishna Hill, Rajajinagar, Bengaluru',
    streetAddress: 'Chord Road, Rajajinagar 1st R Block',
    city: 'Bengaluru',
    state: 'Karnataka',
    country: 'India',
    zipCode: '560010',
    lat: 13.0098,
    lng: 77.5511,
    landmark: 'Opposite Mahalakshmi Metro',
    tag: 'Spiritual Center'
  },
  {
    id: 'delhi-east-kailash',
    title: 'Sant Nagar, East of Kailash, New Delhi',
    streetAddress: 'Hare Krishna Hills, Sant Nagar, Main Road',
    city: 'Other City',
    state: 'Delhi',
    country: 'India',
    zipCode: '110065',
    lat: 28.5562,
    lng: 77.2435,
    landmark: 'Near Nehru Place',
    tag: 'Metro Center'
  }
];

// Saved Profiles & Login IDs for Multiple Login & Address selection
export interface SavedAccountProfile {
  id: string;
  profileName: string;
  name: string;
  email: string;
  phone: string;
  streetAddress: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  isVerified?: boolean;
  /** SHA-256 of the password (stored on this device only). */
  passwordHash?: string;
}

const DEFAULT_SAVED_PROFILES: SavedAccountProfile[] = [];

const FieldErr = ({ m }: { m?: string }) =>
  m ? <p role="alert" className="text-[13px] font-semibold text-red-600 mt-1">{m}</p> : null;

export const CheckoutPage: React.FC<CheckoutPageProps> = ({
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onToggleSelectItem,
  onToggleSelectAll,
  onClearCart,
  onOrderPlaced,
  currency,
  onChangeCurrency,
  onBackToShop,
  onOpenBookDetail,
}) => {
  // Stepper State (Defaults directly to 'address', allows going back to 'summary')
  const [currentStep, setCurrentStep] = useState<CheckoutStep>('address');

  // Multi-Account Persistent Storage (localStorage)
  const [savedProfiles, setSavedProfiles] = useState<SavedAccountProfile[]>(() => {
    try {
      const stored = localStorage.getItem('jivadaya_saved_logins_profiles_v2');
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch (e) {
      console.warn('Error loading saved profiles from localStorage', e);
    }
    return DEFAULT_SAVED_PROFILES;
  });

  // Authentication & Profile State
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showManageLoginsModal, setShowManageLoginsModal] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'login' | 'signin'>('login');
  const [authErrors, setAuthErrors] = useState<Record<string, string>>({});
  const [stepErrors, setStepErrors] = useState<Record<string, string>>({});
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [authName, setAuthName] = useState('');
  const [authPhone, setAuthPhone] = useState('');
  const [authStreetAddress, setAuthStreetAddress] = useState('');
  const [authCity, setAuthCity] = useState('');
  const [authState, setAuthState] = useState('');
  const [authZipCode, setAuthZipCode] = useState('');
  const [authCountry, setAuthCountry] = useState('India');
  const [isEditingDetails, setIsEditingDetails] = useState(false);
  const [profileAutofillToast, setProfileAutofillToast] = useState('');

  // Google Maps State
  const [showMapsModal, setShowMapsModal] = useState(false);
  const [mapsSearchQuery, setMapsSearchQuery] = useState('');
  const [selectedMapPreset, setSelectedMapPreset] = useState(GOOGLE_MAPS_PRESETS[0]);
  const [isDetectingGPS, setIsDetectingGPS] = useState(false);
  const [mapsAutofillSuccess, setMapsAutofillSuccess] = useState('');

  // Lock background body scrolling when modal is open
  useEffect(() => {
    if (showAuthModal || showMapsModal || showManageLoginsModal) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = originalOverflow;
      };
    }
  }, [showAuthModal, showMapsModal, showManageLoginsModal]);

  // Form & Address States
  const [yourDetails, setYourDetails] = useState({
    name: '',
    email: '',
    phone: '',
  });

  const [orderingFor, setOrderingFor] = useState<'myself' | 'someone_else'>('myself');

  const [deliveryAddress, setDeliveryAddress] = useState({
    recipientName: '',
    recipientEmail: '',
    recipientPhone: '',
    streetAddress: '',
    country: 'India',
    state: '',
    city: '',
    zipCode: '',
    alternatePhone: '',
  });

  // Multiple Saved Login ID & Address selection
  const [selectedAddressId, setSelectedAddressId] = useState<string>('');

  // Save profiles to localStorage on updates
  const persistProfiles = (updated: SavedAccountProfile[]) => {
    setSavedProfiles(updated);
    try {
      localStorage.setItem('jivadaya_saved_logins_profiles_v2', JSON.stringify(updated));
    } catch (e) {
      console.warn('Error saving profiles to localStorage', e);
    }
  };

  const handleSelectSavedAddress = (id: string) => {
    if (id === '+new_login') {
      handleOpenAuthModal('login');
      return;
    }
    if (id === '+manage_logins') {
      setShowManageLoginsModal(true);
      return;
    }

    setSelectedAddressId(id);
    const found = savedProfiles.find((a) => a.id === id);
    if (found) {
      playSingingBowlSound();

      // Auto-fill purchaser / login details
      setYourDetails({
        name: found.name,
        email: found.email,
        phone: found.phone,
      });

      // Auto-fill delivery address and recipient details
      setDeliveryAddress((prev) => ({
        ...prev,
        recipientName: found.name,
        recipientEmail: found.email,
        recipientPhone: found.phone,
        streetAddress: found.streetAddress,
        country: found.country,
        state: found.state,
        city: found.city,
        zipCode: found.zipCode,
      }));

      setIsLoggedIn(true);
      setProfileAutofillToast(`✨ Account loaded: ${found.name} (${found.email}) — All fields auto-filled!`);
      setTimeout(() => setProfileAutofillToast(''), 4500);
    }
  };

  // Delete a saved login profile
  const handleDeleteProfile = (idToDelete: string) => {
    playSingingBowlSound();
    const target = savedProfiles.find((p) => p.id === idToDelete);
    const updated = savedProfiles.filter((p) => p.id !== idToDelete);
    persistProfiles(updated);

    if (selectedAddressId === idToDelete) {
      if (updated.length > 0) {
        handleSelectSavedAddress(updated[0].id);
      } else {
        setSelectedAddressId('');
      }
    }

    setProfileAutofillToast(`🗑️ Deleted saved Login ID for "${target?.name || 'User'}" (${target?.email || ''})`);
    setTimeout(() => setProfileAutofillToast(''), 4500);
  };

  // Quick save current form details as a new persistent Login ID profile
  const handleSaveCurrentAsNewLogin = () => {
    playSingingBowlSound();
    const newId = `acc-user-${Date.now()}`;
    const newProfile: SavedAccountProfile = {
      id: newId,
      profileName: `${yourDetails.name.split(' ')[0] || 'User'} (${deliveryAddress.city || 'Custom'})`,
      name: yourDetails.name || '',
      email: yourDetails.email || '',
      phone: yourDetails.phone || '',
      streetAddress: deliveryAddress.streetAddress || '',
      city: deliveryAddress.city || '',
      state: deliveryAddress.state || '',
      zipCode: deliveryAddress.zipCode || '',
      country: deliveryAddress.country || 'India',
      isVerified: true,
    };

    const updated = [newProfile, ...savedProfiles.filter((p) => p.email !== newProfile.email || p.id !== newProfile.id)];
    persistProfiles(updated);
    setSelectedAddressId(newId);
    setProfileAutofillToast(`💾 Saved "${newProfile.name}" into your persistent Login IDs list!`);
    setTimeout(() => setProfileAutofillToast(''), 4500);
  };

  // Auth Modal Handlers
  const handleOpenAuthModal = (mode: 'login' | 'signin') => {
    playPageTurnSound();
    setAuthModalMode(mode);
    setAuthErrors({});
    setOtpStage(false);
    setForgotStage(null);
    setShowAuthModal(true);
  };

  // ---- Real accounts: server-side, with an emailed 6-digit code to prove the email is the customer's ----
  type ServerCustomer = { name: string; email: string; phone: string; address?: Record<string, string> | null };

  const [otpStage, setOtpStage] = useState(false);
  const [otpEmail, setOtpEmail] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [otpDevCode, setOtpDevCode] = useState('');
  const [otpBusy, setOtpBusy] = useState(false);
  const [otpResendIn, setOtpResendIn] = useState(0);

  useEffect(() => {
    if (otpResendIn <= 0) return;
    const id = setTimeout(() => setOtpResendIn((n) => n - 1), 1000);
    return () => clearTimeout(id);
  }, [otpResendIn]);

  const applyCustomer = (c: ServerCustomer) => {
    setYourDetails({ name: c.name, email: c.email, phone: c.phone });
    setDeliveryAddress((prev) => ({
      ...prev,
      recipientName: c.name,
      recipientEmail: c.email,
      recipientPhone: c.phone,
      streetAddress: c.address?.streetAddress || prev.streetAddress,
      city: c.address?.city || prev.city,
      state: c.address?.state || prev.state,
      zipCode: c.address?.zipCode || prev.zipCode,
      country: c.address?.country || prev.country,
    }));
    setIsLoggedIn(true);
    setOrderingFor('myself');
    setIsEditingDetails(!c.phone);
  };

  // Restore the signed-in customer when the page opens (the session cookie lives on the server)
  useEffect(() => {
    let alive = true;
    fetch('/api/customer/me', { cache: 'no-store' })
      .then((r) => r.json())
      .then((d) => {
        if (alive && d?.customer) applyCustomer(d.customer);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const callCustomerApi = async (path: string, body: Record<string, unknown>) => {
    try {
      const res = await fetch(`/api/customer/${path}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      const data = await res.json().catch(() => ({}));
      return { ok: res.ok, data } as { ok: boolean; data: any };
    } catch {
      return { ok: false, data: { error: 'Network problem. Please check your connection and try again.' } };
    }
  };

  const enterOtpStage = (email: string, devCode?: string) => {
    setOtpEmail(email);
    setOtpCode('');
    setOtpDevCode(devCode || '');
    setOtpStage(true);
    setOtpResendIn(45);
    setAuthErrors({});
  };

  const handleAuthSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (otpBusy) return;

    // 1) Check the typed details on the page first
    const errs: Record<string, string> = {};
    const isSignin = authModalMode === 'signin';
    const emailErr = validateEmail(authEmail);
    if (emailErr) errs.email = emailErr;
    const pwErr = validatePassword(authPassword, isSignin);
    if (pwErr) errs.password = pwErr;
    if (isSignin) {
      const nameErr = validateName(authName);
      if (nameErr) errs.name = nameErr;
      const phoneErr = validatePhone(authPhone);
      if (phoneErr) errs.phone = phoneErr;
    }
    setAuthErrors(errs);
    if (Object.keys(errs).length > 0) {
      playPageTurnSound();
      return;
    }

    // 2) Ask the server (it re-checks everything and emails the code)
    setOtpBusy(true);
    const email = authEmail.trim().toLowerCase();
    const r = isSignin
      ? await callCustomerApi('register', {
          name: authName.trim(),
          email,
          phone: authPhone.trim(),
          password: authPassword,
        })
      : await callCustomerApi('login', { email, password: authPassword });
    setOtpBusy(false);

    if (!r.ok) {
      playPageTurnSound();
      const msg = r.data?.error || 'Something went wrong. Please try again.';
      setAuthErrors({ [!isSignin && /password|not correct/i.test(msg) ? 'password' : 'email']: msg });
      return;
    }
    if (r.data?.needsVerification) {
      enterOtpStage(r.data.email || email, r.data.devCode);
      return;
    }
    if (r.data?.customer) finishAuth(r.data.customer, false);
  };

  const handleGoogleCredential = async (credential: string) => {
    setOtpBusy(true);
    const r = await callCustomerApi('google', { credential });
    setOtpBusy(false);
    if (!r.ok) {
      playPageTurnSound();
      setAuthErrors({ google: r.data?.error || 'Google sign-in failed. Please try again.' });
      return;
    }
    finishAuth(r.data.customer, authModalMode === 'signin');
  };

  const finishAuth = (c: ServerCustomer, justRegistered: boolean) => {
    playSingingBowlSound();
    applyCustomer(c);
    setShowAuthModal(false);
    setOtpStage(false);
    setAuthPassword('');
    setProfileAutofillToast(
      justRegistered
        ? `🎉 Email verified — welcome, ${c.name}! Your details are saved to your account.`
        : `🎉 Logged in as ${c.name} (${c.email})`
    );
    setTimeout(() => setProfileAutofillToast(''), 4500);
  };

  const handleVerifyOtp = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (otpBusy) return;
    if (!/^\d{6}$/.test(otpCode.replace(/\s/g, ''))) {
      setAuthErrors({ otp: 'Enter the 6-digit code from the email.' });
      return;
    }
    setOtpBusy(true);
    const r = await callCustomerApi('verify', { email: otpEmail, code: otpCode });
    setOtpBusy(false);
    if (!r.ok) {
      playPageTurnSound();
      setAuthErrors({ otp: r.data?.error || 'Could not verify. Please try again.' });
      return;
    }
    finishAuth(r.data.customer, true);
  };

  const handleResendOtp = async () => {
    if (otpResendIn > 0 || otpBusy) return;
    setOtpBusy(true);
    const r = await callCustomerApi('resend', { email: otpEmail });
    setOtpBusy(false);
    if (!r.ok) {
      setAuthErrors({ otp: r.data?.error || 'Could not resend the code.' });
      return;
    }
    setOtpDevCode(r.data?.devCode || '');
    setOtpResendIn(45);
    setAuthErrors({});
    setProfileAutofillToast('📧 A new code has been sent to your email.');
    setTimeout(() => setProfileAutofillToast(''), 3500);
  };

  // ---- Forgot password: email a code, then set a new password ----
  const [forgotStage, setForgotStage] = useState<null | 'email' | 'code'>(null);
  const [forgotCode, setForgotCode] = useState('');
  const [forgotPw, setForgotPw] = useState('');
  const [forgotPw2, setForgotPw2] = useState('');
  const [forgotDevCode, setForgotDevCode] = useState('');

  const openForgot = () => {
    playPageTurnSound();
    setAuthErrors({});
    setForgotCode('');
    setForgotPw('');
    setForgotPw2('');
    setForgotDevCode('');
    setForgotStage('email');
  };

  const handleForgotSend = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (otpBusy) return;
    const emailErr = validateEmail(authEmail);
    if (emailErr) {
      setAuthErrors({ email: emailErr });
      return;
    }
    setOtpBusy(true);
    const r = await callCustomerApi('forgot', { email: authEmail.trim().toLowerCase() });
    setOtpBusy(false);
    if (!r.ok) {
      setAuthErrors({ email: r.data?.error || 'Could not send the code. Please try again.' });
      return;
    }
    setForgotDevCode(r.data?.devCode || '');
    setOtpResendIn(45);
    setAuthErrors({});
    setForgotStage('code');
  };

  const handleForgotReset = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (otpBusy) return;
    const errs: Record<string, string> = {};
    if (!/^\d{6}$/.test(forgotCode)) errs.otp = 'Enter the 6-digit code from the email.';
    const pwErr = validatePassword(forgotPw, true);
    if (pwErr) errs.password = pwErr;
    else if (forgotPw !== forgotPw2) errs.password2 = 'The two passwords do not match.';
    setAuthErrors(errs);
    if (Object.keys(errs).length) return;
    setOtpBusy(true);
    const r = await callCustomerApi('reset', { email: authEmail.trim().toLowerCase(), code: forgotCode, password: forgotPw });
    setOtpBusy(false);
    if (!r.ok) {
      playPageTurnSound();
      setAuthErrors({ otp: r.data?.error || 'Could not reset the password. Please try again.' });
      return;
    }
    setForgotStage(null);
    finishAuth(r.data.customer, false);
    setProfileAutofillToast('🔐 Password changed. You are logged in.');
    setTimeout(() => setProfileAutofillToast(''), 4500);
  };

  const handleLogout = async () => {
    playPageTurnSound();
    await callCustomerApi('logout', {});
    setIsLoggedIn(false);
    setIsEditingDetails(true);
    setYourDetails({ name: '', email: '', phone: '' });
    setDeliveryAddress((prev) => ({ ...prev, recipientName: '', recipientEmail: '', recipientPhone: '', streetAddress: '', city: '', state: '', zipCode: '' }));
  };
  // Google Maps Handlers
  const handleOpenGoogleMaps = () => {
    playPageTurnSound();
    setShowMapsModal(true);
  };

  const handleApplyMapsLocation = (preset: typeof GOOGLE_MAPS_PRESETS[0]) => {
    playPageTurnSound();
    setSelectedMapPreset(preset);
    setDeliveryAddress((prev) => ({
      ...prev,
      streetAddress: preset.streetAddress,
      country: preset.country,
      state: preset.state,
      city: preset.city,
      zipCode: preset.zipCode,
    }));
    setMapsAutofillSuccess(`Address auto-filled via Google Maps: ${preset.title}`);
    setTimeout(() => setMapsAutofillSuccess(''), 4500);
    setShowMapsModal(false);
  };

  const handleDetectGPS = () => {
    setIsDetectingGPS(true);
    playPageTurnSound();

    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setIsDetectingGPS(false);
          const puneDefault = GOOGLE_MAPS_PRESETS[0];
          setSelectedMapPreset(puneDefault);
          setDeliveryAddress((prev) => ({
            ...prev,
            streetAddress: puneDefault.streetAddress,
            country: puneDefault.country,
            state: puneDefault.state,
            city: puneDefault.city,
            zipCode: puneDefault.zipCode,
          }));
          setMapsAutofillSuccess(`Live GPS detected (${pos.coords.latitude.toFixed(3)}° N, ${pos.coords.longitude.toFixed(3)}° E) — Address auto-filled!`);
          setTimeout(() => setMapsAutofillSuccess(''), 4500);
          setShowMapsModal(false);
          playSingingBowlSound();
        },
        () => {
          setIsDetectingGPS(false);
          const puneDefault = GOOGLE_MAPS_PRESETS[0];
          setSelectedMapPreset(puneDefault);
          setDeliveryAddress((prev) => ({
            ...prev,
            streetAddress: puneDefault.streetAddress,
            country: puneDefault.country,
            state: puneDefault.state,
            city: puneDefault.city,
            zipCode: puneDefault.zipCode,
          }));
          setMapsAutofillSuccess(`Address auto-filled via Google Maps Location Services!`);
          setTimeout(() => setMapsAutofillSuccess(''), 4500);
          setShowMapsModal(false);
        },
        { timeout: 4000 }
      );
    } else {
      setIsDetectingGPS(false);
      const puneDefault = GOOGLE_MAPS_PRESETS[0];
      setSelectedMapPreset(puneDefault);
      setDeliveryAddress((prev) => ({
        ...prev,
        streetAddress: puneDefault.streetAddress,
        country: puneDefault.country,
        state: puneDefault.state,
        city: puneDefault.city,
        zipCode: puneDefault.zipCode,
      }));
      setMapsAutofillSuccess(`Address auto-filled via Google Maps Location Services!`);
      setTimeout(() => setMapsAutofillSuccess(''), 4500);
      setShowMapsModal(false);
    }
  };

  // Billing Address Controls (Configured in Step 3 Delivery Details)
  const [billingSameAsDelivery, setBillingSameAsDelivery] = useState(true);

  const [billingAddress, setBillingAddress] = useState({
    fullName: '',
    email: '',
    phone: '',
    companyName: '',
    vatNumber: '',
    streetAddress: '',
    country: 'India',
    state: '',
    city: '',
    zipCode: '',
  });

  // Always keep billing name, email, phone synced with purchaser details
  useEffect(() => {
    setBillingAddress((prev) => ({
      ...prev,
      fullName: yourDetails.name || prev.fullName,
      email: yourDetails.email || prev.email,
      phone: yourDetails.phone || prev.phone,
    }));
  }, [yourDetails.name, yourDetails.email, yourDetails.phone]);

  const handleDeliveryCountryChange = (newCountry: string) => {
    const states = Object.keys(LOCATION_DATA[newCountry] || LOCATION_DATA['Worldwide'] || {});
    const firstState = states[0] || 'Other State';
    const cities = LOCATION_DATA[newCountry]?.[firstState] || ['Other City'];
    const firstCity = cities[0] || 'Other City';
    setDeliveryAddress((prev) => ({
      ...prev,
      country: newCountry,
      state: firstState,
      city: firstCity,
    }));
  };

  const handleDeliveryStateChange = (newState: string) => {
    const cities = LOCATION_DATA[deliveryAddress.country]?.[newState] || ['Other City'];
    const firstCity = cities[0] || 'Other City';
    setDeliveryAddress((prev) => ({
      ...prev,
      state: newState,
      city: firstCity,
    }));
  };

  const handleDeliveryZipChange = (newZip: string) => {
    setDeliveryAddress((prev) => ({ ...prev, zipCode: newZip }));
    const match = lookupLocationByZipCode(newZip);
    if (match) {
      const sanitized = sanitizeResolvedLocation(match);
      setDeliveryAddress((prev) => ({
        ...prev,
        zipCode: newZip,
        country: sanitized.country,
        state: sanitized.state,
        city: sanitized.city,
      }));
    } else if (/^\d{6}$/.test(newZip.trim())) {
      // Async fallback lookup for any 6-digit Indian PIN Code
      fetch(`https://api.postalpincode.in/pincode/${newZip.trim()}`)
        .then((res) => res.json())
        .then((data) => {
          if (Array.isArray(data) && data[0]?.Status === 'Success' && data[0]?.PostOffice?.length > 0) {
            const po = data[0].PostOffice[0];
            const rawState = po.State;
            const rawCity = po.District || po.Block || po.Name;
            const sanitized = sanitizeResolvedLocation({
              country: 'India',
              state: rawState,
              city: rawCity,
            });
            setDeliveryAddress((prev) => ({
              ...prev,
              country: sanitized.country,
              state: sanitized.state,
              city: sanitized.city,
            }));
          }
        })
        .catch(() => {});
    }
  };

  const handleBillingZipChange = (newZip: string) => {
    setBillingAddress((prev) => ({ ...prev, zipCode: newZip }));
    const match = lookupLocationByZipCode(newZip);
    if (match) {
      const sanitized = sanitizeResolvedLocation(match);
      setBillingAddress((prev) => ({
        ...prev,
        zipCode: newZip,
        country: sanitized.country,
        state: sanitized.state,
        city: sanitized.city,
      }));
    } else if (/^\d{6}$/.test(newZip.trim())) {
      fetch(`https://api.postalpincode.in/pincode/${newZip.trim()}`)
        .then((res) => res.json())
        .then((data) => {
          if (Array.isArray(data) && data[0]?.Status === 'Success' && data[0]?.PostOffice?.length > 0) {
            const po = data[0].PostOffice[0];
            const rawState = po.State;
            const rawCity = po.District || po.Block || po.Name;
            const sanitized = sanitizeResolvedLocation({
              country: 'India',
              state: rawState,
              city: rawCity,
            });
            setBillingAddress((prev) => ({
              ...prev,
              country: sanitized.country,
              state: sanitized.state,
              city: sanitized.city,
            }));
          }
        })
        .catch(() => {});
    }
  };

  const handleAuthZipChange = (newZip: string) => {
    setAuthZipCode(newZip);
    const match = lookupLocationByZipCode(newZip);
    if (match) {
      const sanitized = sanitizeResolvedLocation(match);
      setAuthCountry(sanitized.country);
      setAuthState(sanitized.state);
      setAuthCity(sanitized.city);
    } else if (/^\d{6}$/.test(newZip.trim())) {
      fetch(`https://api.postalpincode.in/pincode/${newZip.trim()}`)
        .then((res) => res.json())
        .then((data) => {
          if (Array.isArray(data) && data[0]?.Status === 'Success' && data[0]?.PostOffice?.length > 0) {
            const po = data[0].PostOffice[0];
            const rawState = po.State;
            const rawCity = po.District || po.Block || po.Name;
            const sanitized = sanitizeResolvedLocation({
              country: 'India',
              state: rawState,
              city: rawCity,
            });
            setAuthCountry(sanitized.country);
            setAuthState(sanitized.state);
            setAuthCity(sanitized.city);
          }
        })
        .catch(() => {});
    }
  };

  const handleBillingCountryChange = (newCountry: string) => {
    const states = Object.keys(LOCATION_DATA[newCountry] || LOCATION_DATA['Worldwide'] || {});
    const firstState = states[0] || 'Other State';
    const cities = LOCATION_DATA[newCountry]?.[firstState] || ['Other City'];
    const firstCity = cities[0] || 'Other City';
    setBillingAddress((prev) => ({
      ...prev,
      country: newCountry,
      state: firstState,
      city: firstCity,
    }));
  };

  const handleBillingStateChange = (newState: string) => {
    const cities = LOCATION_DATA[billingAddress.country]?.[newState] || ['Other City'];
    const firstCity = cities[0] || 'Other City';
    setBillingAddress((prev) => ({
      ...prev,
      state: newState,
      city: firstCity,
    }));
  };

  const [deliveryNotes, setDeliveryNotes] = useState(
    'Please pack with archival devotional seal and blessing incense.'
  );

  // Delivery & Payment State
  const [deliveryMethod, setDeliveryMethod] = useState<DeliveryMethod>('delhivery');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('card');
  const [savePaymentDetails, setSavePaymentDetails] = useState<boolean>(true);
  const [cardHolderName, setCardHolderName] = useState('');
  const [cardNumber, setCardNumber] = useState('•••• •••• •••• 1080');
  const [cardExpiry, setCardExpiry] = useState('08/28');
  const [cardCvc, setCardCvc] = useState('108');
  const [upiId, setUpiId] = useState('pilgrim@okhdfcbank');
  
  // Tax Receipt & Order State
  const [discountCode, setDiscountCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState(0);
  const [discountMessage, setDiscountMessage] = useState('');
  const [includeDonationReceipt, setIncludeDonationReceipt] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isOrderPlaced, setIsOrderPlaced] = useState(false);
  const [placedOrder, setPlacedOrder] = useState<{ items: { id: string; title: string; qty: number; price: number }[]; total: number; reference?: string } | null>(null);
  const [orderId, setOrderId] = useState('');
  const [orderDate, setOrderDate] = useState('');
  const [isHeaderVisible, setIsHeaderVisible] = useState(true);

  // Sync with navbar visibility and scroll direction
  useEffect(() => {
    const handleNavVisibility = (e: Event) => {
      const customEvent = e as CustomEvent<{ isVisible?: boolean }>;
      if (customEvent.detail && typeof customEvent.detail.isVisible === 'boolean') {
        setIsHeaderVisible(customEvent.detail.isVisible);
      }
    };

    let lastScrollY = window.scrollY;
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY <= 50) {
        setIsHeaderVisible(true);
      } else {
        if (currentScrollY < lastScrollY - 6) {
          setIsHeaderVisible(true);
        } else if (currentScrollY > lastScrollY + 6) {
          setIsHeaderVisible(false);
        }
      }
      lastScrollY = currentScrollY;
    };

    window.addEventListener('jivadaya_navbar_visibility', handleNavVisibility);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('jivadaya_navbar_visibility', handleNavVisibility);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Calculations (Selected items calculations; unselected items remain in cart saved for later)
  const selectedItems = cartItems.filter((item) => item.selected !== false);
  const unselectedItems = cartItems.filter((item) => item.selected === false);
  const subtotal = selectedItems.reduce((acc, item) => acc + item.book.price * item.quantity, 0);
  const delhiveryShippingRate = 13.914; // Exactly ₹ 1,182.70 in INR conversion
  const shippingFee = deliveryMethod === 'pickup' ? 0 : delhiveryShippingRate;
  const charitableDonation = includeDonationReceipt ? 10 / 85 : 0; // ₹10 in INR
  const grandTotal = Math.max(0, subtotal - appliedDiscount) + shippingFee + (subtotal > 0 ? charitableDonation : 0);
  const totalItemCount = selectedItems.reduce((acc, item) => acc + item.quantity, 0);
  const allSelected = cartItems.length > 0 && selectedItems.length === cartItems.length;

  const handleSelectAllToggle = () => {
    playPageTurnSound();
    if (onToggleSelectAll) {
      onToggleSelectAll(!allSelected);
    }
  };

  const steps: {
    id: CheckoutStep;
    label: string;
    number: number;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: 'summary', label: 'Order', number: 1, icon: ShoppingBag },
    { id: 'address', label: 'Address', number: 2, icon: MapPin },
    { id: 'delivery', label: 'Delivery Details', number: 3, icon: Truck },
    { id: 'payment', label: 'Payment', number: 4, icon: CreditCard },
  ];

  const getStepIndex = (step: CheckoutStep) => steps.findIndex((s) => s.id === step);

  const handleGoToStep = (step: CheckoutStep) => {
    playPageTurnSound();
    setCurrentStep(step);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Clear a field's error as soon as the customer edits it
  useEffect(() => { setStepErrors((p) => (Object.keys(p).length ? {} : p)); }, [yourDetails, deliveryAddress, orderingFor]);
  useEffect(() => { setAuthErrors((p) => (p.email ? { ...p, email: '' } : p)); }, [authEmail]);
  useEffect(() => { setAuthErrors((p) => (p.password ? { ...p, password: '' } : p)); }, [authPassword]);

  /** Checks the contact + address details; returns a map of field -> message (empty when all good). */
  const checkAddressStep = () => {
    const errs: Record<string, string> = {};
    if (!isLoggedIn) errs.login = 'Please log in or sign up (with email verification) to place your order.';
    const n = validateName(yourDetails.name); if (n) errs.name = n;
    const em = validateEmail(yourDetails.email); if (em) errs.email = em;
    const ph = validatePhone(yourDetails.phone); if (ph) errs.phone = ph;
    if (orderingFor === 'someone_else') {
      const rn = validateName(deliveryAddress.recipientName); if (rn) errs.recipientName = 'Recipient: ' + rn;
      const rp = validatePhone(deliveryAddress.recipientPhone); if (rp) errs.recipientPhone = 'Recipient: ' + rp;
      if (deliveryAddress.recipientEmail.trim()) {
        const re = validateEmail(deliveryAddress.recipientEmail); if (re) errs.recipientEmail = 'Recipient: ' + re;
      }
    }
    const st = validateRequired(deliveryAddress.streetAddress, 'your street address'); if (st) errs.street = st;
    const ci = validateRequired(deliveryAddress.city, 'your city'); if (ci) errs.city = ci;
    const sa = validateRequired(deliveryAddress.state, 'your state'); if (sa) errs.state = sa;
    const pn = validatePin(deliveryAddress.zipCode, deliveryAddress.country || 'India'); if (pn) errs.zip = pn;
    return errs;
  };

  const handleNextStep = () => {
    if (currentStep === 'address') {
      const errs = checkAddressStep();
      setStepErrors(errs);
      if (Object.keys(errs).length > 0) {
        playPageTurnSound();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
    }
    playPageTurnSound();
    if (currentStep === 'summary') setCurrentStep('address');
    else if (currentStep === 'address') setCurrentStep('delivery');
    else if (currentStep === 'delivery') setCurrentStep('payment');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePrevStep = () => {
    playPageTurnSound();
    if (currentStep === 'payment') setCurrentStep('delivery');
    else if (currentStep === 'delivery') setCurrentStep('address');
    else if (currentStep === 'address') setCurrentStep('summary');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCheckoutNow = async (e?: React.SyntheticEvent) => {
    if (e) e.preventDefault();
    if (isSubmitting || selectedItems.length === 0) return;

    const guardErrs = checkAddressStep();
    if (Object.keys(guardErrs).length > 0) {
      setStepErrors(guardErrs);
      setCurrentStep('address');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    playSingingBowlSound();
    setIsSubmitting(true);

    // Snapshot the order BEFORE the cart is touched, so the confirmation always shows what was bought.
    const items = selectedItems.map((i) => ({
      id: i.book.id,
      title: i.book.title,
      qty: i.quantity,
      price: i.book.price,
    }));
    const total = grandTotal;
    const generatedId = `JVD-${Math.floor(100000 + Math.random() * 900000)}`;
    const recipient = orderingFor === 'myself' ? yourDetails.name : (deliveryAddress.recipientName || yourDetails.name);

    // Record the order in the admin inbox (never blocks or fails the customer's order)
    const sent = await submitForm('order', {
      name: yourDetails.name,
      email: yourDetails.email,
      phone: yourDetails.phone,
      subject: `Book order ${generatedId} - ${formatUsd(total)}`,
      message: items.map((i) => `${i.qty} x ${i.title} (${formatUsd(i.price)})`).join('\n'),
      orderReference: generatedId,
      paymentMethod,
      recipient,
      address: `${deliveryAddress.streetAddress}, ${deliveryAddress.city}, ${deliveryAddress.state} ${deliveryAddress.zipCode}, ${deliveryAddress.country}`,
      total: formatUsd(total),
    });

    setOrderId(generatedId);
    setOrderDate(
      new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
    );
    setPlacedOrder({ items, total, reference: sent.reference });
    // Remove only the books that were purchased; anything saved for later stays in the cart
    onOrderPlaced?.(items.map((i) => i.id));
    setIsSubmitting(false);
    setIsOrderPlaced(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFinishAndReturn = () => {
    playPageTurnSound();
    setIsOrderPlaced(false);
    setPlacedOrder(null);
    setCurrentStep('address');
    onBackToShop();
  };
  // ORDER SUCCESS CONFIRMATION VIEW
  if (isOrderPlaced) {
    return (
      <div className="min-h-screen bg-[#FFFDF9] text-stone-900 pt-24 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto space-y-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="p-8 sm:p-12 rounded-3xl bg-white border border-amber-200 shadow-2xl space-y-8 text-center relative overflow-hidden"
          >
            {/* Ambient gold glow */}
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-amber-400/20 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-orange-400/20 rounded-full blur-3xl pointer-events-none" />

            <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-amber-500 via-[#E17726] to-amber-600 text-white flex items-center justify-center mx-auto shadow-xl ring-8 ring-amber-100 animate-bounce">
              <CheckCircle2 className="w-10 h-10 stroke-[2.5]" />
            </div>

            <div className="space-y-3">
              <span className="font-cinzel text-[14px] uppercase tracking-widest text-[#E17726] font-bold block">
                Devotional Order Confirmed • Jai Sri Krishna
              </span>
              <h1 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900 leading-tight">
                Thank You, {orderingFor === 'myself' ? yourDetails.name : (deliveryAddress.recipientName || yourDetails.name)}!
              </h1>
              <p className="text-[15px] text-stone-600 max-w-lg mx-auto leading-relaxed">
                Your sacred literature order has been received with deep reverence. An authentic archival parcel is being prepared with spiritual care at our sacred store.
              </p>
            </div>

            {/* Order Details Card */}
            <div className="p-6 rounded-2xl bg-amber-50/80 border border-amber-200/80 text-left grid grid-cols-1 sm:grid-cols-2 gap-4 text-[14px]">
              <div>
                <span className="text-stone-500 block">Sacred Order Reference</span>
                <span className="font-mono font-bold text-stone-900 text-[15px] tracking-wider">{orderId}</span>
              </div>
              <div>
                <span className="text-stone-500 block">Order Date</span>
                <span className="font-bold text-stone-900 text-[15px]">{orderDate}</span>
              </div>
              <div>
                <span className="text-stone-500 block">Payment Method</span>
                <span className="font-bold text-stone-900 uppercase">
                  {paymentMethod === 'card' ? 'Credit/Debit Card (Razorpay)' : paymentMethod === 'upi' ? 'UPI (CCAvenue)' : paymentMethod === 'emi' ? 'EMI (Razorpay)' : paymentMethod === 'netbanking' ? 'Netbanking (Razorpay)' : paymentMethod.toUpperCase()} (Verified)
                </span>
              </div>
              <div>
                <span className="text-stone-500 block">Total Amount Paid</span>
                <span className="font-serif font-bold text-[#E17726] text-[17px]">
                  {formatUsd(placedOrder?.total ?? grandTotal)}
                </span>
              </div>
              {placedOrder && placedOrder.items.length > 0 && (
                <div className="sm:col-span-2 pt-2 border-t border-amber-200/60">
                  <span className="text-stone-500 block mb-1">Books in this order</span>
                  <ul className="space-y-1">
                    {placedOrder.items.map((i) => (
                      <li key={i.id} className="flex items-start justify-between gap-4 text-stone-800">
                        <span className="font-medium">{i.title} <span className="text-stone-500">x {i.qty}</span></span>
                        <span className="font-semibold whitespace-nowrap">{formatUsd(i.price * i.qty)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              <div className="sm:col-span-2 pt-2 border-t border-amber-200/60">
                <span className="text-stone-500 block">Shipping Destination:</span>
                <p className="font-medium text-stone-800 mt-0.5">
                  {deliveryAddress.streetAddress}, {deliveryAddress.city}, {deliveryAddress.state} {deliveryAddress.zipCode}, {deliveryAddress.country}
                </p>
                {orderingFor === 'someone_else' && (
                  <p className="text-[13px] text-[#E17726] font-semibold mt-1">
                    Recipient: {deliveryAddress.recipientName} ({deliveryAddress.recipientPhone || 'No phone provided'}) • Sent by {yourDetails.name}
                  </p>
                )}
                {!billingSameAsDelivery && (
                  <div className="mt-2 pt-2 border-t border-amber-200/50 text-[13px] text-stone-600">
                    <span className="font-bold text-stone-700 block">Billing Destination:</span>
                    <p>{billingAddress.fullName}{billingAddress.companyName ? ` (${billingAddress.companyName})` : ''} • {billingAddress.streetAddress}, {billingAddress.city}, {billingAddress.state} {billingAddress.zipCode}, {billingAddress.country}</p>
                    {billingAddress.vatNumber && (
                      <p className="text-stone-500 font-mono text-[12px] mt-0.5">VAT / GST: {billingAddress.vatNumber}</p>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Sacred Purport Quote */}
            <div className="p-5 rounded-2xl bg-[#181210] text-amber-100 border border-amber-400/30 text-[14px] font-serif italic leading-relaxed text-center">
              "The distribution of transcendental knowledge is the highest welfare activity for all living entities."
              <span className="block not-italic font-cinzel text-[12px] text-amber-400 mt-1 uppercase font-bold">
                — Sri Chaitanya Charitamrita
              </span>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
              <button
                type="button"
                onClick={handleFinishAndReturn}
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-[#E17726] via-amber-600 to-orange-700 text-white font-bold text-[14px] uppercase tracking-wider shadow-xl hover:shadow-orange-600/30 transition-all hover:scale-105 active:scale-95 cursor-pointer"
              >
                Return to Sacred Bookstore
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  // MAIN CHECKOUT VIEW
  return (
    <div className="min-h-screen bg-[#FFFDF9] text-stone-900 pt-24 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Navigation Bar with Back Button & Inline Step Breadcrumb (as in reference Image 2) */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-stone-200 pb-4">
          <div className="flex items-center flex-wrap gap-3.5 sm:gap-5">
            <button
              type="button"
              onClick={() => {
                playPageTurnSound();
                onBackToShop();
              }}
              className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-stone-100 hover:bg-[#FFF2E5] text-stone-800 hover:text-[#E17726] border border-stone-300 hover:border-[#E17726]/40 transition-all font-bold text-[14px] uppercase tracking-wider cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Continue Shopping</span>
            </button>

            {/* Subtle Divider */}
            <span className="hidden sm:inline-block w-px h-5 bg-stone-200" />

            {/* Compact Step Breadcrumb Stepper (Matching Image 2 Reference) */}
            <nav aria-label="Checkout Progress" className="flex items-center space-x-1.5 sm:space-x-2.5 text-[15px] sm:text-[17px] font-outfit">
              {steps.map((step, index) => {
                const isActive = currentStep === step.id;
                const isPast = getStepIndex(currentStep) > index;
                const isClickable = isPast || isActive;

                return (
                  <React.Fragment key={step.id}>
                    <button
                      type="button"
                      disabled={!isClickable}
                      onClick={() => handleGoToStep(step.id)}
                      className={`transition-colors flex items-center font-outfit ${
                        isActive
                          ? 'text-stone-950 font-bold border-b-2 border-[#E17726] pb-0.5'
                          : isPast
                          ? 'text-stone-700 hover:text-[#E17726] font-medium cursor-pointer'
                          : 'text-stone-400 font-normal cursor-default'
                      }`}
                    >
                      <span>{step.label}</span>
                    </button>

                    {index < steps.length - 1 && (
                      <span className="text-stone-300 text-[14px] sm:text-[15px] select-none font-sans px-0.5">
                        &gt;
                      </span>
                    )}
                  </React.Fragment>
                );
              })}
            </nav>
          </div>

          {/* Breadcrumb Trail */}
          <div className="hidden md:flex items-center space-x-2 text-[14px] text-stone-500 font-medium">
            <span className="cursor-pointer hover:text-[#E17726]" onClick={onBackToShop}>
              Sacred Bookstore
            </span>
            <span>/</span>
            <span className="text-[#E17726] font-bold">Express Checkout</span>
          </div>
        </div>

        {/* 2-Column Responsive Checkout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-1">
          
          {/* ========================================================================= */}
          {/* LEFT COLUMN: Multi-Step Content Panels (7 cols) */}
          {/* ========================================================================= */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* STEP 1: ORDER SUMMARY PANEL */}
            {currentStep === 'summary' && (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="space-y-6"
              >
                <div className="uiverse-summary-card text-stone-900 border border-stone-100" style={{ overflow: 'visible' }}>
                  <div className="uiverse-summary-title" style={{ borderTopLeftRadius: 26, borderTopRightRadius: 26, justifyContent: 'space-between', paddingRight: 16 }}>
                    <span>SACRED ITEMS IN BAG ({totalItemCount})</span>

                    {/* Currency Selector */}
                    <div className="flex items-center space-x-2 text-[14px] normal-case tracking-normal">
                      <span className="text-stone-500 font-medium hidden sm:inline">Currency:</span>
                      <select
                        value={currency}
                        onChange={(e) => onChangeCurrency(e.target.value)}
                        className="px-2.5 py-1 rounded-full bg-stone-100 border border-stone-300 text-[14px] font-bold text-stone-800 focus:outline-none focus:ring-1 focus:ring-[#E17726]"
                      >
                        <option value="USD">USD ($)</option>
                        <option value="INR">INR (₹)</option>
                        <option value="EUR">EUR (€)</option>
                        <option value="GBP">GBP (£)</option>
                      </select>
                    </div>
                  </div>
                  <div className="p-5 sm:p-6 space-y-6">

                  {/* Cart Items List */}
                  {cartItems.length === 0 ? (
                    <div className="text-center py-12 space-y-4">
                      <div className="w-16 h-16 rounded-full bg-amber-50 text-[#E17726] flex items-center justify-center mx-auto border border-amber-200">
                        <ShoppingBag className="w-8 h-8 opacity-60" />
                      </div>
                      <div className="space-y-1">
                        <h3 className="font-serif text-lg font-bold text-stone-900">
                          Your checkout bag is currently empty
                        </h3>
                        <p className="text-[14px] text-stone-500 max-w-sm mx-auto">
                          Please select literature from our sacred bookstore to proceed with checkout.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={onBackToShop}
                        className="px-6 py-2.5 rounded-full bg-[#E17726] text-white text-[14px] font-bold uppercase tracking-wider hover:bg-amber-600 transition-all cursor-pointer shadow-md"
                      >
                        Browse Sacred Bookstore
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {/* Select All / Selection Status Header Bar */}
                      <div className="flex items-center justify-between px-3.5 py-2.5 bg-amber-50/70 rounded-2xl border border-amber-200/80 text-[14px]">
                        <label className="flex items-center space-x-2.5 cursor-pointer select-none">
                          <button
                            type="button"
                            onClick={handleSelectAllToggle}
                            className={`w-5 h-5 rounded-md border flex items-center justify-center transition-all cursor-pointer ${
                              allSelected
                                ? 'bg-[#E17726] border-[#E17726] text-white shadow-xs'
                                : selectedItems.length > 0
                                ? 'bg-amber-100 border-[#E17726] text-[#E17726]'
                                : 'bg-white border-stone-300 hover:border-amber-400'
                            }`}
                            title={allSelected ? 'Deselect all items' : 'Select all items'}
                          >
                            {allSelected ? (
                              <Check className="w-3.5 h-3.5 stroke-[3]" />
                            ) : selectedItems.length > 0 ? (
                              <div className="w-2 h-2 rounded-xs bg-[#E17726]" />
                            ) : null}
                          </button>
                          <span className="font-semibold text-stone-800 text-[14px] sm:text-[15px]">
                            {allSelected ? 'All Items Selected' : 'Select All Items'}
                          </span>
                        </label>

                        <div className="text-[13px] font-semibold text-stone-600">
                          <span>
                            {selectedItems.length} of {cartItems.length} selected
                          </span>
                          {selectedItems.length < cartItems.length && (
                            <span className="text-amber-800 font-bold ml-1.5 hidden sm:inline">
                              ({cartItems.length - selectedItems.length} saved in cart)
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Items List with Corner Checkbox */}
                      {cartItems.map((item) => {
                        const isOnlyOne = item.quantity === 1;
                        const isSelected = item.selected !== false;

                        return (
                          <motion.div
                            key={item.book.id}
                            layout
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className={`p-4 rounded-2xl border transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 group relative ${
                              isSelected
                                ? 'bg-white border-stone-200 hover:border-amber-300 shadow-xs'
                                : 'bg-stone-50/80 border-stone-200 opacity-75 hover:opacity-100'
                            }`}
                          >
                            {/* Book Thumbnail, Corner Checkbox & Info */}
                            <div className="flex items-center space-x-3.5 flex-1 min-w-0">
                              {/* Corner Checkbox Selection Button */}
                              <button
                                type="button"
                                onClick={() => {
                                  playPageTurnSound();
                                  if (onToggleSelectItem) {
                                    onToggleSelectItem(item.book.id);
                                  }
                                }}
                                className={`w-5 h-5 rounded-md border flex-shrink-0 flex items-center justify-center transition-all cursor-pointer ${
                                  isSelected
                                    ? 'bg-[#E17726] border-[#E17726] text-white shadow-xs ring-2 ring-[#E17726]/20'
                                    : 'bg-white border-stone-300 hover:border-amber-400'
                                }`}
                                title={isSelected ? 'Uncheck to save in cart (exclude from order)' : 'Check to include in order'}
                              >
                                {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                              </button>

                              {/* Book Cover */}
                              <div
                                onClick={() => onOpenBookDetail && onOpenBookDetail(item.book.id)}
                                className="w-16 h-20 rounded-lg overflow-hidden bg-stone-900 border border-amber-400/40 shadow-xs flex-shrink-0 cursor-pointer hover:opacity-90 transition-opacity"
                                title="Click to view book details"
                              >
                                <img
                                  src={item.book.coverImage}
                                  alt={item.book.title}
                                  referrerPolicy="no-referrer"
                                  className="w-full h-full object-cover"
                                />
                              </div>

                              <div className="space-y-1 min-w-0 flex-1">
                                <div className="flex items-center space-x-2 flex-wrap gap-y-0.5">
                                  <span className="text-[12px] font-cinzel font-bold text-[#E17726] uppercase tracking-wider">
                                    {item.book.category}
                                  </span>
                                  {!isSelected && (
                                    <span className="text-[12px] font-bold text-amber-800 bg-amber-100/80 px-2 py-0.5 rounded-full border border-amber-200">
                                      Saved in Cart (Unselected)
                                    </span>
                                  )}
                                </div>
                                <h4
                                  onClick={() => onOpenBookDetail && onOpenBookDetail(item.book.id)}
                                  className={`text-[14px] sm:text-[15px] font-semibold leading-snug truncate cursor-pointer ${
                                    isSelected ? 'text-stone-800 hover:text-[#E17726]' : 'text-stone-600 hover:text-[#E17726]'
                                  }`}
                                >
                                  {item.book.title}
                                </h4>
                                <p className="text-[13px] text-stone-500 truncate">
                                  By {item.book.author}
                                </p>
                                <div className="flex items-center space-x-2 text-[13px] font-bold text-[#E17726]">
                                  <span>{formatUsd(item.book.price)} each</span>
                                  <span className="text-stone-300">•</span>
                                  <span className="text-stone-600 font-normal">{item.book.pages} Pages</span>
                                </div>

                                {item.dedicationName && (
                                  <p className="text-[12px] text-amber-800 italic flex items-center space-x-1 pt-0.5">
                                    <Gift className="w-3 h-3 text-[#E17726] flex-shrink-0" />
                                    <span className="truncate">Dedication: "{item.dedicationName}"</span>
                                  </p>
                                )}
                              </div>
                            </div>

                            {/* Quantity Controls & Line Item Total */}
                            <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto space-x-4 pt-2 sm:pt-0 border-t sm:border-t-0 border-stone-200">
                              
                              {/* + and - with dustbin icon when quantity is 1 */}
                              <div className="flex items-center rounded-full bg-white border border-stone-300 shadow-2xs p-1">
                                {isOnlyOne ? (
                                  <button
                                    type="button"
                                    onClick={() => {
                                      playPageTurnSound();
                                      onRemoveItem(item.book.id);
                                    }}
                                    className="w-7 h-7 rounded-full bg-rose-50 hover:bg-rose-500 text-rose-600 hover:text-white flex items-center justify-center transition-all cursor-pointer hover:scale-105 active:scale-95"
                                    title="Remove item from bag"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                ) : (
                                  <button
                                    type="button"
                                    onClick={() => {
                                      playPageTurnSound();
                                      onUpdateQuantity(item.book.id, -1);
                                    }}
                                    className="w-7 h-7 rounded-full bg-stone-100 hover:bg-[#E17726] text-stone-600 hover:text-white flex items-center justify-center transition-all cursor-pointer hover:scale-105 active:scale-95"
                                    title="Decrease quantity (-)"
                                  >
                                    <Minus className="w-3.5 h-3.5" />
                                  </button>
                                )}

                                <span className="px-3 text-[14px] font-bold text-stone-900 min-w-[28px] text-center">
                                  {item.quantity}
                                </span>

                                <button
                                  type="button"
                                  onClick={() => {
                                    playPageTurnSound();
                                    onUpdateQuantity(item.book.id, 1);
                                  }}
                                  className="w-7 h-7 rounded-full bg-amber-100 hover:bg-[#E17726] text-[#E17726] hover:text-white flex items-center justify-center transition-all cursor-pointer hover:scale-105 active:scale-95"
                                  title="Add more quantity (+)"
                                >
                                  <Plus className="w-3.5 h-3.5" />
                                </button>
                              </div>

                              {/* Line Total */}
                              <div className="text-right min-w-[80px]">
                                <span className={`text-[14px] sm:text-[15px] font-bold whitespace-nowrap ${isSelected ? 'text-stone-800' : 'text-stone-500 line-through'}`}>
                                  {formatUsd(item.book.price * item.quantity)}
                                </span>
                              </div>
                            </div>
                          </motion.div>
                        );
                      })}
                    </div>
                  )}

                  {/* Empty Selection Warning */}
                  {cartItems.length > 0 && selectedItems.length === 0 && (
                    <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-[14px] flex items-center justify-between gap-3">
                      <div className="flex items-center space-x-2">
                        <ShoppingBag className="w-4 h-4 text-[#E17726] flex-shrink-0" />
                        <span>All items are currently unchecked. Please tick at least one item to proceed to address.</span>
                      </div>
                      <button
                        type="button"
                        onClick={handleSelectAllToggle}
                        className="px-3 py-1 rounded-full bg-[#E17726] text-white text-[14px] font-bold whitespace-nowrap hover:bg-amber-600 transition-colors cursor-pointer"
                      >
                        Select All
                      </button>
                    </div>
                  )}

                  {/* Step Action */}
                  {cartItems.length > 0 && (
                    <div className="pt-4 flex justify-end">
                      <button
                        type="button"
                        disabled={selectedItems.length === 0}
                        onClick={handleNextStep}
                        className={`group relative overflow-hidden px-8 py-3.5 rounded-full text-white text-[14px] sm:text-[15px] font-extrabold tracking-wider uppercase shadow-xl transition-all flex items-center space-x-2.5 cursor-pointer border ${
                          selectedItems.length > 0
                            ? 'bg-gradient-to-r from-amber-500 via-[#E17726] to-orange-600 shadow-orange-500/25 hover:shadow-2xl hover:shadow-orange-500/40 hover:scale-[1.02] active:scale-[0.98] border-amber-300/30'
                            : 'bg-stone-300 text-stone-500 border-stone-300 cursor-not-allowed shadow-none'
                        }`}
                      >
                        <span className="relative z-10">
                          {selectedItems.length > 0
                            ? `Continue to Address (${totalItemCount} ${totalItemCount === 1 ? 'item' : 'items'})`
                            : 'Select Items to Continue'}
                        </span>
                        <ArrowRight className="w-4 h-4 relative z-10 group-hover:translate-x-1 transition-transform" />
                        <span className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </button>
                    </div>
                  )}
                  </div>
                </div>
              </motion.div>
            )}

            {/* STEP 2: ADDRESS PANEL (Separated Distinct Boxes) */}
            {currentStep === 'address' && (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="space-y-6"
              >
                {/* BOX 1: YOUR DETAILS BOX (Matching Order Summary Card UI & Font) */}
                <div className="uiverse-summary-card text-stone-900 border border-stone-100">
                  <div className="uiverse-summary-title flex items-center justify-between px-5 sm:px-6">
                    <span className="tracking-wider">YOUR DETAILS</span>

                    {/* Right Corner: Login or Sign In buttons */}
                    <div className="flex items-center space-x-2">
                      {!isLoggedIn ? (
                        <div className="flex items-center space-x-2">
                          <button
                            type="button"
                            onClick={() => handleOpenAuthModal('login')}
                            className="inline-flex items-center space-x-1 px-3 py-1 rounded-full bg-[#E17726] hover:bg-[#c35b18] text-white text-[13px] font-bold shadow-xs hover:shadow transition-all cursor-pointer group active:scale-95"
                          >
                            <LogIn className="w-3 h-3 text-white/90" />
                            <span>Login</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => handleOpenAuthModal('signin')}
                            className="inline-flex items-center space-x-1 px-3 py-1 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-700 border border-stone-200 text-[13px] font-semibold transition-all cursor-pointer active:scale-95"
                          >
                            <UserPlus className="w-3 h-3 text-[#E17726]" />
                            <span>Sign In</span>
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center space-x-2">
                          <span className="inline-flex items-center space-x-1 text-[12px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                            <CheckCircle2 className="w-2.5 h-2.5 text-emerald-600" />
                            <span>Logged In</span>
                          </span>
                          <button
                            type="button"
                            onClick={() => setIsEditingDetails(!isEditingDetails)}
                            className="text-[13px] font-semibold text-[#E17726] hover:underline cursor-pointer"
                          >
                            {isEditingDetails ? 'Lock' : 'Edit'}
                          </button>
                          <button
                            type="button"
                            onClick={handleLogout}
                            className="text-[13px] text-stone-400 hover:text-rose-600 font-medium cursor-pointer"
                          >
                            Sign out
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="p-5 sm:p-6 space-y-4">
                    {/* Logged in Welcome Banner */}
                    {isLoggedIn && !isEditingDetails ? (
                      <motion.div
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="p-4 rounded-2xl bg-gradient-to-r from-amber-50/90 via-orange-50/50 to-stone-50 border border-amber-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-2xs"
                      >
                        <div className="flex items-center space-x-3.5">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#E17726] to-amber-500 text-white font-bold text-[15px] flex items-center justify-center shadow-xs flex-shrink-0">
                            {yourDetails.name ? yourDetails.name.slice(0, 2).toUpperCase() : 'PD'}
                          </div>
                          <div>
                            <div className="flex items-center space-x-2">
                              <h4 className="font-bold text-[15px] text-stone-900">
                                {yourDetails.name || ''}
                              </h4>
                              <span className="text-[12px] font-semibold text-emerald-700 bg-emerald-100/80 px-2 py-0.5 rounded-full">
                                Verified Account
                              </span>
                            </div>
                            <p className="text-[14px] text-stone-600 flex items-center space-x-2 pt-0.5">
                              <span>{yourDetails.email || ''}</span>
                              <span className="text-stone-300">•</span>
                              <span>{yourDetails.phone || ''}</span>
                            </p>
                          </div>
                        </div>
                        <div className="text-left sm:text-right text-[13px] text-amber-900/80 bg-white/80 sm:bg-transparent p-2 sm:p-0 rounded-xl sm:rounded-none border sm:border-0 border-amber-200/60">
                          <span className="font-bold text-emerald-800 block">✓ Details auto-filled</span>
                          <span className="text-stone-500">Select recipient option below</span>
                        </div>
                      </motion.div>
                    ) : (
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        {/* Your name */}
                        <div className="space-y-1.5">
                          <label className="text-[13px] font-semibold text-[#8b8e98] tracking-wide block">
                            Your name *
                          </label>
                          <input
                            type="text"
                            required
                            value={yourDetails.name}
                            onChange={(e) => setYourDetails((prev) => ({ ...prev, name: e.target.value }))}
                            placeholder="Full name"
                            className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-[14px] sm:text-[15px] text-stone-900 bg-white placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[#E17726]/30 focus:border-[#E17726] shadow-xs transition-all font-sans"
                          />
<FieldErr m={stepErrors.name} />
                        </div>

                        {/* Your email id */}
                        <div className="space-y-1.5">
                          <label className="text-[13px] font-semibold text-[#8b8e98] tracking-wide block">
                            Your email id *
                          </label>
                          <input
                            type="email"
                            required
                            value={yourDetails.email}
                            onChange={(e) => setYourDetails((prev) => ({ ...prev, email: e.target.value }))}
                            placeholder="e.g. waltmymusic@gmail.com"
                            className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-[14px] sm:text-[15px] text-stone-900 bg-white placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[#E17726]/30 focus:border-[#E17726] shadow-xs transition-all font-sans"
                          />
<FieldErr m={stepErrors.email} />
                        </div>

                        {/* Your number */}
                        <div className="space-y-1.5">
                          <label className="text-[13px] font-semibold text-[#8b8e98] tracking-wide block">
                            Your number *
                          </label>
                          <input
                            type="tel"
                            required
                            value={yourDetails.phone}
                            onChange={(e) => setYourDetails((prev) => ({ ...prev, phone: e.target.value }))}
                            placeholder="10-digit mobile number"
                            className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-[14px] sm:text-[15px] text-stone-900 bg-white placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[#E17726]/30 focus:border-[#E17726] shadow-xs transition-all font-sans"
                          />
<FieldErr m={stepErrors.phone} />
                        </div>
                      </div>
                    )}

                    {!isLoggedIn && (
                      <div className="text-[13px] text-stone-500 bg-stone-50/80 p-2.5 rounded-xl border border-stone-150 flex items-center justify-between">
                        <span>💡 <strong className="text-stone-700">Quick Checkout:</strong> Click <strong className="text-stone-700">Login</strong> or <strong className="text-stone-700">Sign In</strong> above to skip typing purchaser details.</span>
                        <button
                          type="button"
                          onClick={() => handleOpenAuthModal('login')}
                          className="text-[#E17726] font-bold hover:underline cursor-pointer ml-2 flex-shrink-0"
                        >
                          Login Now →
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* BOX 2: DELIVERY ADDRESS BOX (Matching Order Summary Card UI & Font) */}
                <div className="uiverse-summary-card text-stone-900 border border-stone-100">
                  <div className="uiverse-summary-title flex items-center justify-between px-5 sm:px-6">
                    <span className="tracking-wider">DELIVERY ADDRESS</span>
                    <span className="text-[12px] text-stone-400 font-semibold uppercase tracking-wider">
                      DESTINATION &amp; RECIPIENT
                    </span>
                  </div>

                  <div className="p-5 sm:p-6 space-y-5">
                    {/* Recipient Selection */}
                    <div className="space-y-2.5">
                      <span className="text-[12px] font-bold text-[#8b8e98] uppercase tracking-wider block">
                        DELIVERY RECIPIENT
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {/* Checkbox: I'm ordering for myself */}
                        <label
                          onClick={() => {
                            setOrderingFor('myself');
                            setBillingSameAsDelivery(true);
                            setYourDetails((prev) => ({
                              name: prev.name || '',
                              email: prev.email || '',
                              phone: prev.phone || '',
                            }));
                            setBillingAddress((prev) => ({
                              ...prev,
                              fullName: yourDetails.name || prev.fullName || '',
                              email: yourDetails.email || prev.email || '',
                              phone: yourDetails.phone || prev.phone || '',
                            }));
                          }}
                          className={`p-3.5 rounded-xl border transition-all cursor-pointer flex items-center space-x-3 select-none ${
                            orderingFor === 'myself'
                              ? 'bg-amber-50/70 border-[#E17726] ring-1 ring-[#E17726] shadow-2xs'
                              : 'bg-white border-stone-200 hover:bg-stone-50'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={orderingFor === 'myself'}
                            onChange={() => {}}
                            className="w-4 h-4 rounded text-[#E17726] focus:ring-[#E17726] accent-[#E17726] cursor-pointer"
                          />
                          <div>
                            <span className="text-[14px] font-bold text-stone-900 block">
                              I'm ordering for myself
                            </span>
                            <span className="text-[13px] text-stone-500">
                              Autofills your details as primary recipient
                            </span>
                          </div>
                        </label>

                        {/* Checkbox: I'm ordering for someone else */}
                        <label
                          onClick={() => {
                            setOrderingFor('someone_else');
                            setBillingSameAsDelivery(false);
                            setBillingAddress((prev) => ({
                              ...prev,
                              fullName: yourDetails.name || prev.fullName || '',
                              email: yourDetails.email || prev.email || '',
                              phone: yourDetails.phone || prev.phone || '',
                            }));
                          }}
                          className={`p-3.5 rounded-xl border transition-all cursor-pointer flex items-center space-x-3 select-none ${
                            orderingFor === 'someone_else'
                              ? 'bg-amber-50/70 border-[#E17726] ring-1 ring-[#E17726] shadow-2xs'
                              : 'bg-white border-stone-200 hover:bg-stone-50'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={orderingFor === 'someone_else'}
                            onChange={() => {}}
                            className="w-4 h-4 rounded text-[#E17726] focus:ring-[#E17726] accent-[#E17726] cursor-pointer"
                          />
                          <div>
                            <span className="text-[14px] font-bold text-stone-900 block">
                              I'm ordering for someone else
                            </span>
                            <span className="text-[13px] text-stone-500">
                              Enter recipient name, contact &amp; delivery address
                            </span>
                          </div>
                        </label>
                      </div>

                      {/* Small Saved ID & Address Selector Dropdown */}
                      <div className="pt-2 space-y-2">
                        <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                          <label className="text-[13px] font-semibold text-[#8b8e98] tracking-wide flex items-center space-x-1 flex-shrink-0">
                            <KeyRound className="w-3 h-3 text-[#E17726]" />
                            <span>Saved Login ID &amp; Address:</span>
                          </label>
                          <div className="flex items-center gap-1.5 flex-1 max-w-xl">
                            <select
                              value={selectedAddressId}
                              onChange={(e) => handleSelectSavedAddress(e.target.value)}
                              className="w-full px-3 py-2 rounded-xl border border-stone-200 bg-white text-[14px] font-semibold text-stone-900 focus:outline-none focus:ring-2 focus:ring-[#E17726]/30 focus:border-[#E17726] cursor-pointer shadow-xs transition-all font-sans"
                            >
                              <optgroup label="✨ Logged-in Accounts & Saved Profiles">
                                {savedProfiles.map((p) => (
                                  <option key={p.id} value={p.id}>
                                    👤 {p.name} ({p.email}) — {p.profileName}
                                  </option>
                                ))}
                              </optgroup>
                              <optgroup label="➕ Multi-Account & Deletion Actions">
                                <option value="+new_login">
                                  + Log in with another account / New ID...
                                </option>
                                <option value="+manage_logins">
                                  🗑️ Delete / Manage Saved Login IDs ({savedProfiles.length})...
                                </option>
                              </optgroup>
                            </select>

                            {/* Quick Delete Active Selected Login ID */}
                            {selectedAddressId && savedProfiles.some((p) => p.id === selectedAddressId) && (
                              <button
                                type="button"
                                onClick={() => handleDeleteProfile(selectedAddressId)}
                                title="Delete this selected Login ID"
                                className="inline-flex items-center space-x-1 px-2.5 py-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 text-[14px] font-semibold shadow-2xs transition-all cursor-pointer flex-shrink-0"
                              >
                                <Trash2 className="w-3.5 h-3.5 text-red-500" />
                                <span className="hidden sm:inline">Delete ID</span>
                              </button>
                            )}

                            {/* Manage / Delete All Saved IDs */}
                            <button
                              type="button"
                              onClick={() => setShowManageLoginsModal(true)}
                              title="Manage and delete saved Login IDs"
                              className="inline-flex items-center space-x-1 px-2.5 py-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 border border-stone-200 text-[14px] font-semibold shadow-2xs transition-all cursor-pointer flex-shrink-0"
                            >
                              <Trash2 className="w-3.5 h-3.5 text-stone-500" />
                              <span>Manage</span>
                            </button>
                          </div>
                        </div>

                        {/* Instant Autofill Feedback Notification */}
                        {profileAutofillToast && (
                          <motion.div
                            initial={{ opacity: 0, y: -4 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="p-2.5 rounded-xl bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-300/80 flex items-center justify-between text-[14px] text-emerald-900 shadow-2xs"
                          >
                            <div className="flex items-center space-x-2 font-medium">
                              <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                              <span>{profileAutofillToast}</span>
                            </div>
                            <span className="text-[12px] uppercase font-bold bg-emerald-600 text-white px-2 py-0.5 rounded-md">
                              Autofilled
                            </span>
                          </motion.div>
                        )}
                      </div>
                    </div>

                    {/* Delivery Address Details */}
                    <div className="pt-2 border-t border-stone-100 space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {/* IF ORDERING FOR SOMEONE ELSE: SHOW RECIPIENT CONTACT FIELDS */}
                        {orderingFor === 'someone_else' && (
                          <>
                            <div className="space-y-1.5">
                              <label className="text-[13px] font-semibold text-[#8b8e98] tracking-wide block">
                                Recipient Name *
                              </label>
                              <input
                                type="text"
                                required
                                value={deliveryAddress.recipientName}
                                onChange={(e) => setDeliveryAddress((prev) => ({ ...prev, recipientName: e.target.value }))}
                                placeholder="e.g. Radhanath Das"
                                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-[14px] sm:text-[15px] text-stone-900 bg-white placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[#E17726]/30 focus:border-[#E17726] shadow-xs transition-all font-sans"
                              />
                            </div>

                            <div className="space-y-1.5">
                              <label className="text-[13px] font-semibold text-[#8b8e98] tracking-wide block">
                                Recipient Email id *
                              </label>
                              <input
                                type="email"
                                required
                                value={deliveryAddress.recipientEmail}
                                onChange={(e) => setDeliveryAddress((prev) => ({ ...prev, recipientEmail: e.target.value }))}
                                placeholder="e.g. devotee.friend@vedicwisdom.org"
                                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-[14px] sm:text-[15px] text-stone-900 bg-white placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[#E17726]/30 focus:border-[#E17726] shadow-xs transition-all font-sans"
                              />
                            </div>

                            <div className="space-y-1.5 sm:col-span-2">
                              <label className="text-[13px] font-semibold text-[#8b8e98] tracking-wide block">
                                Recipient Phone Number *
                              </label>
                              <input
                                type="tel"
                                required
                                value={deliveryAddress.recipientPhone}
                                onChange={(e) => setDeliveryAddress((prev) => ({ ...prev, recipientPhone: e.target.value }))}
                                placeholder="10-digit mobile number"
                                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-[14px] sm:text-[15px] text-stone-900 bg-white placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[#E17726]/30 focus:border-[#E17726] shadow-xs transition-all font-sans"
                              />
                            </div>
                          </>
                        )}

                        {/* STREET ADDRESS WITH GOOGLE MAPS OPTION IN FRONT */}
                        <div className="sm:col-span-2 space-y-1.5">
                          <div className="flex items-center justify-between">
                            <label className="text-[13px] font-semibold text-[#8b8e98] tracking-wide block">
                              Street address *
                            </label>

                            {/* IN FRONT OF STREET ADDRESS: GOOGLE MAPS OPTION BUTTON */}
                            <button
                              type="button"
                              onClick={handleOpenGoogleMaps}
                              className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-lg bg-gradient-to-r from-emerald-50 to-teal-50 hover:from-emerald-100 hover:to-teal-100 text-emerald-900 border border-emerald-300/80 text-[13px] font-bold shadow-2xs hover:shadow-xs transition-all cursor-pointer group active:scale-95"
                              title="Click to auto-fill address from Google Maps or GPS"
                            >
                              <div className="w-3.5 h-3.5 rounded-full bg-white shadow-2xs flex items-center justify-center">
                                <Compass className="w-2 h-2 text-rose-500 group-hover:rotate-45 transition-transform" />
                              </div>
                              <span className="text-[13px] font-bold">Google Maps</span>
                              <span className="text-[11px] bg-emerald-600 text-white font-extrabold px-1.5 py-0.5 rounded uppercase tracking-wider">
                                Auto-Fill
                              </span>
                            </button>
                          </div>

                          <div className="relative">
                            <input
                              type="text"
                              required
                              value={deliveryAddress.streetAddress}
                              onChange={(e) => setDeliveryAddress((prev) => ({ ...prev, streetAddress: e.target.value }))}
                              placeholder="House / Flat No., Street, Temple Road"
                              className="w-full pl-3.5 pr-20 py-2.5 rounded-xl border border-stone-200 text-[14px] sm:text-[15px] text-stone-900 bg-white placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[#E17726]/30 focus:border-[#E17726] shadow-xs transition-all font-sans"
                            />
                            <button
                              type="button"
                              onClick={handleOpenGoogleMaps}
                              className="absolute right-1.5 top-1/2 -translate-y-1/2 px-2.5 py-1 rounded-lg bg-stone-100 hover:bg-emerald-50 text-stone-700 hover:text-emerald-800 text-[12px] font-semibold transition-all border border-stone-200 cursor-pointer flex items-center space-x-1"
                            >
                              <MapPin className="w-2.5 h-2.5 text-rose-500" />
                              <span>Locate</span>
                            </button>
                          </div>

                          {/* Autofill Success Notification */}
                          {mapsAutofillSuccess && (
                            <motion.div
                              initial={{ opacity: 0, y: -4 }}
                              animate={{ opacity: 1, y: 0 }}
                              className="p-2 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-[13px] font-semibold flex items-center space-x-1.5"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                              <span>{mapsAutofillSuccess}</span>
                            </motion.div>
                          )}
                        </div>

                        {/* COUNTRY */}
                        <div className="space-y-1.5">
                          <label className="text-[13px] font-semibold text-[#8b8e98] tracking-wide block">Country *</label>
                          <select
                            value={deliveryAddress.country}
                            onChange={(e) => handleDeliveryCountryChange(e.target.value)}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-[14px] sm:text-[15px] text-stone-900 bg-white focus:outline-none focus:ring-2 focus:ring-[#E17726]/30 focus:border-[#E17726] shadow-xs transition-all cursor-pointer font-sans"
                          >
                            {Array.from(new Set([...Object.keys(LOCATION_DATA), ...(deliveryAddress.country ? [deliveryAddress.country] : [])])).map((c) => (
                              <option key={c} value={c}>{c}</option>
                            ))}
                          </select>
                        </div>

                        {/* STATE */}
                        <div className="space-y-1.5">
                          <label className="text-[13px] font-semibold text-[#8b8e98] tracking-wide block">State *</label>
                          <select
                            value={deliveryAddress.state}
                            onChange={(e) => handleDeliveryStateChange(e.target.value)}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-[14px] sm:text-[15px] text-stone-900 bg-white focus:outline-none focus:ring-2 focus:ring-[#E17726]/30 focus:border-[#E17726] shadow-xs transition-all cursor-pointer font-sans"
                          >
                            {Array.from(new Set([
                              ...(Object.keys(LOCATION_DATA[deliveryAddress.country] || LOCATION_DATA['Worldwide'] || {})),
                              ...(deliveryAddress.state ? [deliveryAddress.state] : [])
                            ])).map((st) => (
                              <option key={st} value={st}>{st}</option>
                            ))}
                          </select>
                        </div>

                        {/* ZIP CODE */}
                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between">
                            <label className="text-[13px] font-semibold text-[#8b8e98] tracking-wide block">Zip code *</label>
                            <span className="text-[12px] text-[#E17726] font-semibold flex items-center space-x-0.5">
                              <Sparkles className="w-2.5 h-2.5 inline" />
                              <span>Auto-fills Country, State &amp; City</span>
                            </span>
                          </div>
                          <input
                            type="text"
                            required
                            value={deliveryAddress.zipCode}
                            onChange={(e) => handleDeliveryZipChange(e.target.value)}
                            placeholder="e.g. 411043 or 281121"
                            className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-[14px] sm:text-[15px] text-stone-900 bg-white placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[#E17726]/30 focus:border-[#E17726] shadow-xs transition-all font-sans"
                          />
                        </div>

                        {/* CITY */}
                        <div className="space-y-1.5">
                          <label className="text-[13px] font-semibold text-[#8b8e98] tracking-wide block">City *</label>
                          <select
                            value={deliveryAddress.city}
                            onChange={(e) => setDeliveryAddress((prev) => ({ ...prev, city: e.target.value }))}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-[14px] sm:text-[15px] text-stone-900 bg-white focus:outline-none focus:ring-2 focus:ring-[#E17726]/30 focus:border-[#E17726] shadow-xs transition-all cursor-pointer font-sans"
                          >
                            {Array.from(new Set([
                              ...(LOCATION_DATA[deliveryAddress.country]?.[deliveryAddress.state] || ['Other City']),
                              ...(deliveryAddress.city ? [deliveryAddress.city] : [])
                            ])).map((ct) => (
                              <option key={ct} value={ct}>{ct}</option>
                            ))}
                          </select>
                        </div>

                        {/* ALTERNATE PH NO */}
                        <div className="sm:col-span-2 space-y-1.5">
                          <label className="text-[13px] font-semibold text-[#8b8e98] tracking-wide block">
                            Alternate ph no (Optional)
                          </label>
                          <input
                            type="tel"
                            value={deliveryAddress.alternatePhone}
                            onChange={(e) => setDeliveryAddress((prev) => ({ ...prev, alternatePhone: e.target.value }))}
                            placeholder="Alternate mobile number (optional)"
                            className="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-[14px] sm:text-[15px] text-stone-900 bg-white placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[#E17726]/30 focus:border-[#E17726] shadow-xs transition-all font-sans"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* STEP ACTIONS */}
                <div className="flex items-center justify-between pt-2">
                  <button
                    type="button"
                    onClick={handlePrevStep}
                    className="px-6 py-2.5 rounded-full border border-stone-300 text-stone-700 text-[14px] font-bold tracking-wider hover:bg-stone-100 transition-all flex items-center space-x-1.5 cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Back to Summary</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleNextStep}
                    className="group relative overflow-hidden px-8 py-3.5 rounded-full bg-gradient-to-r from-amber-500 via-[#E17726] to-orange-600 text-white text-[14px] sm:text-[15px] font-extrabold tracking-wider uppercase shadow-xl shadow-orange-500/25 hover:shadow-2xl hover:shadow-orange-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center space-x-2.5 cursor-pointer border border-amber-300/30"
                  >
                    <span className="relative z-10">Continue to Delivery Details</span>
                    <ArrowRight className="w-4 h-4 relative z-10 group-hover:translate-x-1 transition-transform" />
                    <span className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 3: DELIVERY DETAILS PANEL (With Distinct Boxes for Method, Address, Billing, and Special Notes) */}
            {currentStep === 'delivery' && (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="space-y-6"
              >
                {/* BOX 1: DELIVERY METHOD (same card effect as the Order Summary card) */}
                <div className="uiverse-summary-card text-stone-900 border border-stone-100" style={{ overflow: 'visible' }}>
                  <div className="uiverse-summary-title" style={{ borderTopLeftRadius: 26, borderTopRightRadius: 26 }}>
                    <span>DELIVERY METHOD</span>
                  </div>
                  <div className="p-5 sm:p-6 space-y-4">
                  <p className="text-[13px] text-stone-500">Choose your preferred sacred transit or pickup option</p>

                  <div className="space-y-3">
                    {/* Delhivery 19Kg plus */}
                    <div
                      onClick={() => setDeliveryMethod('delhivery')}
                      className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                        deliveryMethod === 'delhivery'
                          ? 'bg-amber-50/70 border-[#E17726] ring-1 ring-[#E17726]'
                          : 'bg-stone-50 border-stone-200 hover:bg-stone-100'
                      }`}
                    >
                      <div className="flex items-center space-x-3.5">
                        <input
                          type="radio"
                          name="deliveryMethod"
                          checked={deliveryMethod === 'delhivery'}
                          onChange={() => setDeliveryMethod('delhivery')}
                          className="w-4 h-4 text-[#E17726] focus:ring-[#E17726] cursor-pointer"
                        />
                        <div>
                          <span className="text-[14px] sm:text-[15px] font-semibold text-stone-800 block">
                            Delivery 19 kg plus
                          </span>
                          <span className="text-[13px] text-stone-500">
                            Standard surface parcel transit across India
                          </span>
                        </div>
                      </div>
                      <span className="text-[14px] sm:text-[15px] font-bold text-stone-800 whitespace-nowrap">
                        ₹ 1,182.70
                      </span>
                    </div>

                    {/* Self Pickup from Jivadaya Warehouse */}
                    <div
                      onClick={() => setDeliveryMethod('pickup')}
                      className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                        deliveryMethod === 'pickup'
                          ? 'bg-amber-50/70 border-[#E17726] ring-1 ring-[#E17726]'
                          : 'bg-stone-50 border-stone-200 hover:bg-stone-100'
                      }`}
                    >
                      <div className="flex items-center space-x-3.5">
                        <input
                          type="radio"
                          name="deliveryMethod"
                          checked={deliveryMethod === 'pickup'}
                          onChange={() => setDeliveryMethod('pickup')}
                          className="w-4 h-4 text-[#E17726] focus:ring-[#E17726] cursor-pointer"
                        />
                        <div>
                          <span className="text-[14px] sm:text-[15px] font-semibold text-stone-800 block">
                            Self Pickup from Jivadaya Warehouse
                          </span>
                          <span className="text-[13px] text-stone-500">
                            Collect order in person from Jivadaya central distribution centre
                          </span>
                        </div>
                      </div>
                      <span className="text-[14px] sm:text-[15px] font-bold text-emerald-600 whitespace-nowrap">
                        Free
                      </span>
                    </div>
                  </div>
                  </div>
                </div>

                {/* BOX 2: BILLING ADDRESS (same card effect as the Order Summary card) */}
                <div className="uiverse-summary-card text-stone-900 border border-stone-100" style={{ overflow: 'visible' }}>
                  <div className="uiverse-summary-title" style={{ borderTopLeftRadius: 26, borderTopRightRadius: 26 }}>
                    <span>BILLING ADDRESS</span>
                  </div>
                  <div className="p-5 sm:p-6 space-y-4">
                  <p className="text-[13px] text-stone-500">Invoice details and tax billing destination</p>

                  <div className="space-y-4">
                    {/* CONDITION 1: ONLY SHOW "Same as above delivery address" TOGGLE IF ORDERING FOR MYSELF */}
                    {orderingFor === 'myself' && (
                      <div className="flex items-center justify-between p-3.5 rounded-2xl bg-amber-50/60 border border-amber-200/80">
                        <div>
                          <span className="text-[14px] sm:text-[15px] font-semibold text-stone-800 block">
                            Same as above delivery address
                          </span>
                          <span className="text-[13px] text-stone-500">
                            {billingSameAsDelivery ? 'Using delivery address for billing invoice' : 'Specify custom billing destination'}
                          </span>
                        </div>
                        <button
                          type="button"
                          role="switch"
                          aria-checked={billingSameAsDelivery}
                          onClick={() => {
                            const nextVal = !billingSameAsDelivery;
                            setBillingSameAsDelivery(nextVal);
                            if (!nextVal) {
                              setBillingAddress((prev) => ({
                                ...prev,
                                fullName: yourDetails.name || prev.fullName || '',
                                email: yourDetails.email || prev.email || '',
                                phone: yourDetails.phone || prev.phone || '',
                              }));
                            }
                          }}
                          className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                            billingSameAsDelivery ? 'bg-[#E17726]' : 'bg-stone-300'
                          }`}
                        >
                          <span
                            aria-hidden="true"
                            className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-md ring-0 transition duration-200 ease-in-out ${
                              billingSameAsDelivery ? 'translate-x-5' : 'translate-x-0'
                            }`}
                          />
                        </button>
                      </div>
                    )}

                    {/* SHOW BILLING FORM FIELDS IF:
                        - orderingFor === 'someone_else' (Button is hidden, fields are always visible to fill with autofilled name/email/number)
                        - OR orderingFor === 'myself' AND billingSameAsDelivery === false (User turned off the toggle)
                    */}
                    {(orderingFor === 'someone_else' || !billingSameAsDelivery) && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="p-4 sm:p-5 rounded-2xl bg-stone-50 border border-stone-200 space-y-4"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-[14px] font-bold text-stone-800 uppercase tracking-wider block">
                            {orderingFor === 'someone_else' ? 'Purchaser Billing Information & Address' : 'Custom Billing Address Details'}
                          </span>
                          <span className="text-[12px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full flex items-center space-x-1">
                            <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                            <span>Name, Email & Number Auto-filled</span>
                          </span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                          {/* Full Name */}
                          <div className="space-y-1">
                            <label className="text-[14px] font-semibold text-stone-700 flex items-center space-x-1">
                              <User className="w-3 h-3 text-[#E17726]" />
                              <span>Billing Full Name *</span>
                            </label>
                            <input
                              type="text"
                              value={billingAddress.fullName}
                              onChange={(e) => setBillingAddress((prev) => ({ ...prev, fullName: e.target.value }))}
                              placeholder="Full name"
                              className="w-full px-3.5 py-2 rounded-xl border border-stone-300 text-[14px] text-stone-900 bg-white focus:outline-none focus:ring-2 focus:ring-[#E17726]/40"
                            />
                          </div>

                          {/* Email */}
                          <div className="space-y-1">
                            <label className="text-[14px] font-semibold text-stone-700 flex items-center space-x-1">
                              <Mail className="w-3 h-3 text-[#E17726]" />
                              <span>Billing Email Address *</span>
                            </label>
                            <input
                              type="email"
                              value={billingAddress.email}
                              onChange={(e) => setBillingAddress((prev) => ({ ...prev, email: e.target.value }))}
                              placeholder="you@example.com"
                              className="w-full px-3.5 py-2 rounded-xl border border-stone-300 text-[14px] text-stone-900 bg-white focus:outline-none focus:ring-2 focus:ring-[#E17726]/40"
                            />
                          </div>

                          {/* Phone */}
                          <div className="space-y-1 sm:col-span-2">
                            <label className="text-[14px] font-semibold text-stone-700 flex items-center space-x-1">
                              <Phone className="w-3 h-3 text-[#E17726]" />
                              <span>Billing Phone Number *</span>
                            </label>
                            <input
                              type="tel"
                              value={billingAddress.phone}
                              onChange={(e) => setBillingAddress((prev) => ({ ...prev, phone: e.target.value }))}
                              placeholder="10-digit mobile number"
                              className="w-full px-3.5 py-2 rounded-xl border border-stone-300 text-[14px] text-stone-900 bg-white focus:outline-none focus:ring-2 focus:ring-[#E17726]/40"
                            />
                          </div>

                          {/* Company Details */}
                          <div className="space-y-1">
                            <label className="text-[14px] font-semibold text-stone-700 flex items-center space-x-1">
                              <Building2 className="w-3.5 h-3.5 text-[#E17726]" />
                              <span>Company Details (Optional)</span>
                            </label>
                            <input
                              type="text"
                              value={billingAddress.companyName}
                              onChange={(e) => setBillingAddress((prev) => ({ ...prev, companyName: e.target.value }))}
                              placeholder="e.g. Vedic Trust / ISKCON Temple Org"
                              className="w-full px-3.5 py-2 rounded-xl border border-stone-300 text-[14px] text-stone-900 bg-white focus:outline-none focus:ring-2 focus:ring-[#E17726]/40"
                            />
                          </div>

                          {/* VAT / Tax ID */}
                          <div className="space-y-1">
                            <label className="text-[14px] font-semibold text-stone-700 flex items-center space-x-1">
                              <FileText className="w-3.5 h-3.5 text-[#E17726]" />
                              <span>VAT / GST Number (Optional)</span>
                            </label>
                            <input
                              type="text"
                              value={billingAddress.vatNumber}
                              onChange={(e) => setBillingAddress((prev) => ({ ...prev, vatNumber: e.target.value }))}
                              placeholder="e.g. GSTIN 27AAAAA0000A1Z5"
                              className="w-full px-3.5 py-2 rounded-xl border border-stone-300 text-[14px] text-stone-900 bg-white focus:outline-none focus:ring-2 focus:ring-[#E17726]/40"
                            />
                          </div>

                          {/* Billing Street Address */}
                          <div className="sm:col-span-2 space-y-1">
                            <label className="text-[14px] font-semibold text-stone-700 flex items-center space-x-1">
                              <MapPin className="w-3 h-3 text-[#E17726]" />
                              <span>Billing Street Address *</span>
                            </label>
                            <input
                              type="text"
                              value={billingAddress.streetAddress}
                              onChange={(e) => setBillingAddress((prev) => ({ ...prev, streetAddress: e.target.value }))}
                              placeholder="Enter billing street address (House/Flat No., Street, City area)"
                              className="w-full px-3.5 py-2 rounded-xl border border-stone-300 text-[14px] text-stone-900 bg-white focus:outline-none focus:ring-2 focus:ring-[#E17726]/40"
                            />
                          </div>

                          {/* Country */}
                          <div className="space-y-1">
                            <label className="text-[14px] font-semibold text-stone-700">Country *</label>
                            <select
                              value={billingAddress.country}
                              onChange={(e) => handleBillingCountryChange(e.target.value)}
                              className="w-full px-3.5 py-2 rounded-xl border border-stone-300 text-[14px] text-stone-900 bg-white focus:outline-none focus:ring-2 focus:ring-[#E17726]/40 cursor-pointer"
                            >
                              {Array.from(new Set([...Object.keys(LOCATION_DATA), ...(billingAddress.country ? [billingAddress.country] : [])])).map((c) => (
                                <option key={c} value={c}>{c}</option>
                              ))}
                            </select>
                          </div>

                          {/* State */}
                          <div className="space-y-1">
                            <label className="text-[14px] font-semibold text-stone-700">State *</label>
                            <select
                              value={billingAddress.state}
                              onChange={(e) => handleBillingStateChange(e.target.value)}
                              className="w-full px-3.5 py-2 rounded-xl border border-stone-300 text-[14px] text-stone-900 bg-white focus:outline-none focus:ring-2 focus:ring-[#E17726]/40 cursor-pointer"
                            >
                              {Array.from(new Set([
                                ...(Object.keys(LOCATION_DATA[billingAddress.country] || LOCATION_DATA['Worldwide'] || {})),
                                ...(billingAddress.state ? [billingAddress.state] : [])
                              ])).map((st) => (
                                <option key={st} value={st}>{st}</option>
                              ))}
                            </select>
                          </div>

                          {/* City */}
                          <div className="space-y-1">
                            <label className="text-[14px] font-semibold text-stone-700">City *</label>
                            <select
                              value={billingAddress.city}
                              onChange={(e) => setBillingAddress((prev) => ({ ...prev, city: e.target.value }))}
                              className="w-full px-3.5 py-2 rounded-xl border border-stone-300 text-[14px] text-stone-900 bg-white focus:outline-none focus:ring-2 focus:ring-[#E17726]/40 cursor-pointer"
                            >
                              {Array.from(new Set([
                                ...(LOCATION_DATA[billingAddress.country]?.[billingAddress.state] || ['Other City']),
                                ...(billingAddress.city ? [billingAddress.city] : [])
                              ])).map((ct) => (
                                <option key={ct} value={ct}>{ct}</option>
                              ))}
                            </select>
                          </div>

                          {/* Postal Code */}
                          <div className="space-y-1">
                            <div className="flex items-center justify-between">
                              <label className="text-[14px] font-semibold text-stone-700">Postal / ZIP Code *</label>
                              <span className="text-[12px] text-[#E17726] font-medium flex items-center space-x-0.5">
                                <Sparkles className="w-2.5 h-2.5 inline" />
                                <span>Auto-fills Location</span>
                              </span>
                            </div>
                            <input
                              type="text"
                              value={billingAddress.zipCode}
                              onChange={(e) => handleBillingZipChange(e.target.value)}
                              placeholder="e.g. 411043 or 281121"
                              className="w-full px-3.5 py-2 rounded-xl border border-stone-300 text-[14px] text-stone-900 bg-white focus:outline-none focus:ring-2 focus:ring-[#E17726]/40"
                            />
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </div>
                  </div>
                </div>

                {/* BOX 3: SPECIAL DEVOTIONAL HANDLING INSTRUCTIONS */}
                <div className="p-6 rounded-3xl bg-white border border-stone-200 shadow-sm space-y-3">
                  <label className="text-[14px] font-bold text-stone-700 block">
                    Special Devotional Handling Instructions (Optional)
                  </label>
                  <textarea
                    rows={2}
                    value={deliveryNotes}
                    onChange={(e) => setDeliveryNotes(e.target.value)}
                    placeholder="e.g. Leave with temple reception, handle with pure hands, include gift wrapping..."
                    className="w-full px-4 py-2.5 rounded-xl border border-stone-300 text-[14px] text-stone-900 bg-stone-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#E17726]/40 resize-none transition-all"
                  />
                </div>

                {/* STEP ACTIONS */}
                <div className="pt-2 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={handlePrevStep}
                    className="px-6 py-2.5 rounded-full border border-stone-300 text-stone-700 text-[14px] font-bold tracking-wider hover:bg-stone-100 transition-all flex items-center space-x-1.5 cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Back to Address</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleNextStep}
                    className="group relative overflow-hidden px-8 py-3.5 rounded-full bg-gradient-to-r from-amber-500 via-[#E17726] to-orange-600 text-white text-[14px] sm:text-[15px] font-extrabold tracking-wider uppercase shadow-xl shadow-orange-500/25 hover:shadow-2xl hover:shadow-orange-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center space-x-2.5 cursor-pointer border border-amber-300/30"
                  >
                    <span className="relative z-10">Continue to Payment</span>
                    <ArrowRight className="w-4 h-4 relative z-10 group-hover:translate-x-1 transition-transform" />
                    <span className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 4: PAYMENT PANEL (matching https://jivadaya.org/shop/payment) */}
            {currentStep === 'payment' && (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="space-y-6 max-w-xl mx-auto"
              >
                {/* 1. Payment Method Title */}
                <div className="text-left">
                  <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#2E1F14] tracking-tight">
                    Payment method
                  </h2>
                </div>

                {/* 2. Payment Options Container (Clean white card with subtle borders and dividing lines) */}
                <div className="uiverse-summary-card border border-stone-100 text-left divide-y divide-stone-200/80">
                  {/* Option 1: UPI (Secured by CCAvenue) */}
                  <div
                    onClick={() => setPaymentMethod('upi')}
                    className={`p-4 sm:p-5 transition-colors cursor-pointer ${
                      paymentMethod === 'upi' ? 'bg-amber-50/40' : 'hover:bg-stone-50/70'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <label className="flex items-center gap-3 cursor-pointer select-none">
                        <div
                          className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                            paymentMethod === 'upi'
                              ? 'border-[#E17726] bg-[#E17726]'
                              : 'border-stone-300 bg-white'
                          }`}
                        >
                          {paymentMethod === 'upi' && (
                            <div className="w-2 h-2 rounded-full bg-white" />
                          )}
                        </div>
                        <span className="font-semibold text-stone-900 text-[15px] sm:text-[17px]">
                          UPI
                        </span>
                      </label>

                      {/* Official CCAvenue Logo Badge */}
                      <div className="flex items-center">
                        <div className="px-2.5 py-1 rounded-md border border-stone-200 bg-white shadow-xs flex items-center gap-1">
                          <span className="text-[#C82333] font-bold text-[14px] tracking-tight">CC</span>
                          <span className="text-stone-700 font-semibold text-[14px] tracking-tight">Avenue</span>
                        </div>
                      </div>
                    </div>

                    {/* Sub-text when UPI selected */}
                    {paymentMethod === 'upi' && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="mt-3 pt-2.5 border-t border-amber-200/50 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 text-[14px] text-stone-600 pl-8"
                      >
                        <span className="text-stone-500">Google Pay, PhonePe, Paytm & any UPI app</span>
                        <span className="inline-flex items-center gap-1 font-medium text-stone-500">
                          <Lock className="w-3.5 h-3.5 text-emerald-600" />
                          <span>Secured by CCAvenue</span>
                        </span>
                      </motion.div>
                    )}
                  </div>

                  {/* Option 2: Card (Secured by Razorpay) */}
                  <div
                    onClick={() => setPaymentMethod('card')}
                    className={`p-4 sm:p-5 transition-colors cursor-pointer ${
                      paymentMethod === 'card' ? 'bg-amber-50/40' : 'hover:bg-stone-50/70'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <label className="flex items-center gap-3 cursor-pointer select-none">
                        <div
                          className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                            paymentMethod === 'card'
                              ? 'border-[#E17726] bg-[#E17726]'
                              : 'border-stone-300 bg-white'
                          }`}
                        >
                          {paymentMethod === 'card' && (
                            <div className="w-2 h-2 rounded-full bg-white" />
                          )}
                        </div>
                        <span className="font-semibold text-stone-900 text-[15px] sm:text-[17px]">
                          Card
                        </span>
                      </label>

                      {/* Card Brand Badges: Amex, Discover, Mastercard, Visa */}
                      <div className="flex items-center gap-1.5 flex-wrap justify-end">
                        <span className="px-1.5 py-0.5 rounded bg-[#006FCF] text-white font-extrabold text-[12px] tracking-tight">
                          AMEX
                        </span>
                        <span className="px-1.5 py-0.5 rounded bg-[#FF6000] text-white font-bold text-[12px] tracking-tight">
                          DISCOVER
                        </span>
                        <div className="px-1.5 py-0.5 rounded bg-stone-900 flex items-center">
                          <span className="w-2.5 h-2.5 rounded-full bg-[#EB001B] inline-block" />
                          <span className="w-2.5 h-2.5 rounded-full bg-[#F79E1B] inline-block -ml-1 opacity-90" />
                        </div>
                        <span className="px-1.5 py-0.5 rounded bg-[#1A1F71] text-white font-black text-[12px] italic tracking-tight">
                          VISA
                        </span>
                      </div>
                    </div>

                    {/* Sub-content when Card selected: Save payment details checkbox + Secured by Razorpay */}
                    {paymentMethod === 'card' && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="mt-3 pt-3 border-t border-amber-200/50 pl-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2"
                      >
                        <label
                          className="flex items-center gap-2 cursor-pointer select-none"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <input
                            type="checkbox"
                            checked={savePaymentDetails}
                            onChange={(e) => setSavePaymentDetails(e.target.checked)}
                            className="w-4 h-4 rounded text-[#E17726] focus:ring-[#E17726] border-stone-300 cursor-pointer"
                          />
                          <span className="text-[14px] text-stone-700 font-medium">
                            Save my payment details
                          </span>
                        </label>
                        <span className="inline-flex items-center gap-1 text-[14px] font-medium text-stone-500">
                          <Lock className="w-3.5 h-3.5 text-emerald-600" />
                          <span>Secured by Razorpay</span>
                        </span>
                      </motion.div>
                    )}
                  </div>

                  {/* Option 3: EMI (Secured by Razorpay) */}
                  <div
                    onClick={() => setPaymentMethod('emi')}
                    className={`p-4 sm:p-5 transition-colors cursor-pointer ${
                      paymentMethod === 'emi' ? 'bg-amber-50/40' : 'hover:bg-stone-50/70'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <label className="flex items-center gap-3 cursor-pointer select-none">
                        <div
                          className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                            paymentMethod === 'emi'
                              ? 'border-[#E17726] bg-[#E17726]'
                              : 'border-stone-300 bg-white'
                          }`}
                        >
                          {paymentMethod === 'emi' && (
                            <div className="w-2 h-2 rounded-full bg-white" />
                          )}
                        </div>
                        <span className="font-semibold text-stone-900 text-[15px] sm:text-[17px]">
                          EMI
                        </span>
                      </label>

                      {/* Dark Credit Card with Chip badge */}
                      <div className="px-2 py-1 rounded bg-stone-900 text-white flex items-center gap-1 shadow-xs">
                        <span className="w-2 h-2 rounded-[2px] bg-amber-400 inline-block" />
                        <CreditCard className="w-3.5 h-3.5 text-stone-300" />
                      </div>
                    </div>

                    {paymentMethod === 'emi' && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="mt-3 pt-2.5 border-t border-amber-200/50 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 text-[14px] text-stone-600 pl-8"
                      >
                        <span className="text-stone-500">Credit card & debit card EMI options</span>
                        <span className="inline-flex items-center gap-1 font-medium text-stone-500">
                          <Lock className="w-3.5 h-3.5 text-emerald-600" />
                          <span>Secured by Razorpay</span>
                        </span>
                      </motion.div>
                    )}
                  </div>

                  {/* Option 4: Netbanking (Secured by Razorpay) */}
                  <div
                    onClick={() => setPaymentMethod('netbanking')}
                    className={`p-4 sm:p-5 transition-colors cursor-pointer ${
                      paymentMethod === 'netbanking' ? 'bg-amber-50/40' : 'hover:bg-stone-50/70'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <label className="flex items-center gap-3 cursor-pointer select-none">
                        <div
                          className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                            paymentMethod === 'netbanking'
                              ? 'border-[#E17726] bg-[#E17726]'
                              : 'border-stone-300 bg-white'
                          }`}
                        >
                          {paymentMethod === 'netbanking' && (
                            <div className="w-2 h-2 rounded-full bg-white" />
                          )}
                        </div>
                        <span className="font-semibold text-stone-900 text-[15px] sm:text-[17px]">
                          Netbanking
                        </span>
                      </label>

                      {/* Purple Bank Pillars badge */}
                      <div className="p-1.5 rounded-md bg-indigo-600 text-white shadow-xs">
                        <Building2 className="w-3.5 h-3.5" />
                      </div>
                    </div>

                    {paymentMethod === 'netbanking' && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="mt-3 pt-2.5 border-t border-amber-200/50 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 text-[14px] text-stone-600 pl-8"
                      >
                        <span className="text-stone-500">All major Indian banks supported</span>
                        <span className="inline-flex items-center gap-1 font-medium text-stone-500">
                          <Lock className="w-3.5 h-3.5 text-emerald-600" />
                          <span>Secured by Razorpay</span>
                        </span>
                      </motion.div>
                    )}
                  </div>
                </div>

                {/* 3. Delivery & Billing Address Card (as seen on jivadaya.org/shop/payment) */}
                <div className="p-5 sm:p-6 uiverse-summary-card border border-stone-100 text-left">
                  <div className="flex items-center justify-between mb-3">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-[14px] font-semibold bg-teal-50 text-teal-800 border border-teal-200/80">
                      Delivery &amp; Billing
                    </span>
                    <button
                      type="button"
                      onClick={() => setCurrentStep('address')}
                      className="text-[14px] font-semibold text-[#E17726] hover:text-[#c35b18] hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      <span>✎</span>
                      <span>Edit</span>
                    </button>
                  </div>
                  <div className="text-[14px] sm:text-[15px] text-stone-700 space-y-1">
                    <p className="font-bold text-stone-900 text-[15px] sm:text-[17px]">
                      {yourDetails.name || deliveryAddress.recipientName || 'Devotee / Customer'}
                    </p>
                    <p className="text-stone-600">
                      {deliveryAddress.streetAddress || 'ISKCON NVCC Kondhwa'}
                    </p>
                    <p className="text-stone-600">
                      {deliveryAddress.city ? `${deliveryAddress.city}, ` : ''}{deliveryAddress.zipCode || ''}
                    </p>
                    <p className="text-stone-600">
                      {deliveryAddress.state ? `${deliveryAddress.state}, ` : ''}{deliveryAddress.country || 'India'}
                    </p>
                    {(yourDetails.phone || deliveryAddress.recipientPhone) && (
                      <p className="text-stone-500 text-[14px] pt-1">
                        Phone: {yourDetails.phone || deliveryAddress.recipientPhone}
                      </p>
                    )}
                  </div>
                </div>
              </motion.div>
            )}
          </div>

          {/* ========================================================================= */}
          {/* RIGHT COLUMN: Sticky Order Summary & Progress Action Box (5 cols) */}
          {/* ========================================================================= */}
          <div
            className={`lg:col-span-5 sticky transition-all duration-300 space-y-4 ${
              isHeaderVisible ? 'top-20 sm:top-24' : 'top-4 sm:top-5'
            }`}
          >
            <div className="uiverse-summary-card text-stone-900 border border-stone-100">
              {/* Header title like zanina-yassine */}
              <div className="uiverse-summary-title">
                <span>ORDER SUMMARY</span>
              </div>

              <div className="p-5 sm:p-6 space-y-4">
                {/* Product Items List (Selected items for active order - shows all products) */}
                <div className="space-y-3.5">
                  {selectedItems.length === 0 ? (
                    <div className="py-6 text-center text-[14px] text-stone-500 space-y-2">
                      <p className="font-semibold text-stone-700">No items selected for this order</p>
                      <p>Tick the checkbox in Step 1 to select items for checkout.</p>
                    </div>
                  ) : (
                    selectedItems.map((item) => {
                      const book = item.book;
                      const itemTitle = book?.title || 'Sacred Scripture';
                      const itemPrice = book?.price || 0;
                      const itemImg = book?.coverImage || book?.images?.[0] || 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=500&q=80';
                      const itemLanguage = book?.language || '';

                      return (
                        <div key={book?.id || Math.random()} className="flex items-start justify-between gap-3.5 py-1">
                          {/* Thumbnail */}
                          <div className="relative flex-shrink-0">
                            <div className="w-16 h-16 sm:w-18 sm:h-18 rounded-xl overflow-hidden border border-stone-200 bg-stone-50 flex items-center justify-center p-1.5 shadow-sm">
                              <img
                                src={itemImg}
                                alt={itemTitle}
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-contain"
                              />
                            </div>
                            {/* Quantity Badge */}
                            <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-[#3E2312] text-white text-[13px] font-bold flex items-center justify-center shadow-md ring-2 ring-white">
                              {item.quantity}
                            </span>
                          </div>

                          {/* Product Name & Subtitle */}
                          <div className="flex-1 min-w-0 pr-1 pt-0.5">
                            <p className="text-[14px] sm:text-[15px] font-semibold text-stone-800 leading-snug line-clamp-2">
                              {itemTitle}
                              {itemLanguage && <span className="font-normal text-stone-500"> : {itemLanguage}</span>}
                            </p>
                            <div className="mt-1 flex flex-wrap items-center gap-x-2 text-[13px] text-stone-500">
                              <span className="font-medium text-stone-700 bg-stone-100 px-2 py-0.5 rounded-md border border-stone-200">
                                Qty: <strong>{item.quantity}</strong>
                              </span>
                              {item.quantity > 1 && (
                                <span>({formatUsd(itemPrice)} each)</span>
                              )}
                            </div>
                          </div>

                          {/* Product Total Amount */}
                          <div className="text-right flex-shrink-0 pt-0.5">
                            <span className="text-[14px] sm:text-[15px] font-bold text-stone-800 whitespace-nowrap">
                              {formatUsd(itemPrice * item.quantity)}
                            </span>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>

                {/* Unselected Items Saved in Cart Accordion/Notice */}
                {unselectedItems.length > 0 && (
                  <div className="p-3 rounded-xl bg-stone-50 border border-stone-200 text-[14px] space-y-2">
                    <div className="flex items-center justify-between text-stone-700">
                      <span className="font-bold text-[13px] uppercase tracking-wider text-amber-800">
                        Saved in Bag ({unselectedItems.length} {unselectedItems.length === 1 ? 'item' : 'items'})
                      </span>
                      <button
                        type="button"
                        onClick={() => onToggleSelectAll && onToggleSelectAll(true)}
                        className="text-[13px] font-bold text-[#E17726] hover:underline cursor-pointer"
                      >
                        Select All
                      </button>
                    </div>
                    <div className="space-y-1.5 max-h-28 overflow-y-auto">
                      {unselectedItems.map((item) => (
                        <div key={item.book.id} className="flex items-center justify-between text-[14px] py-0.5">
                          <span className="truncate max-w-[170px] text-stone-600">{item.book.title} (x{item.quantity})</span>
                          <button
                            type="button"
                            onClick={() => onToggleSelectItem && onToggleSelectItem(item.book.id)}
                            className="text-[12px] font-bold text-[#E17726] bg-amber-50 hover:bg-amber-100 px-2 py-0.5 rounded-md border border-amber-200 transition-colors cursor-pointer"
                          >
                            + Select
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Coupon Code Section - Uiverse zanina-yassine style */}
                <div className="pt-1">
                  <div className="grid grid-cols-[1fr_80px] gap-2">
                    <input
                      type="text"
                      value={discountCode}
                      onChange={(e) => setDiscountCode(e.target.value)}
                      placeholder="Apply coupon code..."
                      className="uiverse-coupon-field text-[14px] text-stone-800"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        if (discountCode.trim().toUpperCase() === 'SEVA10' || discountCode.trim().toUpperCase() === 'JIVADAYA') {
                          setAppliedDiscount(subtotal * 0.1);
                          setDiscountMessage('Coupon applied (10% off)!');
                        } else if (discountCode.trim().length > 0) {
                          setDiscountMessage('Code registered.');
                        }
                      }}
                      className="uiverse-coupon-btn cursor-pointer"
                    >
                      Apply
                    </button>
                  </div>
                  {discountMessage && (
                    <p className="text-[13px] text-emerald-600 font-medium mt-1">{discountMessage}</p>
                  )}
                </div>

                {/* Thin Divider */}
                <div className="border-t border-stone-200" />

                {/* Cost Breakdown Details (zanina-yassine .details style) */}
                <div className="space-y-2 text-[14px] sm:text-[15px]">
                  <div className="flex items-center justify-between">
                    <span className="text-[13px] font-bold text-[#707175] uppercase">Delivery</span>
                    <span className="font-semibold text-[#47484b]">
                      {shippingFee === 0 ? 'Free' : formatUsd(shippingFee)}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-[13px] font-bold text-[#707175] uppercase">Subtotal</span>
                    <span className="font-semibold text-[#47484b]">
                      {formatUsd(subtotal)}
                    </span>
                  </div>

                  {appliedDiscount > 0 && (
                    <div className="flex items-center justify-between text-emerald-600">
                      <span className="text-[13px] font-bold uppercase">Discount</span>
                      <span className="font-semibold">
                        -{formatUsd(appliedDiscount)}
                      </span>
                    </div>
                  )}

                  <div className="flex items-center justify-between">
                    <span className="text-[13px] font-bold text-[#707175] uppercase">Taxes</span>
                    <span className="font-semibold text-[#47484b]">
                      {formatUsd(0)}
                    </span>
                  </div>
                </div>

                {/* Optional 80G Contribution */}
                <div>
                  <label className="flex items-start space-x-2 text-[13px] text-stone-500 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={includeDonationReceipt}
                      onChange={(e) => setIncludeDonationReceipt(e.target.checked)}
                      className="mt-0.5 rounded text-[#d96b27] focus:ring-[#d96b27]"
                    />
                    <span>Add optional ₹10 donation to Jivadaya Free Book Distribution Fund</span>
                  </label>
                </div>
              </div>

              {/* Checkout footer: total row, full-width action, secondary links */}
              <div className="uiverse-checkout-footer">
                {Object.keys(stepErrors).length > 0 && currentStep === 'address' && (
                  <div role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-[14px] text-red-700 space-y-1">
                    <p className="font-bold">Please fix these before continuing:</p>
                    <ul className="list-disc pl-5">
                      {Object.values(stepErrors).slice(0, 5).map((m) => (<li key={m}>{m}</li>))}
                    </ul>
                  </div>
                )}
                <div className="flex w-full items-end justify-between">
                  <span className="text-[13px] uppercase font-bold text-[#707175] tracking-wider pb-1">Total Amount</span>
                  <span className="text-[28px] leading-none font-black text-[#2B2B2F] tracking-tight">
                    {formatUsd(grandTotal)}
                  </span>
                </div>

                {currentStep === 'payment' ? (
                  <div className="w-full">
                    <button
                      type="button"
                      disabled={cartItems.length === 0 || isSubmitting}
                      onClick={handleCheckoutNow}
                      className="w-full py-3.5 px-6 rounded-xl font-bold text-[16px] sm:text-[17px] text-white bg-gradient-to-r from-[#E17726] to-[#c35b18] hover:from-[#c35b18] hover:to-[#a84c12] shadow-lg shadow-orange-500/20 active:scale-[0.99] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          <span>Processing Secure Payment...</span>
                        </>
                      ) : (
                        <>
                          <Lock className="w-4 h-4 opacity-90" />
                          <span>Pay now</span>
                          <span className="font-extrabold">({formatUsd(grandTotal)})</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={handlePrevStep}
                      className="mt-3 w-full text-center text-[14px] font-semibold text-[#E17726] hover:text-[#c35b18] transition-colors inline-flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      <span>Back to delivery details</span>
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    disabled={cartItems.length === 0 || isSubmitting}
                    onClick={handleNextStep}
                    className={`w-full py-3.5 px-6 rounded-xl font-bold text-[16px] text-white shadow-sm transition-all flex items-center justify-center gap-1 cursor-pointer ${
                      cartItems.length === 0
                        ? 'bg-stone-300 text-stone-500 cursor-not-allowed'
                        : 'bg-gradient-to-r from-[#e17726] to-[#c35b18] hover:opacity-95 active:scale-[0.99]'
                    }`}
                  >
                    <span>Confirm Step</span>
                    <ChevronRight className="w-4 h-4 stroke-[2.5]" />
                  </button>
                )}
              </div>

              {/* Back to cart link */}
              <div className="text-center py-3 bg-[#faf9f8] border-t border-stone-100">
                <button
                  type="button"
                  onClick={() => {
                    playPageTurnSound();
                    onBackToShop();
                  }}
                  className="text-[#d96b27] hover:text-[#b85311] text-[14px] font-semibold hover:underline inline-flex items-center gap-1 cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span>Back to Cart</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* AUTHENTICATION MODAL (LOGIN & SIGN IN)                                    */}
      {/* ========================================================================= */}
      <AnimatePresence>
        {showAuthModal && (
          <div className="fixed inset-0 z-[1100] flex items-center justify-center p-4 bg-stone-900/60 backdrop-blur-sm overscroll-contain overflow-hidden">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="auth-modal-card max-w-xl w-full max-h-[92vh] flex flex-col relative overflow-hidden"
            >
              {/* Decorative top gradient */}
              <div className="h-1.5 bg-gradient-to-r from-[#F6A04D] via-[#E17726] to-[#C65A12] flex-shrink-0" />

              {/* Close button */}
              <button
                type="button"
                onClick={() => setShowAuthModal(false)}
                className="absolute top-5 right-5 w-9 h-9 rounded-full bg-white/90 border border-stone-200 shadow-sm hover:bg-stone-100 text-stone-500 hover:text-stone-900 flex items-center justify-center transition-all hover:rotate-90 cursor-pointer z-10"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="p-6 sm:p-8 overflow-y-auto overscroll-contain space-y-5">
                {/* Modal Title & Tab Switcher */}
                <div className="flex items-center gap-4 pr-10">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#F6A04D] to-[#E17726] text-white flex items-center justify-center flex-shrink-0 shadow-[0_10px_22px_-8px_rgba(225,119,38,0.7)]">
                    {authModalMode === 'login' ? <LogIn className="w-5 h-5" /> : <UserPlus className="w-5 h-5" />}
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-xl sm:text-2xl text-[#2E1F14] leading-tight tracking-tight">
                      {authModalMode === 'login' ? 'Devotee Login' : 'Create Devotee Account'}
                    </h3>
                    <p className="text-[15px] leading-snug text-stone-500 mt-1">
                      {authModalMode === 'login'
                        ? 'Log in to fill your contact details instantly.'
                        : 'Sign up once with your name, email and mobile number. You add your delivery address at checkout.'}
                    </p>
                  </div>
                </div>

                {/* Tab Pill */}
                <div className="grid grid-cols-2 p-1.5 bg-[#F4EFE8] rounded-2xl border border-[#EAE2D6]">
                  <button
                    type="button"
                    onClick={() => { setAuthModalMode('login'); setForgotStage(null); setOtpStage(false); setAuthErrors({}); }}
                    className={`py-2.5 text-[15px] font-semibold rounded-xl transition-all cursor-pointer ${
                      authModalMode === 'login'
                        ? 'bg-white text-[#C65A12] shadow-[0_4px_12px_-4px_rgba(46,31,20,0.25)]'
                        : 'text-stone-500 hover:text-stone-800'
                    }`}
                  >
                    Login to Existing ID
                  </button>
                  <button
                    type="button"
                    onClick={() => { setAuthModalMode('signin'); setForgotStage(null); setOtpStage(false); setAuthErrors({}); }}
                    className={`py-2.5 text-[15px] font-semibold rounded-xl transition-all cursor-pointer ${
                      authModalMode === 'signin'
                        ? 'bg-white text-[#C65A12] shadow-[0_4px_12px_-4px_rgba(46,31,20,0.25)]'
                        : 'text-stone-500 hover:text-stone-800'
                    }`}
                  >
                    Sign In (Register New ID)
                  </button>
                </div>

                {/* Form */}
                {forgotStage ? (
                  <form onSubmit={forgotStage === 'email' ? handleForgotSend : handleForgotReset} noValidate className="space-y-5 pt-1">
                    <div className="auth-section space-y-4">
                      <span className="auth-section-title">
                        <span className="auth-step">🔑</span>
                        <span>{forgotStage === 'email' ? 'Forgot your password?' : 'Set a new password'}</span>
                      </span>
                      {forgotStage === 'email' ? (
                        <>
                          <p className="text-[15px] text-stone-600 leading-relaxed">
                            Enter the email you signed up with. We will email you a 6-digit code to reset your password.
                          </p>
                          <div className="space-y-1.5">
                            <label className="auth-label">Email Address *</label>
                            <input
                              type="email"
                              autoFocus
                              value={authEmail}
                              onChange={(e) => setAuthEmail(e.target.value)}
                              placeholder="you@example.com"
                              className="auth-field"
                            />
                            <FieldErr m={authErrors.email} />
                          </div>
                        </>
                      ) : (
                        <>
                          <p className="text-[15px] text-stone-600 leading-relaxed">
                            If <strong className="text-stone-900">{authEmail}</strong> has an account, a 6-digit code is on its way. Enter it with your new password. The code is valid for 10 minutes.
                          </p>
                          {forgotDevCode && (
                            <p className="rounded-lg border border-dashed border-amber-400 bg-amber-50 px-3 py-2 text-[13px] text-amber-800">
                              Testing mode (email service not set up): your code is <strong className="tracking-widest">{forgotDevCode}</strong>
                            </p>
                          )}
                          <div className="space-y-1.5">
                            <label className="auth-label">Verification code *</label>
                            <input
                              type="text"
                              inputMode="numeric"
                              autoComplete="one-time-code"
                              maxLength={6}
                              autoFocus
                              value={forgotCode}
                              onChange={(e) => { setForgotCode(e.target.value.replace(/\D/g, '')); setAuthErrors({}); }}
                              placeholder="______"
                              className="auth-field text-center text-[22px] tracking-[0.5em] font-bold"
                            />
                            <FieldErr m={authErrors.otp} />
                          </div>
                          <div className="space-y-1.5">
                            <label className="auth-label">New password *</label>
                            <input
                              type="password"
                              autoComplete="new-password"
                              value={forgotPw}
                              onChange={(e) => { setForgotPw(e.target.value); setAuthErrors((p) => ({ ...p, password: '' })); }}
                              placeholder="At least 6 characters"
                              className="auth-field"
                            />
                            <FieldErr m={authErrors.password} />
                          </div>
                          <div className="space-y-1.5">
                            <label className="auth-label">Confirm new password *</label>
                            <input
                              type="password"
                              autoComplete="new-password"
                              value={forgotPw2}
                              onChange={(e) => { setForgotPw2(e.target.value); setAuthErrors((p) => ({ ...p, password2: '' })); }}
                              placeholder="Type it again"
                              className="auth-field"
                            />
                            <FieldErr m={authErrors.password2} />
                          </div>
                        </>
                      )}
                    </div>
                    <div className="space-y-3">
                      <button type="submit" disabled={otpBusy} className="auth-submit w-full flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60">
                        <LogIn className="w-4 h-4" />
                        <span>{otpBusy ? 'Please wait…' : forgotStage === 'email' ? 'Email me a code' : 'Change password & log in'}</span>
                      </button>
                      <div className="flex items-center justify-between text-[14px]">
                        <button type="button" onClick={() => { setForgotStage(null); setAuthErrors({}); }} className="font-semibold text-stone-500 hover:underline cursor-pointer">
                          ← Back to login
                        </button>
                        {forgotStage === 'code' && (
                          <button type="button" onClick={() => handleForgotSend()} disabled={otpResendIn > 0 || otpBusy} className="font-semibold text-[#E17726] hover:underline cursor-pointer disabled:text-stone-400 disabled:no-underline disabled:cursor-not-allowed">
                            {otpResendIn > 0 ? `Resend code in ${otpResendIn}s` : 'Resend code'}
                          </button>
                        )}
                      </div>
                    </div>
                  </form>
                ) : otpStage ? (
                  <form onSubmit={handleVerifyOtp} noValidate className="space-y-5 pt-1">
                    <div className="auth-section space-y-4">
                      <span className="auth-section-title">
                        <span className="auth-step">✉</span>
                        <span>Verify your email</span>
                      </span>
                      <p className="text-[15px] text-stone-600 leading-relaxed">
                        We sent a 6-digit code to <strong className="text-stone-900">{otpEmail}</strong>. Enter it below to confirm this email belongs to you. It is valid for 10 minutes.
                      </p>
                      {otpDevCode && (
                        <p className="rounded-lg border border-dashed border-amber-400 bg-amber-50 px-3 py-2 text-[13px] text-amber-800">
                          Testing mode (email service not set up): your code is <strong className="tracking-widest">{otpDevCode}</strong>
                        </p>
                      )}
                      <div className="space-y-1.5">
                        <label className="auth-label">Verification code *</label>
                        <input
                          type="text"
                          inputMode="numeric"
                          autoComplete="one-time-code"
                          maxLength={6}
                          autoFocus
                          value={otpCode}
                          onChange={(e) => { setOtpCode(e.target.value.replace(/\D/g, '')); setAuthErrors({}); }}
                          placeholder="______"
                          className="auth-field text-center text-[24px] tracking-[0.5em] font-bold"
                        />
                        <FieldErr m={authErrors.otp} />
                      </div>
                    </div>
                    <div className="space-y-3">
                      <button type="submit" disabled={otpBusy} className="auth-submit w-full flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60">
                        <LogIn className="w-4 h-4" />
                        <span>{otpBusy ? 'Verifying…' : 'Verify & Continue'}</span>
                      </button>
                      <div className="flex items-center justify-between text-[14px]">
                        <button type="button" onClick={() => { setOtpStage(false); setAuthErrors({}); }} className="font-semibold text-stone-500 hover:underline cursor-pointer">
                          ← Change email
                        </button>
                        <button type="button" onClick={handleResendOtp} disabled={otpResendIn > 0 || otpBusy} className="font-semibold text-[#E17726] hover:underline cursor-pointer disabled:text-stone-400 disabled:no-underline disabled:cursor-not-allowed">
                          {otpResendIn > 0 ? `Resend code in ${otpResendIn}s` : 'Resend code'}
                        </button>
                      </div>
                    </div>
                  </form>
                ) : (
                  <form onSubmit={handleAuthSubmit} noValidate className="space-y-5 pt-1">
                  <div className="space-y-3">
                    <GoogleSignInButton
                      text={authModalMode === 'signin' ? 'signup_with' : 'signin_with'}
                      disabled={otpBusy}
                      onCredential={handleGoogleCredential}
                      onError={(m) => setAuthErrors({ google: m })}
                    />
                    <FieldErr m={authErrors.google} />
                    <div className="flex items-center gap-3 text-[13px] text-stone-400">
                      <span className="h-px flex-1 bg-stone-200" />
                      <span>or use your email</span>
                      <span className="h-px flex-1 bg-stone-200" />
                    </div>
                  </div>
                  {authModalMode === 'signin' ? (
                    <>
                      {/* Section 1: Devotee Contact Information */}
                      <div className="auth-section space-y-4">
                        <span className="auth-section-title">
                          <span className="auth-step">1</span>
                          <span>Devotee Contact Information</span>
                        </span>

                        <div className="space-y-1.5">
                          <label className="auth-label">Full Name *</label>
                          <input
                            type="text"
                            required
                            value={authName}
                            onChange={(e) => setAuthName(e.target.value)}
                            placeholder="Full name"
                            className="auth-field"
                          />
<FieldErr m={authErrors.name} />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="space-y-1.5">
                            <label className="auth-label">Email Address (Login ID) *</label>
                            <input
                              type="email"
                              required
                              value={authEmail}
                              onChange={(e) => setAuthEmail(e.target.value)}
                              placeholder="you@example.com"
                              className="auth-field"
                            />
<FieldErr m={authErrors.email} />
                          </div>
                          <div className="space-y-1.5">
                            <label className="auth-label">Phone Number *</label>
                            <input
                              type="tel"
                              required
                              value={authPhone}
                              onChange={(e) => setAuthPhone(e.target.value)}
                              placeholder="10-digit mobile number"
                              className="auth-field"
                            />
<FieldErr m={authErrors.phone} />
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <label className="auth-label">Create Password *</label>
                          <input
                            type="password"
                            required
                            value={authPassword}
                            onChange={(e) => setAuthPassword(e.target.value)}
                            placeholder="Create a secure password"
                            className="auth-field"
                          />
<FieldErr m={authErrors.password} />
                        </div>
                      </div>

                    </>
                  ) : (
                    <>
                      {/* Login Form Mode */}
                      <div className="space-y-3">
                        <div className="space-y-1.5">
                          <label className="auth-label">Email Address (Login ID) *</label>
                          <input
                            type="email"
                            required
                            value={authEmail}
                            onChange={(e) => setAuthEmail(e.target.value)}
                            placeholder="you@example.com"
                            className="auth-field"
                          />
<FieldErr m={authErrors.email} />
                        </div>

                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between">
                            <label className="auth-label">Password *</label>
                            <button type="button" onClick={openForgot} className="text-[14px] font-semibold text-[#E17726] hover:underline cursor-pointer">
                              Forgot password?
                            </button>
                          </div>
                          <input
                            type="password"
                            required
                            value={authPassword}
                            onChange={(e) => setAuthPassword(e.target.value)}
                            placeholder="Enter password"
                            className="auth-field"
                          />
<FieldErr m={authErrors.password} />
                        </div>
                      </div>
                    </>
                  )}

                  {/* 1-Click Fast Fill Notice */}
                  <div className="auth-notice space-y-1.5">
                    <div className="font-bold text-[15px] flex items-center gap-2 text-[#C65A12]">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Quick checkout</span>
                    </div>
                    <p className="text-[14px] text-stone-600 leading-relaxed">
                      {authModalMode === 'signin'
                        ? 'We email a 6-digit code to confirm your email. After that, your contact details are filled in automatically every time you shop.'
                        : 'Logging in fills your name, email and mobile number in one click.'}
                    </p>
                  </div>

                  {/* Submit Button */}
                  <div className="pt-1">
                    <button
                      type="submit"
                      disabled={otpBusy}
                      className="auth-submit w-full flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                    >
                      <LogIn className="w-4 h-4" />
                      <span>{otpBusy ? 'Please wait…' : authModalMode === 'login' ? 'Login & Auto-fill Details' : 'Create account & email me a code'}</span>
                    </button>
                  </div>
                </form>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ========================================================================= */}
      {/* GOOGLE MAPS AUTO-FILL LOCATION PICKER MODAL                               */}
      {/* ========================================================================= */}
      <AnimatePresence>
        {showMapsModal && (
          <div className="fixed inset-0 z-[1100] flex items-center justify-center p-4 bg-stone-900/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-7 shadow-2xl border border-stone-200 relative overflow-hidden max-h-[90vh] flex flex-col"
            >
              {/* Decorative top gradient */}
              <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-emerald-500 via-teal-500 to-amber-500" />

              {/* Close button */}
              <button
                type="button"
                onClick={() => setShowMapsModal(false)}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-500 hover:text-stone-800 flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="space-y-4 pt-1 flex-1 overflow-y-auto pr-1">
                {/* Header */}
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center flex-shrink-0 shadow-2xs">
                    <Compass className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <h3 className="font-serif font-bold text-lg text-stone-900">
                        Google Maps Location Finder
                      </h3>
                      <span className="text-[12px] font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full uppercase">
                        Live Auto-Fill
                      </span>
                    </div>
                    <p className="text-[14px] text-stone-500">
                      Search, pick, or detect your location to automatically populate Street address, City, State, and Zip code.
                    </p>
                  </div>
                </div>

                {/* Live GPS Detection Button */}
                <button
                  type="button"
                  onClick={handleDetectGPS}
                  disabled={isDetectingGPS}
                  className="w-full p-3 rounded-2xl bg-gradient-to-r from-emerald-50 to-teal-50 hover:from-emerald-100 hover:to-teal-100 border border-emerald-300/80 text-emerald-900 text-[14px] font-bold shadow-2xs hover:shadow-xs transition-all flex items-center justify-between cursor-pointer group"
                >
                  <div className="flex items-center space-x-2.5">
                    <div className="w-8 h-8 rounded-xl bg-white text-emerald-700 shadow-2xs flex items-center justify-center">
                      <LocateFixed className={`w-4 h-4 ${isDetectingGPS ? 'animate-spin text-[#E17726]' : 'text-emerald-700'}`} />
                    </div>
                    <div className="text-left">
                      <span className="block font-bold">
                        {isDetectingGPS ? 'Detecting current GPS location...' : 'Use Current Device Location (GPS)'}
                      </span>
                      <span className="text-[12px] text-emerald-700 font-normal">
                        1-Click instant pinpoint & address resolution
                      </span>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-emerald-700 group-hover:translate-x-0.5 transition-transform" />
                </button>

                {/* Search Bar */}
                <div className="relative">
                  <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={mapsSearchQuery}
                    onChange={(e) => setMapsSearchQuery(e.target.value)}
                    placeholder="Search address, society, temple or landmark (e.g. Pune, Balajinagar, Vrindavan)"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-stone-300 text-[14px] text-stone-900 bg-stone-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/40 transition-all"
                  />
                </div>

                {/* Simulated Google Map Interactive Stage Preview */}
                <div className="relative w-full h-36 rounded-2xl overflow-hidden border border-stone-200 bg-stone-100 shadow-inner group">
                  {/* Map Grid Vector Background */}
                  <div className="absolute inset-0 opacity-60 bg-[radial-gradient(#94a3b8_1px,transparent_1px)] [background-size:16px_16px] bg-emerald-50/40" />
                  
                  {/* Roads / Map Lines Simulation */}
                  <svg className="absolute inset-0 w-full h-full text-stone-300/80 stroke-current" fill="none">
                    <path d="M-20 40 Q 120 80 250 30 T 600 70" strokeWidth="6" />
                    <path d="M80 -20 Q 100 90 140 180" strokeWidth="4" />
                    <path d="M220 -20 L 260 180" strokeWidth="5" />
                    <path d="M-10 110 Q 200 130 550 100" strokeWidth="4" />
                  </svg>

                  {/* Pin Location */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center pointer-events-none">
                    <div className="w-8 h-8 rounded-full bg-rose-500 text-white shadow-lg flex items-center justify-center ring-4 ring-rose-200/80 animate-bounce">
                      <MapPin className="w-4 h-4 fill-white" />
                    </div>
                    <div className="mt-1 px-2.5 py-0.5 rounded-full bg-stone-900/85 text-white text-[12px] font-bold backdrop-blur-xs shadow-md">
                      {selectedMapPreset.title}
                    </div>
                  </div>

                  {/* Satellite / Terrain Badge */}
                  <div className="absolute bottom-2 left-2 px-2 py-1 rounded-lg bg-white/90 backdrop-blur-xs text-[12px] font-bold text-stone-700 border border-stone-200 flex items-center space-x-1 shadow-2xs">
                    <Layers className="w-3 h-3 text-emerald-600" />
                    <span>Google Maps Verified Vector Platform</span>
                  </div>
                </div>

                {/* Verified Location Suggestions */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[14px] font-bold text-stone-700 uppercase tracking-wider">
                      Popular & Verified Locations
                    </span>
                    <span className="text-[12px] text-stone-500">
                      Click any to auto-populate
                    </span>
                  </div>

                  <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                    {GOOGLE_MAPS_PRESETS
                      .filter((p) =>
                        mapsSearchQuery === '' ||
                        p.title.toLowerCase().includes(mapsSearchQuery.toLowerCase()) ||
                        p.city.toLowerCase().includes(mapsSearchQuery.toLowerCase()) ||
                        p.streetAddress.toLowerCase().includes(mapsSearchQuery.toLowerCase())
                      )
                      .map((preset) => (
                        <div
                          key={preset.id}
                          onClick={() => handleApplyMapsLocation(preset)}
                          className={`p-3 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
                            selectedMapPreset.id === preset.id
                              ? 'bg-emerald-50/90 border-emerald-400 ring-1 ring-emerald-400'
                              : 'bg-stone-50/70 border-stone-200 hover:bg-stone-100/90'
                          }`}
                        >
                          <div className="flex items-start space-x-2.5 min-w-0">
                            <MapPin className="w-4 h-4 text-rose-500 mt-0.5 flex-shrink-0" />
                            <div className="min-w-0">
                              <div className="flex items-center space-x-2">
                                <span className="font-serif font-bold text-[14px] text-stone-900 truncate">
                                  {preset.title}
                                </span>
                                <span className="text-[11px] font-semibold text-emerald-800 bg-emerald-100 px-1.5 py-0.2 rounded-full flex-shrink-0">
                                  {preset.tag}
                                </span>
                              </div>
                              <p className="text-[13px] text-stone-500 truncate">
                                {preset.streetAddress}, {preset.city}, {preset.state} - {preset.zipCode}
                              </p>
                            </div>
                          </div>

                          <button
                            type="button"
                            className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[12px] font-extrabold uppercase tracking-wider flex-shrink-0 ml-2 shadow-2xs transition-colors"
                          >
                            Fill
                          </button>
                        </div>
                      ))}
                  </div>
                </div>

                {/* Action Footer */}
                <div className="pt-2 flex items-center justify-between border-t border-stone-100">
                  <button
                    type="button"
                    onClick={() => setShowMapsModal(false)}
                    className="px-4 py-2 rounded-full border border-stone-300 text-stone-700 text-[14px] font-bold hover:bg-stone-100 transition-all cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={() => handleApplyMapsLocation(selectedMapPreset)}
                    className="px-6 py-2 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-[14px] font-bold shadow-md hover:shadow-lg transition-all cursor-pointer flex items-center space-x-1.5"
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>Apply Selected Address</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
        {/* ========================================================================= */}
        {/* MANAGE & DELETE SAVED LOGIN IDS MODAL */}
        {/* ========================================================================= */}
        {showManageLoginsModal && (
          <div className="fixed inset-0 z-[1100] flex items-center justify-center p-4 bg-stone-900/60 backdrop-blur-sm overscroll-contain overflow-hidden">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="bg-white rounded-3xl max-w-lg w-full max-h-[90vh] flex flex-col shadow-2xl border border-stone-200 relative overflow-hidden"
            >
              {/* Decorative Header Bar */}
              <div className="h-2 bg-gradient-to-r from-red-500 via-rose-500 to-amber-500 flex-shrink-0" />

              {/* Close button */}
              <button
                type="button"
                onClick={() => setShowManageLoginsModal(false)}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-500 hover:text-stone-800 flex items-center justify-center transition-colors cursor-pointer z-10"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="p-5 sm:p-6 overflow-y-auto overscroll-contain space-y-4">
                {/* Modal Title */}
                <div className="flex items-center space-x-3 pr-8">
                  <div className="w-10 h-10 rounded-2xl bg-red-50 text-red-600 flex items-center justify-center flex-shrink-0 shadow-2xs">
                    <Trash2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-lg text-stone-900 leading-tight">
                      Manage & Delete Saved Login IDs
                    </h3>
                    <p className="text-[14px] text-stone-500">
                      Delete unwanted or duplicate login profiles ({savedProfiles.length} saved).
                    </p>
                  </div>
                </div>

                {/* Profiles List */}
                <div className="space-y-2.5 max-h-[50vh] overflow-y-auto pr-1">
                  {savedProfiles.length === 0 ? (
                    <div className="p-8 text-center bg-stone-50 rounded-2xl border border-dashed border-stone-300 space-y-2">
                      <KeyRound className="w-8 h-8 text-stone-400 mx-auto" />
                      <p className="text-[14px] font-bold text-stone-700">No Saved Login IDs</p>
                      <p className="text-[13px] text-stone-500">All saved login accounts have been deleted.</p>
                      <button
                        type="button"
                        onClick={() => {
                          setShowManageLoginsModal(false);
                          handleOpenAuthModal('signin');
                        }}
                        className="mt-2 inline-flex items-center space-x-1.5 px-4 py-1.5 rounded-full bg-[#E17726] text-white text-[14px] font-bold shadow-xs hover:bg-[#c9631b] cursor-pointer"
                      >
                        <UserPlus className="w-3.5 h-3.5" />
                        <span>Register New Login ID</span>
                      </button>
                    </div>
                  ) : (
                    savedProfiles.map((p) => {
                      const isSelected = selectedAddressId === p.id;
                      return (
                        <div
                          key={p.id}
                          className={`p-3.5 rounded-2xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                            isSelected
                              ? 'bg-amber-50/70 border-[#E17726] ring-1 ring-[#E17726]'
                              : 'bg-stone-50/70 border-stone-200 hover:bg-stone-100/70'
                          }`}
                        >
                          <div className="flex items-start space-x-3 min-w-0">
                            <div className="w-8 h-8 rounded-full bg-white border border-stone-200 text-stone-700 flex items-center justify-center flex-shrink-0 font-bold text-[14px] shadow-2xs mt-0.5">
                              {p.name.charAt(0).toUpperCase()}
                            </div>
                            <div className="min-w-0">
                              <div className="flex items-center space-x-2 flex-wrap">
                                <span className="font-serif font-bold text-[14px] text-stone-900 truncate">
                                  {p.name}
                                </span>
                                <span className="text-[12px] font-semibold text-stone-500 bg-stone-100 px-2 py-0.5 rounded-full">
                                  {p.profileName}
                                </span>
                                {isSelected && (
                                  <span className="text-[11px] font-bold text-amber-800 bg-amber-200 px-1.5 py-0.5 rounded-md">
                                    Active Selected
                                  </span>
                                )}
                              </div>
                              <p className="text-[13px] text-stone-600 truncate mt-0.5">
                                ✉️ {p.email} • 📞 {p.phone}
                              </p>
                              <p className="text-[12px] text-stone-500 truncate">
                                📍 {p.streetAddress}, {p.city}, {p.state} - {p.zipCode}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center space-x-2 flex-shrink-0 self-end sm:self-center">
                            {!isSelected && (
                              <button
                                type="button"
                                onClick={() => handleSelectSavedAddress(p.id)}
                                className="px-2.5 py-1.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 text-[14px] font-bold transition-all cursor-pointer"
                              >
                                Select
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => handleDeleteProfile(p.id)}
                              className="px-2.5 py-1.5 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 text-[14px] font-bold flex items-center space-x-1 transition-all cursor-pointer active:scale-95"
                              title="Delete this login profile"
                            >
                              <Trash2 className="w-3.5 h-3.5 text-red-500" />
                              <span>Delete</span>
                            </button>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>

                {/* Footer Action */}
                <div className="pt-2 flex items-center justify-between border-t border-stone-100">
                  <button
                    type="button"
                    onClick={() => {
                      setShowManageLoginsModal(false);
                      handleOpenAuthModal('signin');
                    }}
                    className="inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-full border border-stone-300 text-stone-700 hover:bg-stone-100 text-[14px] font-bold transition-all cursor-pointer"
                  >
                    <UserPlus className="w-3.5 h-3.5 text-[#E17726]" />
                    <span>+ Add New Login ID</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowManageLoginsModal(false)}
                    className="px-5 py-2 rounded-full bg-stone-900 hover:bg-stone-800 text-white text-[14px] font-bold transition-all cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
