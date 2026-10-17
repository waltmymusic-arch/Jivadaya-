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
import { formatCurrency } from '../utils/formatters';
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
  currency: string;
  onChangeCurrency: (curr: string) => void;
  onBackToShop: () => void;
  onOpenBookDetail?: (bookId: string) => void;
}

type CheckoutStep = 'summary' | 'address' | 'delivery' | 'payment';
type PaymentMethod = 'card' | 'upi' | 'cod' | 'wire';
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
}

const DEFAULT_SAVED_PROFILES: SavedAccountProfile[] = [
  {
    id: 'acc-parth-home',
    profileName: 'Home (Default)',
    name: 'Parth deshmukh',
    email: 'parth.deshmukh@gmail.com',
    phone: '+91 98765 43210',
    streetAddress: 'Classic heights , nr Shani mandir, Balajinagar , pune - 43',
    city: 'Pune',
    state: 'Maharashtra',
    zipCode: '411043',
    country: 'India',
    isVerified: true,
  },
  {
    id: 'acc-parth-work',
    profileName: 'Work / Office',
    name: 'Parth Deshmukh (Work)',
    email: 'parth.work@vedictech.in',
    phone: '+91 98220 11223',
    streetAddress: '402 Vedic Knowledge Park, Shivaji Nagar, Senapati Bapat Road',
    city: 'Pune',
    state: 'Maharashtra',
    zipCode: '411005',
    country: 'India',
    isVerified: true,
  },
  {
    id: 'acc-radhavallabh',
    profileName: 'Temple / Ashram Residence',
    name: 'Radha Vallabh Das (Devotee)',
    email: 'radhavallabh.das@iskcon.org',
    phone: '+91 94225 88990',
    streetAddress: 'ISKCON Temple Center, NVCC, Katraj-Kondhwa Bypass Rd',
    city: 'Pune',
    state: 'Maharashtra',
    zipCode: '411048',
    country: 'India',
    isVerified: true,
  },
  {
    id: 'acc-govind-vrindavan',
    profileName: 'Vrindavan Dham Residence',
    name: 'Govind Krishna Deshmukh',
    email: 'govind.krishna@vrindavan.org',
    phone: '+91 97110 55443',
    streetAddress: 'B-108 Raman Reti Road, Near Krishna Balaram Mandir',
    city: 'Vrindavan',
    state: 'Uttar Pradesh',
    zipCode: '281121',
    country: 'India',
    isVerified: true,
  },
];

export const CheckoutPage: React.FC<CheckoutPageProps> = ({
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onToggleSelectItem,
  onToggleSelectAll,
  onClearCart,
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
      const stored = localStorage.getItem('jivadaya_saved_logins_profiles');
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
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showManageLoginsModal, setShowManageLoginsModal] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'login' | 'signin'>('login');
  const [authEmail, setAuthEmail] = useState('parth.deshmukh@gmail.com');
  const [authPassword, setAuthPassword] = useState('••••••••');
  const [authName, setAuthName] = useState('Parth deshmukh');
  const [authPhone, setAuthPhone] = useState('+91 98765 43210');
  const [authStreetAddress, setAuthStreetAddress] = useState('Classic heights , nr Shani mandir, Balajinagar , pune - 43');
  const [authCity, setAuthCity] = useState('Pune');
  const [authState, setAuthState] = useState('Maharashtra');
  const [authZipCode, setAuthZipCode] = useState('411043');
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
    name: 'Parth deshmukh',
    email: 'parth.deshmukh@gmail.com',
    phone: '+91 98765 43210',
  });

  const [orderingFor, setOrderingFor] = useState<'myself' | 'someone_else'>('myself');

  const [deliveryAddress, setDeliveryAddress] = useState({
    recipientName: 'Parth deshmukh',
    recipientEmail: 'parth.deshmukh@gmail.com',
    recipientPhone: '+91 98765 43210',
    streetAddress: 'Classic heights , nr Shani mandir, Balajinagar , pune - 43',
    country: 'India',
    state: 'Maharashtra',
    city: 'Pune',
    zipCode: '411043',
    alternatePhone: '',
  });

  // Multiple Saved Login ID & Address selection
  const [selectedAddressId, setSelectedAddressId] = useState<string>('acc-parth-home');

  // Save profiles to localStorage on updates
  const persistProfiles = (updated: SavedAccountProfile[]) => {
    setSavedProfiles(updated);
    try {
      localStorage.setItem('jivadaya_saved_logins_profiles', JSON.stringify(updated));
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
      name: yourDetails.name || 'Parth deshmukh',
      email: yourDetails.email || 'parth.deshmukh@gmail.com',
      phone: yourDetails.phone || '+91 98765 43210',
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
    setShowAuthModal(true);
  };

  const handleAuthSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    playSingingBowlSound();
    setIsLoggedIn(true);

    const activeName = authName.trim() || 'Parth deshmukh';
    const activeEmail = authEmail.trim() || 'parth.deshmukh@gmail.com';
    const activePhone = authPhone.trim() || '+91 98765 43210';

    if (authModalMode === 'signin') {
      // REGISTRATION / SIGN IN: Capture complete address and save as persistent ID
      const activeStreet = authStreetAddress.trim() || deliveryAddress.streetAddress || 'Classic heights , nr Shani mandir, Balajinagar , pune - 43';
      const activeCity = authCity.trim() || deliveryAddress.city || 'Pune';
      const activeState = authState.trim() || deliveryAddress.state || 'Maharashtra';
      const activeZip = authZipCode.trim() || deliveryAddress.zipCode || '411043';
      const activeCountry = authCountry.trim() || deliveryAddress.country || 'India';
      const activeLabel = `${activeCity} Residence`;

      const newId = `acc-${Date.now()}`;
      const newProfile: SavedAccountProfile = {
        id: newId,
        profileName: activeLabel,
        name: activeName,
        email: activeEmail,
        phone: activePhone,
        streetAddress: activeStreet,
        city: activeCity,
        state: activeState,
        zipCode: activeZip,
        country: activeCountry,
        isVerified: true,
      };

      const updatedProfiles = [newProfile, ...savedProfiles.filter((p) => p.email.toLowerCase() !== activeEmail.toLowerCase())];
      persistProfiles(updatedProfiles);
      setSelectedAddressId(newId);

      // Autofill all checkout fields immediately
      setYourDetails({
        name: activeName,
        email: activeEmail,
        phone: activePhone,
      });

      setDeliveryAddress({
        recipientName: activeName,
        recipientEmail: activeEmail,
        recipientPhone: activePhone,
        streetAddress: activeStreet,
        city: activeCity,
        state: activeState,
        zipCode: activeZip,
        country: activeCountry,
        alternatePhone: '',
      });

      setOrderingFor('myself');
      setIsEditingDetails(false);
      setShowAuthModal(false);
      setProfileAutofillToast(`🎉 Registered & Saved: ${activeName} (${activeEmail}) — All address & contact fields auto-filled!`);
      setTimeout(() => setProfileAutofillToast(''), 5000);
      return;
    }

    // LOGIN MODE: Find matching profile or assign
    setYourDetails({
      name: activeName,
      email: activeEmail,
      phone: activePhone,
    });

    const existingIndex = savedProfiles.findIndex((p) => p.email.toLowerCase() === activeEmail.toLowerCase());
    let activeId = '';
    let updatedProfiles = [...savedProfiles];

    if (existingIndex >= 0) {
      const existing = savedProfiles[existingIndex];
      activeId = existing.id;
      // Load saved address
      setDeliveryAddress((prev) => ({
        ...prev,
        recipientName: existing.name,
        recipientEmail: existing.email,
        recipientPhone: existing.phone,
        streetAddress: existing.streetAddress || prev.streetAddress,
        city: existing.city || prev.city,
        state: existing.state || prev.state,
        zipCode: existing.zipCode || prev.zipCode,
        country: existing.country || prev.country,
      }));
      setYourDetails({
        name: existing.name,
        email: existing.email,
        phone: existing.phone,
      });
    } else {
      // Create new persistent login profile
      activeId = `acc-login-${Date.now()}`;
      const newProfile: SavedAccountProfile = {
        id: activeId,
        profileName: `${activeName} (${activeEmail.split('@')[0]})`,
        name: activeName,
        email: activeEmail,
        phone: activePhone,
        streetAddress: deliveryAddress.streetAddress || 'Classic heights , nr Shani mandir, Balajinagar , pune - 43',
        city: deliveryAddress.city || 'Pune',
        state: deliveryAddress.state || 'Maharashtra',
        zipCode: deliveryAddress.zipCode || '411043',
        country: deliveryAddress.country || 'India',
        isVerified: true,
      };
      updatedProfiles = [newProfile, ...savedProfiles];
      persistProfiles(updatedProfiles);
    }

    setSelectedAddressId(activeId);
    setOrderingFor('myself');
    setIsEditingDetails(false);
    setShowAuthModal(false);
    setProfileAutofillToast(`🎉 Logged in as ${activeName} (${activeEmail}) — Saved in Login IDs dropdown!`);
    setTimeout(() => setProfileAutofillToast(''), 4500);
  };

  const handleLogout = () => {
    playPageTurnSound();
    setIsLoggedIn(false);
    setIsEditingDetails(true);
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
    fullName: 'Parth deshmukh',
    email: 'parth.deshmukh@gmail.com',
    phone: '+91 98765 43210',
    companyName: '',
    vatNumber: '',
    streetAddress: 'Classic heights , nr Shani mandir, Balajinagar , pune - 43',
    country: 'India',
    state: 'Maharashtra',
    city: 'Pune',
    zipCode: '411043',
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
  const [cardHolderName, setCardHolderName] = useState('Parth Patel');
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
    { id: 'summary', label: 'Order Summary', number: 1, icon: ShoppingBag },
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

  const handleNextStep = () => {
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

  const handleCheckoutNow = (e?: React.SyntheticEvent) => {
    if (e) e.preventDefault();
    if (cartItems.length === 0) return;

    playSingingBowlSound();
    setIsSubmitting(true);

    setTimeout(() => {
      const generatedId = `JVD-${Math.floor(100000 + Math.random() * 900000)}`;
      const currentDate = new Date().toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      });
      setOrderId(generatedId);
      setOrderDate(currentDate);
      setIsSubmitting(false);
      setIsOrderPlaced(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 1200);
  };

  const handleFinishAndReturn = () => {
    playPageTurnSound();
    onClearCart();
    setIsOrderPlaced(false);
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
              <span className="font-cinzel text-xs uppercase tracking-widest text-[#E17726] font-bold block">
                Devotional Order Confirmed • Jai Sri Krishna
              </span>
              <h1 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900 leading-tight">
                Thank You, {orderingFor === 'myself' ? yourDetails.name : (deliveryAddress.recipientName || yourDetails.name)}!
              </h1>
              <p className="text-sm text-stone-600 max-w-lg mx-auto leading-relaxed">
                Your sacred literature order has been received with deep reverence. An authentic archival parcel is being prepared with spiritual care at our sacred store.
              </p>
            </div>

            {/* Order Details Card */}
            <div className="p-6 rounded-2xl bg-amber-50/80 border border-amber-200/80 text-left grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <span className="text-stone-500 block">Sacred Order Reference</span>
                <span className="font-mono font-bold text-stone-900 text-sm tracking-wider">{orderId}</span>
              </div>
              <div>
                <span className="text-stone-500 block">Order Date</span>
                <span className="font-bold text-stone-900 text-sm">{orderDate}</span>
              </div>
              <div>
                <span className="text-stone-500 block">Payment Method</span>
                <span className="font-bold text-stone-900 uppercase">
                  {paymentMethod === 'card' ? 'Credit/Debit Card' : paymentMethod.toUpperCase()} (Verified)
                </span>
              </div>
              <div>
                <span className="text-stone-500 block">Total Amount Paid</span>
                <span className="font-serif font-bold text-[#E17726] text-base">
                  {formatCurrency(grandTotal, currency)}
                </span>
              </div>
              <div className="sm:col-span-2 pt-2 border-t border-amber-200/60">
                <span className="text-stone-500 block">Shipping Destination:</span>
                <p className="font-medium text-stone-800 mt-0.5">
                  {deliveryAddress.streetAddress}, {deliveryAddress.city}, {deliveryAddress.state} {deliveryAddress.zipCode}, {deliveryAddress.country}
                </p>
                {orderingFor === 'someone_else' && (
                  <p className="text-[11px] text-[#E17726] font-semibold mt-1">
                    Recipient: {deliveryAddress.recipientName} ({deliveryAddress.recipientPhone || 'No phone provided'}) • Sent by {yourDetails.name}
                  </p>
                )}
                {!billingSameAsDelivery && (
                  <div className="mt-2 pt-2 border-t border-amber-200/50 text-[11px] text-stone-600">
                    <span className="font-bold text-stone-700 block">Billing Destination:</span>
                    <p>{billingAddress.fullName}{billingAddress.companyName ? ` (${billingAddress.companyName})` : ''} • {billingAddress.streetAddress}, {billingAddress.city}, {billingAddress.state} {billingAddress.zipCode}, {billingAddress.country}</p>
                    {billingAddress.vatNumber && (
                      <p className="text-stone-500 font-mono text-[10px] mt-0.5">VAT / GST: {billingAddress.vatNumber}</p>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Sacred Purport Quote */}
            <div className="p-5 rounded-2xl bg-[#181210] text-amber-100 border border-amber-400/30 text-xs font-serif italic leading-relaxed text-center">
              "The distribution of transcendental knowledge is the highest welfare activity for all living entities."
              <span className="block not-italic font-cinzel text-[10px] text-amber-400 mt-1 uppercase font-bold">
                — Sri Chaitanya Charitamrita
              </span>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
              <button
                type="button"
                onClick={handleFinishAndReturn}
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-[#E17726] via-amber-600 to-orange-700 text-white font-bold text-xs uppercase tracking-wider shadow-xl hover:shadow-orange-600/30 transition-all hover:scale-105 active:scale-95 cursor-pointer"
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
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Navigation Breadcrumbs & Back to Bookstore */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-stone-200 pb-4">
          <button
            type="button"
            onClick={() => {
              playPageTurnSound();
              onBackToShop();
            }}
            className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-stone-100 hover:bg-[#FFF2E5] text-stone-800 hover:text-[#E17726] border border-stone-300 hover:border-[#E17726]/40 transition-all font-bold text-xs uppercase tracking-wider cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Continue Shopping</span>
          </button>

          {/* Breadcrumb Trail */}
          <div className="flex items-center space-x-2 text-xs text-stone-500 font-medium">
            <span className="cursor-pointer hover:text-[#E17726]" onClick={onBackToShop}>
              Sacred Bookstore
            </span>
            <span>/</span>
            <span className="text-[#E17726] font-bold">Express Checkout</span>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* INNOVATIVE & PROFESSIONAL STEPPER BAR (Refined Brown & White Stepper Buttons) */}
        {/* ========================================================================= */}
        <div className="w-full py-1">
          <nav aria-label="Checkout Progress" className="w-full">
            <div className="flex items-center justify-between sm:justify-center gap-1.5 sm:gap-3 md:gap-4 overflow-x-auto no-scrollbar py-2 px-1">
              {steps.map((step, index) => {
                const isActive = currentStep === step.id;
                const isPast = getStepIndex(currentStep) > index;

                return (
                  <React.Fragment key={step.id}>
                    <button
                      type="button"
                      onClick={() => handleGoToStep(step.id)}
                      className={`checkout-stepper-btn ${
                        isActive
                          ? 'bg-white text-[#5A3215] border-[#5A3215] shadow-md ring-2 ring-[#5A3215]/20 font-bold'
                          : 'bg-[#6F401E] text-white border-[#5A3215] hover:bg-[#834C24] hover:border-[#6F401E] shadow-2xs font-semibold'
                      }`}
                    >
                      <span className="flex items-center gap-1.5">
                        <span className={isActive ? 'text-[#6F401E] font-black' : 'text-amber-200/90 font-bold'}>{step.number}.</span>
                        <span>{step.label}</span>
                      </span>
                    </button>

                    {/* Divider Connector between steps */}
                    {index < steps.length - 1 && (
                      <div className="flex items-center text-stone-300 flex-shrink-0">
                        <div
                          className={`h-0.5 w-2 sm:w-4 md:w-6 rounded-full transition-all duration-300 ${
                            isPast ? 'bg-[#6F401E]' : 'bg-stone-300'
                          }`}
                        />
                        <ChevronRight
                          className={`w-3.5 h-3.5 -ml-1 transition-colors ${
                            isPast ? 'text-[#6F401E]' : 'text-stone-400'
                          }`}
                        />
                      </div>
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          </nav>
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
                <div className="p-6 rounded-3xl bg-white border border-stone-200 shadow-sm space-y-6">
                  <div className="flex items-center justify-between border-b border-stone-100 pb-4">
                    <div className="flex items-center space-x-2 font-serif font-bold text-lg text-stone-900">
                      <ShoppingBag className="w-5 h-5 text-[#E17726]" />
                      <span>Sacred Items in Bag ({totalItemCount})</span>
                    </div>

                    {/* Currency Selector */}
                    <div className="flex items-center space-x-2 text-xs">
                      <span className="text-stone-500 font-medium hidden sm:inline">Currency:</span>
                      <select
                        value={currency}
                        onChange={(e) => onChangeCurrency(e.target.value)}
                        className="px-2.5 py-1 rounded-full bg-stone-100 border border-stone-300 text-xs font-bold text-stone-800 focus:outline-none focus:ring-1 focus:ring-[#E17726]"
                      >
                        <option value="USD">USD ($)</option>
                        <option value="INR">INR (₹)</option>
                        <option value="EUR">EUR (€)</option>
                        <option value="GBP">GBP (£)</option>
                      </select>
                    </div>
                  </div>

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
                        <p className="text-xs text-stone-500 max-w-sm mx-auto">
                          Please select literature from our sacred bookstore to proceed with checkout.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={onBackToShop}
                        className="px-6 py-2.5 rounded-full bg-[#E17726] text-white text-xs font-bold uppercase tracking-wider hover:bg-amber-600 transition-all cursor-pointer shadow-md"
                      >
                        Browse Sacred Bookstore
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {/* Select All / Selection Status Header Bar */}
                      <div className="flex items-center justify-between px-3.5 py-2.5 bg-amber-50/70 rounded-2xl border border-amber-200/80 text-xs">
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
                          <span className="font-bold text-stone-800 text-xs">
                            {allSelected ? 'All Items Selected' : 'Select All Items'}
                          </span>
                        </label>

                        <div className="text-[11px] font-semibold text-stone-600">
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
                                  <span className="text-[10px] font-cinzel font-bold text-[#E17726] uppercase tracking-wider">
                                    {item.book.category}
                                  </span>
                                  {!isSelected && (
                                    <span className="text-[10px] font-bold text-amber-800 bg-amber-100/80 px-2 py-0.5 rounded-full border border-amber-200">
                                      Saved in Cart (Unselected)
                                    </span>
                                  )}
                                </div>
                                <h4
                                  onClick={() => onOpenBookDetail && onOpenBookDetail(item.book.id)}
                                  className={`font-serif font-bold text-sm leading-snug truncate cursor-pointer ${
                                    isSelected ? 'text-stone-900 hover:text-[#E17726]' : 'text-stone-600 hover:text-[#E17726]'
                                  }`}
                                >
                                  {item.book.title}
                                </h4>
                                <p className="text-xs text-stone-500 truncate">
                                  By {item.book.author}
                                </p>
                                <div className="flex items-center space-x-2 text-[11px] font-bold text-[#E17726]">
                                  <span>{formatCurrency(item.book.price, currency)} each</span>
                                  <span className="text-stone-300">•</span>
                                  <span className="text-stone-600 font-normal">{item.book.pages} Pages</span>
                                </div>

                                {item.dedicationName && (
                                  <p className="text-[10px] text-amber-800 italic flex items-center space-x-1 pt-0.5">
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

                                <span className="px-3 text-xs font-bold text-stone-900 min-w-[28px] text-center">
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
                                <span className={`font-serif font-bold text-sm ${isSelected ? 'text-stone-900' : 'text-stone-500 line-through'}`}>
                                  {formatCurrency(item.book.price * item.quantity, currency)}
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
                    <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-center justify-between gap-3">
                      <div className="flex items-center space-x-2">
                        <ShoppingBag className="w-4 h-4 text-[#E17726] flex-shrink-0" />
                        <span>All items are currently unchecked. Please tick at least one item to proceed to address.</span>
                      </div>
                      <button
                        type="button"
                        onClick={handleSelectAllToggle}
                        className="px-3 py-1 rounded-full bg-[#E17726] text-white text-xs font-bold whitespace-nowrap hover:bg-amber-600 transition-colors cursor-pointer"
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
                        className={`group relative overflow-hidden px-8 py-3.5 rounded-full text-white text-xs sm:text-sm font-extrabold tracking-wider uppercase shadow-xl transition-all flex items-center space-x-2.5 cursor-pointer border ${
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
                {/* BOX 1: YOUR DETAILS BOX */}
                <div className="p-6 sm:p-7 rounded-3xl bg-white border border-stone-200 shadow-sm space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-stone-100 pb-3 gap-3">
                    {/* Left: Section Title & Purchaser Information */}
                    <div className="flex items-center space-x-2 flex-wrap gap-y-1">
                      <User className="w-5 h-5 text-[#E17726]" />
                      <h3 className="font-serif font-bold text-lg text-stone-900">
                        Your details
                      </h3>
                      <span className="text-[11px] font-semibold text-stone-600 bg-stone-100 px-2.5 py-0.5 rounded-full">
                        Purchaser Information
                      </span>
                      {isLoggedIn && (
                        <span className="inline-flex items-center space-x-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                          <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                          <span>Logged In</span>
                        </span>
                      )}
                    </div>

                    {/* Right Corner: Login or Sign In buttons */}
                    <div className="flex items-center space-x-2">
                      {!isLoggedIn ? (
                        <div className="flex items-center space-x-2">
                          <button
                            type="button"
                            onClick={() => handleOpenAuthModal('login')}
                            className="inline-flex items-center space-x-1.5 px-3.5 py-1.5 rounded-full bg-[#E17726] hover:bg-[#c35b18] text-white text-xs font-bold shadow-xs hover:shadow transition-all cursor-pointer group active:scale-95"
                          >
                            <LogIn className="w-3.5 h-3.5 text-white/90 group-hover:translate-x-0.5 transition-transform" />
                            <span>Login</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => handleOpenAuthModal('signin')}
                            className="inline-flex items-center space-x-1.5 px-3.5 py-1.5 rounded-full bg-amber-50 hover:bg-amber-100 text-[#E17726] border border-amber-300/80 text-xs font-bold shadow-2xs hover:shadow-xs transition-all cursor-pointer active:scale-95"
                          >
                            <UserPlus className="w-3.5 h-3.5 text-[#E17726]" />
                            <span>Sign In</span>
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center space-x-2">
                          <button
                            type="button"
                            onClick={() => setIsEditingDetails(!isEditingDetails)}
                            className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-lg text-stone-600 hover:text-stone-900 bg-stone-100 hover:bg-stone-200 text-xs font-medium transition-all cursor-pointer"
                          >
                            <Edit3 className="w-3 h-3" />
                            <span>{isEditingDetails ? 'Lock Details' : 'Edit Info'}</span>
                          </button>
                          <button
                            type="button"
                            onClick={handleLogout}
                            className="text-[11px] text-stone-400 hover:text-rose-600 font-medium transition-colors cursor-pointer underline"
                          >
                            Sign out
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Logged in Welcome Banner */}
                  {isLoggedIn && !isEditingDetails ? (
                    <motion.div
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-4 rounded-2xl bg-gradient-to-r from-amber-50/90 via-orange-50/50 to-stone-50 border border-amber-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-2xs"
                    >
                      <div className="flex items-center space-x-3.5">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#E17726] to-amber-500 text-white font-serif font-bold text-sm flex items-center justify-center shadow-xs flex-shrink-0">
                          {yourDetails.name ? yourDetails.name.slice(0, 2).toUpperCase() : 'PD'}
                        </div>
                        <div>
                          <div className="flex items-center space-x-2">
                            <h4 className="font-serif font-bold text-sm text-stone-900">
                              {yourDetails.name || 'Parth deshmukh'}
                            </h4>
                            <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-100/80 px-2 py-0.5 rounded-full">
                              Verified Account
                            </span>
                          </div>
                          <p className="text-xs text-stone-600 flex items-center space-x-2 pt-0.5">
                            <span>{yourDetails.email || 'parth.deshmukh@gmail.com'}</span>
                            <span className="text-stone-300">•</span>
                            <span>{yourDetails.phone || '+91 98765 43210'}</span>
                          </p>
                        </div>
                      </div>
                      <div className="text-left sm:text-right text-[11px] text-amber-900/80 bg-white/80 sm:bg-transparent p-2 sm:p-0 rounded-xl sm:rounded-none border sm:border-0 border-amber-200/60">
                        <span className="font-bold text-emerald-800 block">✓ Details auto-filled</span>
                        <span className="text-stone-500">Select recipient option below</span>
                      </div>
                    </motion.div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {/* Your name */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-stone-700 flex items-center space-x-1">
                          <User className="w-3 h-3 text-[#E17726]" />
                          <span>Your name *</span>
                        </label>
                        <input
                          type="text"
                          required
                          value={yourDetails.name}
                          onChange={(e) => setYourDetails((prev) => ({ ...prev, name: e.target.value }))}
                          placeholder="e.g. Parth deshmukh"
                          className="w-full px-4 py-2.5 rounded-xl border border-stone-300 text-xs text-stone-900 bg-stone-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#E17726]/40 transition-all"
                        />
                      </div>

                      {/* Your email id */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-stone-700 flex items-center space-x-1">
                          <Mail className="w-3 h-3 text-[#E17726]" />
                          <span>Your email id *</span>
                        </label>
                        <input
                          type="email"
                          required
                          value={yourDetails.email}
                          onChange={(e) => setYourDetails((prev) => ({ ...prev, email: e.target.value }))}
                          placeholder="e.g. waltmymusic@gmail.com"
                          className="w-full px-4 py-2.5 rounded-xl border border-stone-300 text-xs text-stone-900 bg-stone-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#E17726]/40 transition-all"
                        />
                      </div>

                      {/* Your number */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-stone-700 flex items-center space-x-1">
                          <Phone className="w-3 h-3 text-[#E17726]" />
                          <span>Your number *</span>
                        </label>
                        <input
                          type="tel"
                          required
                          value={yourDetails.phone}
                          onChange={(e) => setYourDetails((prev) => ({ ...prev, phone: e.target.value }))}
                          placeholder="e.g. +91 98765 43210"
                          className="w-full px-4 py-2.5 rounded-xl border border-stone-300 text-xs text-stone-900 bg-stone-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#E17726]/40 transition-all"
                        />
                      </div>
                    </div>
                  )}

                  {!isLoggedIn && (
                    <div className="text-[11px] text-stone-500 bg-stone-50 p-2.5 rounded-xl border border-stone-200/80 flex items-center justify-between">
                      <span>💡 <strong>Quick Checkout:</strong> Click <strong>Login</strong> or <strong>Sign In</strong> above to skip typing purchaser details.</span>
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

                {/* BOX 2: DELIVERY ADDRESS BOX */}
                <div className="p-6 sm:p-7 rounded-3xl bg-white border border-stone-200 shadow-sm space-y-5">
                  <div className="flex items-center justify-between border-b border-stone-100 pb-3">
                    <div className="flex items-center space-x-2">
                      <MapPin className="w-5 h-5 text-[#E17726]" />
                      <h3 className="font-serif font-bold text-lg text-stone-900">
                        Delivery address
                      </h3>
                    </div>
                    <span className="text-[11px] font-semibold text-stone-500 bg-stone-100 px-2.5 py-1 rounded-full">
                      Destination & Recipient
                    </span>
                  </div>

                  {/* Recipient Selection */}
                  <div className="space-y-3">
                    <span className="text-xs font-bold text-stone-700 block uppercase tracking-wider">
                      Delivery Recipient
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {/* Checkbox: I'm ordering for myself */}
                      <label
                        onClick={() => {
                          setOrderingFor('myself');
                          setBillingSameAsDelivery(true);
                          setYourDetails((prev) => ({
                            name: prev.name || 'Parth deshmukh',
                            email: prev.email || 'parth.deshmukh@gmail.com',
                            phone: prev.phone || '+91 98765 43210',
                          }));
                          setBillingAddress((prev) => ({
                            ...prev,
                            fullName: yourDetails.name || prev.fullName || 'Parth deshmukh',
                            email: yourDetails.email || prev.email || 'parth.deshmukh@gmail.com',
                            phone: yourDetails.phone || prev.phone || '+91 98765 43210',
                          }));
                        }}
                        className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex items-center space-x-3 select-none ${
                          orderingFor === 'myself'
                            ? 'bg-amber-50/80 border-[#E17726] ring-1 ring-[#E17726] shadow-2xs'
                            : 'bg-stone-50 border-stone-200 hover:bg-stone-100'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={orderingFor === 'myself'}
                          onChange={() => {
                            setOrderingFor('myself');
                            setBillingSameAsDelivery(true);
                            setYourDetails((prev) => ({
                              name: prev.name || 'Parth deshmukh',
                              email: prev.email || 'parth.deshmukh@gmail.com',
                              phone: prev.phone || '+91 98765 43210',
                            }));
                            setBillingAddress((prev) => ({
                              ...prev,
                              fullName: yourDetails.name || prev.fullName || 'Parth deshmukh',
                              email: yourDetails.email || prev.email || 'parth.deshmukh@gmail.com',
                              phone: yourDetails.phone || prev.phone || '+91 98765 43210',
                            }));
                          }}
                          className="w-4 h-4 rounded text-[#E17726] focus:ring-[#E17726] accent-[#E17726]"
                        />
                        <div>
                          <span className="text-xs font-bold text-stone-900 block">
                            I'm ordering for myself
                          </span>
                          <span className="text-[11px] text-stone-500">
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
                            fullName: yourDetails.name || prev.fullName || 'Parth deshmukh',
                            email: yourDetails.email || prev.email || 'parth.deshmukh@gmail.com',
                            phone: yourDetails.phone || prev.phone || '+91 98765 43210',
                          }));
                        }}
                        className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex items-center space-x-3 select-none ${
                          orderingFor === 'someone_else'
                            ? 'bg-amber-50/80 border-[#E17726] ring-1 ring-[#E17726] shadow-2xs'
                            : 'bg-stone-50 border-stone-200 hover:bg-stone-100'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={orderingFor === 'someone_else'}
                          onChange={() => {
                            setOrderingFor('someone_else');
                            setBillingSameAsDelivery(false);
                            setBillingAddress((prev) => ({
                              ...prev,
                              fullName: yourDetails.name || prev.fullName || 'Parth deshmukh',
                              email: yourDetails.email || prev.email || 'parth.deshmukh@gmail.com',
                              phone: yourDetails.phone || prev.phone || '+91 98765 43210',
                            }));
                          }}
                          className="w-4 h-4 rounded text-[#E17726] focus:ring-[#E17726] accent-[#E17726]"
                        />
                        <div>
                          <span className="text-xs font-bold text-stone-900 block">
                            I'm ordering for someone else
                          </span>
                          <span className="text-[11px] text-stone-500">
                            Enter recipient name, contact & delivery address
                          </span>
                        </div>
                      </label>
                    </div>

                    {/* Small Saved ID & Address Selector Dropdown */}
                    <div className="pt-2.5 space-y-2">
                      <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                        <label className="text-xs font-bold text-stone-700 flex items-center space-x-1.5 flex-shrink-0">
                          <KeyRound className="w-3.5 h-3.5 text-[#E17726]" />
                          <span>Saved Login ID & Address:</span>
                        </label>
                        <div className="flex items-center gap-1.5 flex-1 max-w-xl">
                          <select
                            value={selectedAddressId}
                            onChange={(e) => handleSelectSavedAddress(e.target.value)}
                            className="w-full px-3.5 py-2 rounded-xl border border-stone-300 bg-stone-50/90 text-xs font-semibold text-stone-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#E17726]/50 cursor-pointer shadow-2xs transition-all"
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
                              className="inline-flex items-center space-x-1 px-2.5 py-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 text-xs font-semibold shadow-2xs transition-all cursor-pointer flex-shrink-0"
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
                            className="inline-flex items-center space-x-1 px-2.5 py-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 border border-stone-200 text-xs font-semibold shadow-2xs transition-all cursor-pointer flex-shrink-0"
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
                          className="p-2.5 rounded-xl bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-300/80 flex items-center justify-between text-xs text-emerald-900 shadow-2xs"
                        >
                          <div className="flex items-center space-x-2 font-medium">
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                            <span>{profileAutofillToast}</span>
                          </div>
                          <span className="text-[10px] uppercase font-bold bg-emerald-600 text-white px-2 py-0.5 rounded-md">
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
                            <label className="text-xs font-bold text-stone-700 flex items-center space-x-1">
                              <User className="w-3 h-3 text-[#E17726]" />
                              <span>Recipient Name *</span>
                            </label>
                            <input
                              type="text"
                              required
                              value={deliveryAddress.recipientName}
                              onChange={(e) => setDeliveryAddress((prev) => ({ ...prev, recipientName: e.target.value }))}
                              placeholder="e.g. Radhanath Das"
                              className="w-full px-4 py-2.5 rounded-xl border border-stone-300 text-xs text-stone-900 bg-stone-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#E17726]/40 transition-all"
                            />
                          </div>

                          <div className="space-y-1.5">
                            <label className="text-xs font-bold text-stone-700 flex items-center space-x-1">
                              <Mail className="w-3 h-3 text-[#E17726]" />
                              <span>Recipient Email id *</span>
                            </label>
                            <input
                              type="email"
                              required
                              value={deliveryAddress.recipientEmail}
                              onChange={(e) => setDeliveryAddress((prev) => ({ ...prev, recipientEmail: e.target.value }))}
                              placeholder="e.g. devotee.friend@vedicwisdom.org"
                              className="w-full px-4 py-2.5 rounded-xl border border-stone-300 text-xs text-stone-900 bg-stone-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#E17726]/40 transition-all"
                            />
                          </div>

                          <div className="space-y-1.5 sm:col-span-2">
                            <label className="text-xs font-bold text-stone-700 flex items-center space-x-1">
                              <Phone className="w-3 h-3 text-[#E17726]" />
                              <span>Recipient Phone Number *</span>
                            </label>
                            <input
                              type="tel"
                              required
                              value={deliveryAddress.recipientPhone}
                              onChange={(e) => setDeliveryAddress((prev) => ({ ...prev, recipientPhone: e.target.value }))}
                              placeholder="e.g. +91 98765 43210"
                              className="w-full px-4 py-2.5 rounded-xl border border-stone-300 text-xs text-stone-900 bg-stone-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#E17726]/40 transition-all"
                            />
                          </div>
                        </>
                      )}

                      {/* STREET ADDRESS WITH GOOGLE MAPS OPTION IN FRONT */}
                      <div className="sm:col-span-2 space-y-1.5">
                        <div className="flex items-center justify-between">
                          <label className="text-xs font-bold text-stone-700 flex items-center space-x-1">
                            <MapPin className="w-3.5 h-3.5 text-[#E17726]" />
                            <span>Street address *</span>
                          </label>

                          {/* IN FRONT OF STREET ADDRESS: GOOGLE MAPS OPTION BUTTON */}
                          <button
                            type="button"
                            onClick={handleOpenGoogleMaps}
                            className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-lg bg-gradient-to-r from-emerald-50 to-teal-50 hover:from-emerald-100 hover:to-teal-100 text-emerald-900 border border-emerald-300/90 text-xs font-bold shadow-2xs hover:shadow-xs transition-all cursor-pointer group active:scale-95"
                            title="Click to auto-fill address from Google Maps or GPS"
                          >
                            <div className="w-4 h-4 rounded-full bg-white shadow-2xs flex items-center justify-center">
                              <Compass className="w-2.5 h-2.5 text-rose-500 group-hover:rotate-45 transition-transform" />
                            </div>
                            <span className="text-[11px] font-bold">Google Maps</span>
                            <span className="text-[10px] bg-emerald-600 text-white font-extrabold px-1.5 py-0.5 rounded-sm uppercase tracking-wider">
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
                            className="w-full pl-4 pr-24 py-2.5 rounded-xl border border-stone-300 text-xs text-stone-900 bg-stone-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#E17726]/40 transition-all"
                          />
                          <button
                            type="button"
                            onClick={handleOpenGoogleMaps}
                            className="absolute right-2 top-1/2 -translate-y-1/2 px-2.5 py-1 rounded-lg bg-stone-100 hover:bg-emerald-50 text-stone-700 hover:text-emerald-800 text-[10px] font-bold transition-all border border-stone-200 cursor-pointer flex items-center space-x-1"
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
                            className="p-2 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] font-semibold flex items-center space-x-1.5"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                            <span>{mapsAutofillSuccess}</span>
                          </motion.div>
                        )}
                      </div>

                      {/* COUNTRY */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-stone-700">Country *</label>
                        <select
                          value={deliveryAddress.country}
                          onChange={(e) => handleDeliveryCountryChange(e.target.value)}
                          className="w-full px-4 py-2.5 rounded-xl border border-stone-300 text-xs text-stone-900 bg-stone-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#E17726]/40 transition-all cursor-pointer"
                        >
                          {Array.from(new Set([...Object.keys(LOCATION_DATA), ...(deliveryAddress.country ? [deliveryAddress.country] : [])])).map((c) => (
                            <option key={c} value={c}>{c}</option>
                          ))}
                        </select>
                      </div>

                      {/* STATE (DROPDOWN) */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-stone-700">State *</label>
                        <select
                          value={deliveryAddress.state}
                          onChange={(e) => handleDeliveryStateChange(e.target.value)}
                          className="w-full px-4 py-2.5 rounded-xl border border-stone-300 text-xs text-stone-900 bg-stone-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#E17726]/40 transition-all cursor-pointer"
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
                          <label className="text-xs font-bold text-stone-700">Zip code *</label>
                          <span className="text-[10px] text-[#E17726] font-semibold flex items-center space-x-0.5">
                            <Sparkles className="w-2.5 h-2.5 inline" />
                            <span>Auto-fills Country, State & City</span>
                          </span>
                        </div>
                        <input
                          type="text"
                          required
                          value={deliveryAddress.zipCode}
                          onChange={(e) => handleDeliveryZipChange(e.target.value)}
                          placeholder="e.g. 411043 or 281121"
                          className="w-full px-4 py-2.5 rounded-xl border border-stone-300 text-xs text-stone-900 bg-stone-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#E17726]/40 transition-all"
                        />
                      </div>

                      {/* CITY (DROPDOWN) */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-stone-700">City *</label>
                        <select
                          value={deliveryAddress.city}
                          onChange={(e) => setDeliveryAddress((prev) => ({ ...prev, city: e.target.value }))}
                          className="w-full px-4 py-2.5 rounded-xl border border-stone-300 text-xs text-stone-900 bg-stone-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#E17726]/40 transition-all cursor-pointer"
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
                        <label className="text-xs font-bold text-stone-700 flex items-center space-x-1">
                          <Phone className="w-3 h-3 text-stone-400" />
                          <span>Alternate ph no (Optional)</span>
                        </label>
                        <input
                          type="tel"
                          value={deliveryAddress.alternatePhone}
                          onChange={(e) => setDeliveryAddress((prev) => ({ ...prev, alternatePhone: e.target.value }))}
                          placeholder="e.g. +91 98765 43210 (in case primary is unreachable)"
                          className="w-full px-4 py-2.5 rounded-xl border border-stone-300 text-xs text-stone-900 bg-stone-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#E17726]/40 transition-all"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* STEP ACTIONS */}
                <div className="flex items-center justify-between pt-2">
                  <button
                    type="button"
                    onClick={handlePrevStep}
                    className="px-6 py-2.5 rounded-full border border-stone-300 text-stone-700 text-xs font-bold tracking-wider hover:bg-stone-100 transition-all flex items-center space-x-1.5 cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Back to Summary</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleNextStep}
                    className="group relative overflow-hidden px-8 py-3.5 rounded-full bg-gradient-to-r from-amber-500 via-[#E17726] to-orange-600 text-white text-xs sm:text-sm font-extrabold tracking-wider uppercase shadow-xl shadow-orange-500/25 hover:shadow-2xl hover:shadow-orange-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center space-x-2.5 cursor-pointer border border-amber-300/30"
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
                {/* BOX 1: DELIVERY METHOD */}
                <div className="p-6 rounded-3xl bg-white border border-stone-200 shadow-sm space-y-4">
                  <div className="flex items-center space-x-2.5 border-b border-stone-100 pb-3">
                    <div className="w-8 h-8 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-[#E17726]">
                      <Truck className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="font-serif font-bold text-base sm:text-lg text-stone-900 leading-tight">
                        Delivery Method
                      </h3>
                      <p className="text-[11px] text-stone-500">Choose your preferred sacred transit or pickup option</p>
                    </div>
                  </div>

                  <div className="space-y-3 pt-1">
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
                          <span className="font-bold text-stone-900 text-sm block">
                            Delivery 19 kg plus
                          </span>
                          <span className="text-[11px] text-stone-500">
                            Standard surface parcel transit across India
                          </span>
                        </div>
                      </div>
                      <span className="font-bold font-serif text-stone-900 text-sm sm:text-base">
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
                          <span className="font-bold text-stone-900 text-sm block">
                            Self Pickup from Jivadaya Warehouse
                          </span>
                          <span className="text-[11px] text-stone-500">
                            Collect order in person from Jivadaya central distribution centre
                          </span>
                        </div>
                      </div>
                      <span className="font-bold font-serif text-emerald-600 text-sm sm:text-base">
                        Free
                      </span>
                    </div>
                  </div>
                </div>

                {/* BOX 2: BILLING ADDRESS */}
                <div className="p-6 rounded-3xl bg-white border border-stone-200 shadow-sm space-y-4">
                  <div className="flex items-center justify-between border-b border-stone-100 pb-3">
                    <div className="flex items-center space-x-2.5">
                      <div className="w-8 h-8 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-[#E17726]">
                        <FileText className="w-4 h-4" />
                      </div>
                      <div>
                        <h3 className="font-serif font-bold text-base sm:text-lg text-stone-900 leading-tight">
                          Billing Address
                        </h3>
                        <p className="text-[11px] text-stone-500">Invoice details and tax billing destination</p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    {/* CONDITION 1: ONLY SHOW "Same as above delivery address" TOGGLE IF ORDERING FOR MYSELF */}
                    {orderingFor === 'myself' && (
                      <div className="flex items-center justify-between p-3.5 rounded-2xl bg-amber-50/60 border border-amber-200/80">
                        <div>
                          <span className="text-xs font-bold text-stone-900 block">
                            Same as above delivery address
                          </span>
                          <span className="text-[11px] text-stone-500">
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
                                fullName: yourDetails.name || prev.fullName || 'Parth deshmukh',
                                email: yourDetails.email || prev.email || 'parth.deshmukh@gmail.com',
                                phone: yourDetails.phone || prev.phone || '+91 98765 43210',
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
                          <span className="text-xs font-bold text-stone-800 uppercase tracking-wider block">
                            {orderingFor === 'someone_else' ? 'Purchaser Billing Information & Address' : 'Custom Billing Address Details'}
                          </span>
                          <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full flex items-center space-x-1">
                            <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                            <span>Name, Email & Number Auto-filled</span>
                          </span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                          {/* Full Name */}
                          <div className="space-y-1">
                            <label className="text-xs font-semibold text-stone-700 flex items-center space-x-1">
                              <User className="w-3 h-3 text-[#E17726]" />
                              <span>Billing Full Name *</span>
                            </label>
                            <input
                              type="text"
                              value={billingAddress.fullName}
                              onChange={(e) => setBillingAddress((prev) => ({ ...prev, fullName: e.target.value }))}
                              placeholder="e.g. Parth deshmukh"
                              className="w-full px-3.5 py-2 rounded-xl border border-stone-300 text-xs text-stone-900 bg-white focus:outline-none focus:ring-2 focus:ring-[#E17726]/40"
                            />
                          </div>

                          {/* Email */}
                          <div className="space-y-1">
                            <label className="text-xs font-semibold text-stone-700 flex items-center space-x-1">
                              <Mail className="w-3 h-3 text-[#E17726]" />
                              <span>Billing Email Address *</span>
                            </label>
                            <input
                              type="email"
                              value={billingAddress.email}
                              onChange={(e) => setBillingAddress((prev) => ({ ...prev, email: e.target.value }))}
                              placeholder="e.g. parth.deshmukh@gmail.com"
                              className="w-full px-3.5 py-2 rounded-xl border border-stone-300 text-xs text-stone-900 bg-white focus:outline-none focus:ring-2 focus:ring-[#E17726]/40"
                            />
                          </div>

                          {/* Phone */}
                          <div className="space-y-1 sm:col-span-2">
                            <label className="text-xs font-semibold text-stone-700 flex items-center space-x-1">
                              <Phone className="w-3 h-3 text-[#E17726]" />
                              <span>Billing Phone Number *</span>
                            </label>
                            <input
                              type="tel"
                              value={billingAddress.phone}
                              onChange={(e) => setBillingAddress((prev) => ({ ...prev, phone: e.target.value }))}
                              placeholder="e.g. +91 98765 43210"
                              className="w-full px-3.5 py-2 rounded-xl border border-stone-300 text-xs text-stone-900 bg-white focus:outline-none focus:ring-2 focus:ring-[#E17726]/40"
                            />
                          </div>

                          {/* Company Details */}
                          <div className="space-y-1">
                            <label className="text-xs font-semibold text-stone-700 flex items-center space-x-1">
                              <Building2 className="w-3.5 h-3.5 text-[#E17726]" />
                              <span>Company Details (Optional)</span>
                            </label>
                            <input
                              type="text"
                              value={billingAddress.companyName}
                              onChange={(e) => setBillingAddress((prev) => ({ ...prev, companyName: e.target.value }))}
                              placeholder="e.g. Vedic Trust / ISKCON Temple Org"
                              className="w-full px-3.5 py-2 rounded-xl border border-stone-300 text-xs text-stone-900 bg-white focus:outline-none focus:ring-2 focus:ring-[#E17726]/40"
                            />
                          </div>

                          {/* VAT / Tax ID */}
                          <div className="space-y-1">
                            <label className="text-xs font-semibold text-stone-700 flex items-center space-x-1">
                              <FileText className="w-3.5 h-3.5 text-[#E17726]" />
                              <span>VAT / GST Number (Optional)</span>
                            </label>
                            <input
                              type="text"
                              value={billingAddress.vatNumber}
                              onChange={(e) => setBillingAddress((prev) => ({ ...prev, vatNumber: e.target.value }))}
                              placeholder="e.g. GSTIN 27AAAAA0000A1Z5"
                              className="w-full px-3.5 py-2 rounded-xl border border-stone-300 text-xs text-stone-900 bg-white focus:outline-none focus:ring-2 focus:ring-[#E17726]/40"
                            />
                          </div>

                          {/* Billing Street Address */}
                          <div className="sm:col-span-2 space-y-1">
                            <label className="text-xs font-semibold text-stone-700 flex items-center space-x-1">
                              <MapPin className="w-3 h-3 text-[#E17726]" />
                              <span>Billing Street Address *</span>
                            </label>
                            <input
                              type="text"
                              value={billingAddress.streetAddress}
                              onChange={(e) => setBillingAddress((prev) => ({ ...prev, streetAddress: e.target.value }))}
                              placeholder="Enter billing street address (House/Flat No., Street, City area)"
                              className="w-full px-3.5 py-2 rounded-xl border border-stone-300 text-xs text-stone-900 bg-white focus:outline-none focus:ring-2 focus:ring-[#E17726]/40"
                            />
                          </div>

                          {/* Country */}
                          <div className="space-y-1">
                            <label className="text-xs font-semibold text-stone-700">Country *</label>
                            <select
                              value={billingAddress.country}
                              onChange={(e) => handleBillingCountryChange(e.target.value)}
                              className="w-full px-3.5 py-2 rounded-xl border border-stone-300 text-xs text-stone-900 bg-white focus:outline-none focus:ring-2 focus:ring-[#E17726]/40 cursor-pointer"
                            >
                              {Array.from(new Set([...Object.keys(LOCATION_DATA), ...(billingAddress.country ? [billingAddress.country] : [])])).map((c) => (
                                <option key={c} value={c}>{c}</option>
                              ))}
                            </select>
                          </div>

                          {/* State */}
                          <div className="space-y-1">
                            <label className="text-xs font-semibold text-stone-700">State *</label>
                            <select
                              value={billingAddress.state}
                              onChange={(e) => handleBillingStateChange(e.target.value)}
                              className="w-full px-3.5 py-2 rounded-xl border border-stone-300 text-xs text-stone-900 bg-white focus:outline-none focus:ring-2 focus:ring-[#E17726]/40 cursor-pointer"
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
                            <label className="text-xs font-semibold text-stone-700">City *</label>
                            <select
                              value={billingAddress.city}
                              onChange={(e) => setBillingAddress((prev) => ({ ...prev, city: e.target.value }))}
                              className="w-full px-3.5 py-2 rounded-xl border border-stone-300 text-xs text-stone-900 bg-white focus:outline-none focus:ring-2 focus:ring-[#E17726]/40 cursor-pointer"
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
                              <label className="text-xs font-semibold text-stone-700">Postal / ZIP Code *</label>
                              <span className="text-[10px] text-[#E17726] font-medium flex items-center space-x-0.5">
                                <Sparkles className="w-2.5 h-2.5 inline" />
                                <span>Auto-fills Location</span>
                              </span>
                            </div>
                            <input
                              type="text"
                              value={billingAddress.zipCode}
                              onChange={(e) => handleBillingZipChange(e.target.value)}
                              placeholder="e.g. 411043 or 281121"
                              className="w-full px-3.5 py-2 rounded-xl border border-stone-300 text-xs text-stone-900 bg-white focus:outline-none focus:ring-2 focus:ring-[#E17726]/40"
                            />
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </div>
                </div>

                {/* BOX 3: SPECIAL DEVOTIONAL HANDLING INSTRUCTIONS */}
                <div className="p-6 rounded-3xl bg-white border border-stone-200 shadow-sm space-y-3">
                  <label className="text-xs font-bold text-stone-700 block">
                    Special Devotional Handling Instructions (Optional)
                  </label>
                  <textarea
                    rows={2}
                    value={deliveryNotes}
                    onChange={(e) => setDeliveryNotes(e.target.value)}
                    placeholder="e.g. Leave with temple reception, handle with pure hands, include gift wrapping..."
                    className="w-full px-4 py-2.5 rounded-xl border border-stone-300 text-xs text-stone-900 bg-stone-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#E17726]/40 resize-none transition-all"
                  />
                </div>

                {/* STEP ACTIONS */}
                <div className="pt-2 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={handlePrevStep}
                    className="px-6 py-2.5 rounded-full border border-stone-300 text-stone-700 text-xs font-bold tracking-wider hover:bg-stone-100 transition-all flex items-center space-x-1.5 cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Back to Address</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleNextStep}
                    className="group relative overflow-hidden px-8 py-3.5 rounded-full bg-gradient-to-r from-amber-500 via-[#E17726] to-orange-600 text-white text-xs sm:text-sm font-extrabold tracking-wider uppercase shadow-xl shadow-orange-500/25 hover:shadow-2xl hover:shadow-orange-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center space-x-2.5 cursor-pointer border border-amber-300/30"
                  >
                    <span className="relative z-10">Continue to Payment</span>
                    <ArrowRight className="w-4 h-4 relative z-10 group-hover:translate-x-1 transition-transform" />
                    <span className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 4: PAYMENT PANEL */}
            {currentStep === 'payment' && (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="space-y-6"
              >
                <div className="uiverse-payment-card max-w-[460px] mx-auto p-6 sm:p-7 border border-stone-100 shadow-[0px_187px_75px_rgba(0,0,0,0.01),0px_105px_63px_rgba(0,0,0,0.04),0px_47px_47px_rgba(0,0,0,0.07),0px_12px_26px_rgba(0,0,0,0.08)] rounded-[26px] bg-white space-y-5">
                  {/* Top Payment Options: PayPal, Apple Pay, GPay (matching Image exactly) */}
                  <div className="grid grid-cols-3 gap-3">
                    {/* PayPal Button */}
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('upi')}
                      className={`h-[54px] rounded-[11px] bg-[#f2f2f2] hover:bg-[#e8e8e8] transition-all flex items-center justify-center p-2 cursor-pointer border ${
                        paymentMethod === 'upi' ? 'ring-2 ring-blue-500 bg-white shadow-sm' : 'border-transparent'
                      }`}
                      title="Pay with PayPal / Digital Wallet"
                    >
                      <span className="font-sans font-bold text-sm tracking-tight flex items-center">
                        <span className="text-[#003087] italic font-black text-base mr-0.5">P</span>
                        <span className="text-[#0079C1] italic font-bold">PayPal</span>
                      </span>
                    </button>

                    {/* Apple Pay Button */}
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('card')}
                      className={`h-[54px] rounded-[11px] bg-[#f2f2f2] hover:bg-[#e8e8e8] transition-all flex items-center justify-center p-2 cursor-pointer border ${
                        paymentMethod === 'card' ? 'ring-2 ring-black bg-white shadow-sm' : 'border-transparent'
                      }`}
                      title="Pay with Apple Pay"
                    >
                      <span className="font-sans font-bold text-sm tracking-tight text-black flex items-center">
                        <svg className="w-4 h-4 mr-1 fill-black" viewBox="0 0 170 170">
                          <path d="M150.37 130.25c-2.45 5.66-5.35 10.87-8.71 15.66-4.58 6.53-8.33 11.05-11.22 13.56-4.48 4.12-9.28 6.23-14.42 6.35-3.69 0-8.14-1.05-13.32-3.18-5.19-2.12-9.97-3.17-14.34-3.17-4.58 0-9.49 1.05-14.75 3.17-5.26 2.13-9.5 3.24-12.74 3.35-4.35.13-9.16-1.9-14.42-6.08-3.7-3.08-7.71-7.96-12.03-14.64-5.99-9.35-10.74-20.1-14.26-32.26-3.52-12.16-5.28-23.47-5.28-33.94 0-14.79 3.52-27.05 10.57-36.79 7.05-9.74 16.03-14.73 26.96-14.97 4.9 0 10.42 1.34 16.54 4.01 6.13 2.68 10.02 4.07 11.7 4.19 1.45 0 5.61-1.45 12.49-4.35 6.87-2.9 12.56-4.23 17.06-4 12.63.63 22.78 5.17 30.45 13.62-11.05 6.69-16.45 15.82-16.19 27.38.26 9.07 3.73 16.73 10.41 22.98 6.68 6.25 14.51 9.77 23.49 10.57-2.22 6.72-4.8 13.25-7.75 19.59zM119.22 31.84c0-7.39 2.67-14.46 8.01-21.21 5.34-6.75 11.95-10.63 19.82-11.63.13 1.15.2 2.12.2 2.92 0 7.39-2.73 14.42-8.2 21.1-5.46 6.67-12.06 10.46-19.83 11.36z" />
                        </svg>
                        <span>Pay</span>
                      </span>
                    </button>

                    {/* Google Pay Button */}
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('upi')}
                      className={`h-[54px] rounded-[11px] bg-[#f2f2f2] hover:bg-[#e8e8e8] transition-all flex items-center justify-center p-2 cursor-pointer border ${
                        paymentMethod === 'upi' ? 'ring-2 ring-emerald-500 bg-white shadow-sm' : 'border-transparent'
                      }`}
                      title="Pay with Google Pay"
                    >
                      <span className="font-sans font-bold text-sm tracking-tight flex items-center space-x-0.5">
                        <span className="text-[#4285F4] font-bold text-base">G</span>
                        <span className="text-stone-700 font-medium">Pay</span>
                      </span>
                    </button>
                  </div>

                  {/* Symmetrical Middle Separator: "or pay using credit card" */}
                  <div className="uiverse-separator py-1">
                    <span className="h-[1px] bg-[#e8e8e8] w-full" />
                    <span className="text-[11px] font-semibold text-[#8b8e98] px-2 whitespace-nowrap">
                      or pay using credit card
                    </span>
                    <span className="h-[1px] bg-[#e8e8e8] w-full" />
                  </div>

                  {/* Credit Card Info Form Fields */}
                  <div className="credit-card-info--form space-y-3.5">
                    {/* Card holder full name */}
                    <div className="input_container space-y-1 text-left">
                      <label className="text-[11px] text-[#8b8e98] font-semibold">
                        Card holder full name
                      </label>
                      <input
                        type="text"
                        value={cardHolderName}
                        onChange={(e) => setCardHolderName(e.target.value)}
                        placeholder="Enter your full name"
                        className="uiverse-input-field text-xs text-stone-900 placeholder:text-stone-400 font-medium"
                      />
                    </div>

                    {/* Card Number */}
                    <div className="input_container space-y-1 text-left">
                      <label className="text-[11px] text-[#8b8e98] font-semibold">
                        Card Number
                      </label>
                      <input
                        type="text"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                        placeholder="0000 0000 0000 0000"
                        className="uiverse-input-field text-xs text-stone-900 placeholder:text-stone-400 font-mono"
                      />
                    </div>

                    {/* Expiry Date / CVV Split */}
                    <div className="grid grid-cols-4 gap-3 text-left">
                      <div className="col-span-3 input_container space-y-1">
                        <label className="text-[11px] text-[#8b8e98] font-semibold">
                          Expiry Date / CVV
                        </label>
                        <input
                          type="text"
                          value={cardExpiry}
                          onChange={(e) => setCardExpiry(e.target.value)}
                          placeholder="01/23"
                          className="uiverse-input-field text-xs text-stone-900 placeholder:text-stone-400 font-mono"
                        />
                      </div>
                      <div className="col-span-1 input_container space-y-1">
                        <label className="text-[11px] text-transparent select-none font-semibold">
                          CVV
                        </label>
                        <input
                          type="password"
                          value={cardCvc}
                          onChange={(e) => setCardCvc(e.target.value)}
                          placeholder="CVV"
                          maxLength={4}
                          className="uiverse-input-field text-xs text-stone-900 placeholder:text-stone-400 font-mono"
                        />
                      </div>
                    </div>

                    {/* Place Order Button (Gradient Black from user code) */}
                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={handleCheckoutNow}
                        className="uiverse-purchase-btn w-full flex items-center justify-center cursor-pointer shadow-md"
                      >
                        Place Order
                      </button>
                    </div>
                  </div>

                  {/* Back to Delivery step link */}
                  <div className="pt-2 text-center border-t border-stone-100">
                    <button
                      type="button"
                      onClick={handlePrevStep}
                      className="text-xs font-semibold text-stone-500 hover:text-stone-800 transition-colors inline-flex items-center space-x-1 cursor-pointer"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>Back to Delivery</span>
                    </button>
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
                    <div className="py-6 text-center text-xs text-stone-500 space-y-2">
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
                            <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-[#3E2312] text-white text-[11px] font-bold flex items-center justify-center shadow-md ring-2 ring-white">
                              {item.quantity}
                            </span>
                          </div>

                          {/* Product Name & Subtitle */}
                          <div className="flex-1 min-w-0 pr-1 pt-0.5">
                            <p className="text-xs sm:text-sm font-semibold text-stone-800 leading-snug line-clamp-2">
                              {itemTitle}
                              {itemLanguage && <span className="font-normal text-stone-500"> : {itemLanguage}</span>}
                            </p>
                            <div className="mt-1 flex flex-wrap items-center gap-x-2 text-[11px] text-stone-500">
                              <span className="font-medium text-stone-700 bg-stone-100 px-2 py-0.5 rounded-md border border-stone-200">
                                Qty: <strong>{item.quantity}</strong>
                              </span>
                              {item.quantity > 1 && (
                                <span>({formatCurrency(itemPrice, currency)} each)</span>
                              )}
                            </div>
                          </div>

                          {/* Product Total Amount */}
                          <div className="text-right flex-shrink-0 pt-0.5">
                            <span className="text-xs sm:text-sm font-bold text-stone-800 whitespace-nowrap">
                              {formatCurrency(itemPrice * item.quantity, currency)}
                            </span>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>

                {/* Unselected Items Saved in Cart Accordion/Notice */}
                {unselectedItems.length > 0 && (
                  <div className="p-3 rounded-xl bg-stone-50 border border-stone-200 text-xs space-y-2">
                    <div className="flex items-center justify-between text-stone-700">
                      <span className="font-bold text-[11px] uppercase tracking-wider text-amber-800">
                        Saved in Bag ({unselectedItems.length} {unselectedItems.length === 1 ? 'item' : 'items'})
                      </span>
                      <button
                        type="button"
                        onClick={() => onToggleSelectAll && onToggleSelectAll(true)}
                        className="text-[11px] font-bold text-[#E17726] hover:underline cursor-pointer"
                      >
                        Select All
                      </button>
                    </div>
                    <div className="space-y-1.5 max-h-28 overflow-y-auto">
                      {unselectedItems.map((item) => (
                        <div key={item.book.id} className="flex items-center justify-between text-xs py-0.5">
                          <span className="truncate max-w-[170px] text-stone-600">{item.book.title} (x{item.quantity})</span>
                          <button
                            type="button"
                            onClick={() => onToggleSelectItem && onToggleSelectItem(item.book.id)}
                            className="text-[10px] font-bold text-[#E17726] bg-amber-50 hover:bg-amber-100 px-2 py-0.5 rounded-md border border-amber-200 transition-colors cursor-pointer"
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
                      className="uiverse-coupon-field text-xs text-stone-800"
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
                    <p className="text-[11px] text-emerald-600 font-medium mt-1">{discountMessage}</p>
                  )}
                </div>

                {/* Thin Divider */}
                <div className="border-t border-stone-200" />

                {/* Cost Breakdown Details (zanina-yassine .details style) */}
                <div className="space-y-2 text-xs sm:text-[13px]">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold text-[#707175] uppercase">Delivery</span>
                    <span className="font-semibold text-[#47484b]">
                      {shippingFee === 0 ? 'Free' : formatCurrency(shippingFee, currency)}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold text-[#707175] uppercase">Subtotal</span>
                    <span className="font-semibold text-[#47484b]">
                      {formatCurrency(subtotal, currency)}
                    </span>
                  </div>

                  {appliedDiscount > 0 && (
                    <div className="flex items-center justify-between text-emerald-600">
                      <span className="text-[11px] font-bold uppercase">Discount</span>
                      <span className="font-semibold">
                        -{formatCurrency(appliedDiscount, currency)}
                      </span>
                    </div>
                  )}

                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold text-[#707175] uppercase">Taxes</span>
                    <span className="font-semibold text-[#47484b]">
                      {formatCurrency(0, currency)}
                    </span>
                  </div>
                </div>

                {/* Optional 80G Contribution */}
                <div>
                  <label className="flex items-start space-x-2 text-[11px] text-stone-500 cursor-pointer">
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

              {/* Uiverse Checkout Footer with Total Price & Confirm Action */}
              <div className="uiverse-checkout-footer flex-col sm:flex-row gap-3">
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase font-bold text-[#707175] tracking-wider">Total Amount</span>
                  <div className="text-xl sm:text-2xl font-black text-[#2B2B2F] tracking-tight">
                    {formatCurrency(grandTotal, currency)}
                  </div>
                </div>

                {/* Action Button inside footer */}
                {currentStep === 'payment' && paymentMethod === 'card' ? (
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={handleCheckoutNow}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') handleCheckoutNow();
                    }}
                    className="pos-payment-btn scale-90 sm:scale-100 origin-right cursor-pointer"
                    title="Click to Pay with Card"
                  >
                    <div className="pos-left-side">
                      <div className="pos-card-anim">
                        <div className="pos-card-line" />
                        <div className="pos-buttons" />
                      </div>
                      <div className="pos-post">
                        <div className="pos-post-line" />
                        <div className="pos-screen">
                          <div className="pos-dollar">{currency === 'INR' ? '₹' : '$'}</div>
                        </div>
                        <div className="pos-numbers" />
                        <div className="pos-numbers-line2" />
                      </div>
                    </div>
                    <div className="pos-right-side">
                      <div className="pos-new">Pay {formatCurrency(grandTotal, currency)}</div>
                      <svg
                        className="pos-arrow"
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <line x1="5" y1="12" x2="19" y2="12" />
                        <polyline points="12 5 19 12 12 19" />
                      </svg>
                    </div>
                  </div>
                ) : currentStep === 'payment' && paymentMethod === 'cod' ? (
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={handleCheckoutNow}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') handleCheckoutNow();
                    }}
                    className="cursor-pointer"
                    title="Click to Confirm Pay on Delivery"
                  >
                    <button
                      type="button"
                      disabled={cartItems.length === 0 || isSubmitting}
                      className="px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm text-white bg-gradient-to-r from-amber-600 to-[#E17726] shadow-sm hover:opacity-95 transition-all flex items-center gap-1.5 cursor-pointer"
                    >
                      <span>Place Order (COD)</span>
                      <ChevronRight className="w-4 h-4 stroke-[2.5]" />
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    disabled={cartItems.length === 0 || isSubmitting}
                    onClick={() => {
                      if (currentStep === 'payment') {
                        handleCheckoutNow();
                      } else {
                        handleNextStep();
                      }
                    }}
                    className={`py-2.5 px-6 rounded-xl font-bold text-xs sm:text-sm text-white shadow-sm transition-all flex items-center justify-center space-x-1 cursor-pointer ${
                      cartItems.length === 0
                        ? 'bg-stone-300 text-stone-500 cursor-not-allowed'
                        : 'bg-gradient-to-r from-[#e17726] to-[#c35b18] hover:opacity-95 active:scale-[0.99]'
                    }`}
                  >
                    {isSubmitting ? (
                      <span>Processing...</span>
                    ) : (
                      <>
                        <span>Confirm Step</span>
                        <ChevronRight className="w-4 h-4 stroke-[2.5]" />
                      </>
                    )}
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
                  className="text-[#d96b27] hover:text-[#b85311] text-xs font-semibold hover:underline inline-flex items-center gap-1 cursor-pointer"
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
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/60 backdrop-blur-sm overscroll-contain overflow-hidden">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="bg-white rounded-3xl max-w-lg w-full max-h-[92vh] flex flex-col shadow-2xl border border-stone-200 relative overflow-hidden"
            >
              {/* Decorative top gradient */}
              <div className="h-2 bg-gradient-to-r from-amber-500 via-[#E17726] to-orange-600 flex-shrink-0" />

              {/* Close button */}
              <button
                type="button"
                onClick={() => setShowAuthModal(false)}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-500 hover:text-stone-800 flex items-center justify-center transition-colors cursor-pointer z-10"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="p-5 sm:p-6 overflow-y-auto overscroll-contain space-y-4">
                {/* Modal Title & Tab Switcher */}
                <div className="flex items-center space-x-3 pr-8">
                  <div className="w-10 h-10 rounded-2xl bg-amber-100/80 text-[#E17726] flex items-center justify-center flex-shrink-0 shadow-2xs">
                    {authModalMode === 'login' ? <LogIn className="w-5 h-5" /> : <UserPlus className="w-5 h-5" />}
                  </div>
                  <div>
                    <h3 className="font-serif font-bold text-lg text-stone-900 leading-tight">
                      {authModalMode === 'login' ? 'Devotee Login' : 'Create Devotee Account & Saved ID'}
                    </h3>
                    <p className="text-xs text-stone-500">
                      {authModalMode === 'login'
                        ? 'Log in to auto-fill your saved address & contact details instantly.'
                        : 'Register your complete profile & address once for instant 1-click checkout anytime.'}
                    </p>
                  </div>
                </div>

                {/* Tab Pill */}
                <div className="grid grid-cols-2 p-1 bg-stone-100 rounded-xl">
                  <button
                    type="button"
                    onClick={() => setAuthModalMode('login')}
                    className={`py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                      authModalMode === 'login'
                        ? 'bg-white text-stone-900 shadow-2xs'
                        : 'text-stone-500 hover:text-stone-800'
                    }`}
                  >
                    Login to Existing ID
                  </button>
                  <button
                    type="button"
                    onClick={() => setAuthModalMode('signin')}
                    className={`py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                      authModalMode === 'signin'
                        ? 'bg-white text-stone-900 shadow-2xs'
                        : 'text-stone-500 hover:text-stone-800'
                    }`}
                  >
                    Sign In (Register New ID)
                  </button>
                </div>

                {/* Form */}
                <form onSubmit={handleAuthSubmit} className="space-y-3.5 pt-1">
                  {authModalMode === 'signin' ? (
                    <>
                      {/* Section 1: Devotee Contact Information */}
                      <div className="space-y-2.5 bg-stone-50/70 p-3.5 rounded-2xl border border-stone-200/80">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#E17726] flex items-center space-x-1">
                          <User className="w-3.5 h-3.5" />
                          <span>1. Devotee Contact Information</span>
                        </span>

                        <div className="space-y-1">
                          <label className="text-xs font-bold text-stone-700">Full Name *</label>
                          <input
                            type="text"
                            required
                            value={authName}
                            onChange={(e) => setAuthName(e.target.value)}
                            placeholder="e.g. Parth Deshmukh"
                            className="w-full px-3.5 py-2 rounded-xl border border-stone-300 text-xs text-stone-900 bg-white focus:outline-none focus:ring-2 focus:ring-[#E17726]/40 transition-all"
                          />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          <div className="space-y-1">
                            <label className="text-xs font-bold text-stone-700">Email Address (Login ID) *</label>
                            <input
                              type="email"
                              required
                              value={authEmail}
                              onChange={(e) => setAuthEmail(e.target.value)}
                              placeholder="e.g. parth.deshmukh@gmail.com"
                              className="w-full px-3.5 py-2 rounded-xl border border-stone-300 text-xs text-stone-900 bg-white focus:outline-none focus:ring-2 focus:ring-[#E17726]/40 transition-all"
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="text-xs font-bold text-stone-700">Phone Number *</label>
                            <input
                              type="tel"
                              required
                              value={authPhone}
                              onChange={(e) => setAuthPhone(e.target.value)}
                              placeholder="e.g. +91 98765 43210"
                              className="w-full px-3.5 py-2 rounded-xl border border-stone-300 text-xs text-stone-900 bg-white focus:outline-none focus:ring-2 focus:ring-[#E17726]/40 transition-all"
                            />
                          </div>
                        </div>

                        <div className="space-y-1">
                          <label className="text-xs font-bold text-stone-700">Create Password *</label>
                          <input
                            type="password"
                            required
                            value={authPassword}
                            onChange={(e) => setAuthPassword(e.target.value)}
                            placeholder="Create a secure password"
                            className="w-full px-3.5 py-2 rounded-xl border border-stone-300 text-xs text-stone-900 bg-white focus:outline-none focus:ring-2 focus:ring-[#E17726]/40 transition-all"
                          />
                        </div>
                      </div>

                      {/* Section 2: Complete Address (Auto-linked to this ID) */}
                      <div className="space-y-2.5 bg-amber-50/40 p-3.5 rounded-2xl border border-amber-200/80">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#E17726] flex items-center space-x-1">
                          <MapPin className="w-3.5 h-3.5" />
                          <span>2. Permanent Delivery Address (Auto-Saved)</span>
                        </span>

                        <div className="space-y-1">
                          <label className="text-xs font-bold text-stone-700">Street Address / House / Flat / Society *</label>
                          <input
                            type="text"
                            required
                            value={authStreetAddress}
                            onChange={(e) => setAuthStreetAddress(e.target.value)}
                            placeholder="e.g. Classic heights, nr Shani mandir, Balajinagar"
                            className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs text-stone-900 bg-white focus:outline-none focus:ring-2 focus:ring-[#E17726]/40 transition-all"
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-2.5">
                          <div className="space-y-1">
                            <label className="text-xs font-bold text-stone-700">City *</label>
                            <input
                              type="text"
                              required
                              value={authCity}
                              onChange={(e) => setAuthCity(e.target.value)}
                              placeholder="e.g. Pune"
                              className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs text-stone-900 bg-white focus:outline-none focus:ring-2 focus:ring-[#E17726]/40 transition-all"
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="text-xs font-bold text-stone-700">State *</label>
                            <input
                              type="text"
                              required
                              value={authState}
                              onChange={(e) => setAuthState(e.target.value)}
                              placeholder="e.g. Maharashtra"
                              className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs text-stone-900 bg-white focus:outline-none focus:ring-2 focus:ring-[#E17726]/40 transition-all"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-2.5">
                          <div className="space-y-1">
                            <div className="flex items-center justify-between">
                              <label className="text-xs font-bold text-stone-700">PIN / ZIP Code *</label>
                              <span className="text-[10px] text-[#E17726] font-medium">Auto-fills</span>
                            </div>
                            <input
                              type="text"
                              required
                              value={authZipCode}
                              onChange={(e) => handleAuthZipChange(e.target.value)}
                              placeholder="e.g. 411043"
                              className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs text-stone-900 bg-white focus:outline-none focus:ring-2 focus:ring-[#E17726]/40 transition-all"
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="text-xs font-bold text-stone-700">Country</label>
                            <input
                              type="text"
                              value={authCountry}
                              onChange={(e) => setAuthCountry(e.target.value)}
                              placeholder="India"
                              className="w-full px-3 py-2 rounded-xl border border-stone-300 text-xs text-stone-900 bg-white focus:outline-none focus:ring-2 focus:ring-[#E17726]/40 transition-all"
                            />
                          </div>
                        </div>
                      </div>
                    </>
                  ) : (
                    <>
                      {/* Login Form Mode */}
                      <div className="space-y-3">
                        <div className="space-y-1">
                          <label className="text-xs font-bold text-stone-700">Email Address (Login ID) *</label>
                          <input
                            type="email"
                            required
                            value={authEmail}
                            onChange={(e) => setAuthEmail(e.target.value)}
                            placeholder="e.g. parth.deshmukh@gmail.com"
                            className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-xs text-stone-900 bg-stone-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#E17726]/40 transition-all"
                          />
                        </div>

                        <div className="space-y-1">
                          <div className="flex items-center justify-between">
                            <label className="text-xs font-bold text-stone-700">Password *</label>
                            <span className="text-[10px] text-[#E17726] hover:underline cursor-pointer">
                              Forgot?
                            </span>
                          </div>
                          <input
                            type="password"
                            required
                            value={authPassword}
                            onChange={(e) => setAuthPassword(e.target.value)}
                            placeholder="Enter password"
                            className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-xs text-stone-900 bg-stone-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#E17726]/40 transition-all"
                          />
                        </div>
                      </div>
                    </>
                  )}

                  {/* 1-Click Fast Fill Notice */}
                  <div className="p-3 rounded-2xl bg-amber-50/70 border border-amber-200/80 text-[11px] text-amber-900 space-y-1">
                    <div className="font-bold flex items-center space-x-1.5 text-[#E17726]">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Saved ID Auto-Fill Engine</span>
                    </div>
                    <p className="text-stone-600 leading-tight">
                      {authModalMode === 'signin'
                        ? 'Registering saves all your address and contact fields to your ID. Anytime you shop, selecting this ID from the dropdown instantly fills everything!'
                        : 'Logging in auto-populates your name, email, phone number, and full delivery address in 1 click.'}
                    </p>
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full py-3 rounded-full bg-gradient-to-r from-amber-500 via-[#E17726] to-orange-600 text-white text-xs font-extrabold tracking-wider uppercase shadow-md hover:shadow-lg hover:scale-[1.01] active:scale-[0.99] transition-all cursor-pointer flex items-center justify-center space-x-2"
                    >
                      <LogIn className="w-4 h-4" />
                      <span>{authModalMode === 'login' ? 'Login & Auto-fill Details' : 'Register ID with Complete Address'}</span>
                    </button>
                  </div>
                </form>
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
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/60 backdrop-blur-sm">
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
                      <span className="text-[10px] font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full uppercase">
                        Live Auto-Fill
                      </span>
                    </div>
                    <p className="text-xs text-stone-500">
                      Search, pick, or detect your location to automatically populate Street address, City, State, and Zip code.
                    </p>
                  </div>
                </div>

                {/* Live GPS Detection Button */}
                <button
                  type="button"
                  onClick={handleDetectGPS}
                  disabled={isDetectingGPS}
                  className="w-full p-3 rounded-2xl bg-gradient-to-r from-emerald-50 to-teal-50 hover:from-emerald-100 hover:to-teal-100 border border-emerald-300/80 text-emerald-900 text-xs font-bold shadow-2xs hover:shadow-xs transition-all flex items-center justify-between cursor-pointer group"
                >
                  <div className="flex items-center space-x-2.5">
                    <div className="w-8 h-8 rounded-xl bg-white text-emerald-700 shadow-2xs flex items-center justify-center">
                      <LocateFixed className={`w-4 h-4 ${isDetectingGPS ? 'animate-spin text-[#E17726]' : 'text-emerald-700'}`} />
                    </div>
                    <div className="text-left">
                      <span className="block font-bold">
                        {isDetectingGPS ? 'Detecting current GPS location...' : 'Use Current Device Location (GPS)'}
                      </span>
                      <span className="text-[10px] text-emerald-700 font-normal">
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
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-stone-300 text-xs text-stone-900 bg-stone-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/40 transition-all"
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
                    <div className="mt-1 px-2.5 py-0.5 rounded-full bg-stone-900/85 text-white text-[10px] font-bold backdrop-blur-xs shadow-md">
                      {selectedMapPreset.title}
                    </div>
                  </div>

                  {/* Satellite / Terrain Badge */}
                  <div className="absolute bottom-2 left-2 px-2 py-1 rounded-lg bg-white/90 backdrop-blur-xs text-[10px] font-bold text-stone-700 border border-stone-200 flex items-center space-x-1 shadow-2xs">
                    <Layers className="w-3 h-3 text-emerald-600" />
                    <span>Google Maps Verified Vector Platform</span>
                  </div>
                </div>

                {/* Verified Location Suggestions */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-stone-700 uppercase tracking-wider">
                      Popular & Verified Locations
                    </span>
                    <span className="text-[10px] text-stone-500">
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
                                <span className="font-serif font-bold text-xs text-stone-900 truncate">
                                  {preset.title}
                                </span>
                                <span className="text-[9px] font-semibold text-emerald-800 bg-emerald-100 px-1.5 py-0.2 rounded-full flex-shrink-0">
                                  {preset.tag}
                                </span>
                              </div>
                              <p className="text-[11px] text-stone-500 truncate">
                                {preset.streetAddress}, {preset.city}, {preset.state} - {preset.zipCode}
                              </p>
                            </div>
                          </div>

                          <button
                            type="button"
                            className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[10px] font-extrabold uppercase tracking-wider flex-shrink-0 ml-2 shadow-2xs transition-colors"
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
                    className="px-4 py-2 rounded-full border border-stone-300 text-stone-700 text-xs font-bold hover:bg-stone-100 transition-all cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={() => handleApplyMapsLocation(selectedMapPreset)}
                    className="px-6 py-2 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-md hover:shadow-lg transition-all cursor-pointer flex items-center space-x-1.5"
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
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/60 backdrop-blur-sm overscroll-contain overflow-hidden">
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
                    <p className="text-xs text-stone-500">
                      Delete unwanted or duplicate login profiles ({savedProfiles.length} saved).
                    </p>
                  </div>
                </div>

                {/* Profiles List */}
                <div className="space-y-2.5 max-h-[50vh] overflow-y-auto pr-1">
                  {savedProfiles.length === 0 ? (
                    <div className="p-8 text-center bg-stone-50 rounded-2xl border border-dashed border-stone-300 space-y-2">
                      <KeyRound className="w-8 h-8 text-stone-400 mx-auto" />
                      <p className="text-xs font-bold text-stone-700">No Saved Login IDs</p>
                      <p className="text-[11px] text-stone-500">All saved login accounts have been deleted.</p>
                      <button
                        type="button"
                        onClick={() => {
                          setShowManageLoginsModal(false);
                          handleOpenAuthModal('signin');
                        }}
                        className="mt-2 inline-flex items-center space-x-1.5 px-4 py-1.5 rounded-full bg-[#E17726] text-white text-xs font-bold shadow-xs hover:bg-[#c9631b] cursor-pointer"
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
                            <div className="w-8 h-8 rounded-full bg-white border border-stone-200 text-stone-700 flex items-center justify-center flex-shrink-0 font-bold text-xs shadow-2xs mt-0.5">
                              {p.name.charAt(0).toUpperCase()}
                            </div>
                            <div className="min-w-0">
                              <div className="flex items-center space-x-2 flex-wrap">
                                <span className="font-serif font-bold text-xs text-stone-900 truncate">
                                  {p.name}
                                </span>
                                <span className="text-[10px] font-semibold text-stone-500 bg-stone-100 px-2 py-0.5 rounded-full">
                                  {p.profileName}
                                </span>
                                {isSelected && (
                                  <span className="text-[9px] font-bold text-amber-800 bg-amber-200 px-1.5 py-0.5 rounded-md">
                                    Active Selected
                                  </span>
                                )}
                              </div>
                              <p className="text-[11px] text-stone-600 truncate mt-0.5">
                                ✉️ {p.email} • 📞 {p.phone}
                              </p>
                              <p className="text-[10px] text-stone-500 truncate">
                                📍 {p.streetAddress}, {p.city}, {p.state} - {p.zipCode}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center space-x-2 flex-shrink-0 self-end sm:self-center">
                            {!isSelected && (
                              <button
                                type="button"
                                onClick={() => handleSelectSavedAddress(p.id)}
                                className="px-2.5 py-1.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-bold transition-all cursor-pointer"
                              >
                                Select
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => handleDeleteProfile(p.id)}
                              className="px-2.5 py-1.5 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 text-xs font-bold flex items-center space-x-1 transition-all cursor-pointer active:scale-95"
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
                    className="inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-full border border-stone-300 text-stone-700 hover:bg-stone-100 text-xs font-bold transition-all cursor-pointer"
                  >
                    <UserPlus className="w-3.5 h-3.5 text-[#E17726]" />
                    <span>+ Add New Login ID</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowManageLoginsModal(false)}
                    className="px-5 py-2 rounded-full bg-stone-900 hover:bg-stone-800 text-white text-xs font-bold transition-all cursor-pointer"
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
