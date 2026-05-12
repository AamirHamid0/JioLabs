import React, { useState, useEffect } from 'react';
import { Search, MapPin, Phone, MessageSquare, ShieldCheck, Clock, Award, ChevronRight, ShoppingCart, User, Menu, X, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { POPULAR_TESTS, HEALTH_PACKAGES, TIME_SLOTS } from './constants';
import { Test, HealthPackage, BookingDetails } from './types';

// --- Components ---

const Navbar = ({ onCartClick, cartCount }: { onCartClick: () => void; cartCount: number }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'glass-morphism py-3 shadow-sm' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 md:px-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-emerald-500 rounded-lg flex items-center justify-center text-white font-bold text-xl">
            <div className="w-6 h-6 border-2 border-white rounded-full flex items-center justify-center">
              <div className="w-2 h-2 bg-white rounded-full"></div>
            </div>
          </div>
          <span className="font-display font-bold text-2xl tracking-tighter hidden sm:block italic">JIO<span className="text-emerald-500 font-black">LABS</span></span>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
          <a href="#" className="text-emerald-500">Home</a>
          <a href="#" className="hover:text-white transition-colors">Book a Test</a>
          <a href="#" className="hover:text-white transition-colors">Packages</a>
          <a href="#" className="hover:text-white transition-colors">Lab Locator</a>
          <a href="#" className="hover:text-white transition-colors">For Doctors</a>
        </div>

        <div className="flex items-center gap-4">
          <button 
            className="p-2 relative hover:bg-slate-800 text-slate-400 hover:text-white rounded-full transition-colors"
            onClick={onCartClick}
            id="cart-button"
          >
            <ShoppingCart className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-emerald-500 text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                {cartCount}
              </span>
            )}
          </button>
          <button className="hidden sm:flex px-5 py-2 border border-slate-700 rounded-full hover:bg-slate-800 text-slate-300 text-sm font-medium transition-all">
            Patient Login
          </button>
          <button className="hidden sm:flex px-5 py-2 bg-emerald-600 rounded-full text-white text-sm font-semibold flex items-center gap-2 hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-900/20 active:scale-95">
             <span className="w-2 h-2 bg-white rounded-full animate-pulse"></span>
             Book Home Collection
          </button>
          <button 
            className="md:hidden p-2 text-slate-300"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      
      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-slate-100 overflow-hidden"
          >
            <div className="p-4 flex flex-col gap-4 text-sm font-medium">
              <a href="#" className="py-2 px-4 hover:bg-slate-50 rounded-lg">Book a Test</a>
              <a href="#" className="py-2 px-4 hover:bg-slate-50 rounded-lg">Health Packages</a>
              <a href="#" className="py-2 px-4 hover:bg-slate-50 rounded-lg">Reports</a>
              <a href="#" className="py-2 px-4 hover:bg-slate-50 rounded-lg">Lab Locator</a>
              <a href="#" className="py-2 px-4 text-blue-600">Doctor Portal</a>
              <button className="mt-4 flex items-center justify-center gap-2 bg-blue-600 text-white p-3 rounded-xl font-bold">
                Login / Signup
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = ({ 
  onSearch, 
  searchResults, 
  onAddToCart 
}: { 
  onSearch: (val: string) => void; 
  searchResults: Test[];
  onAddToCart: (t: Test | HealthPackage) => void;
}) => {
  const [query, setQuery] = useState('');
  const [showResults, setShowResults] = useState(false);

  return (
    <section className="relative pt-32 pb-20 overflow-hidden bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#0F172A]">
      <div className="absolute top-0 right-0 -z-10 w-1/2 h-full opacity-10 blur-3xl bg-emerald-500/20 rounded-l-[100px] hidden lg:block" />
      <div className="max-w-7xl mx-auto px-4 md:px-6 relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center text-left">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-full text-xs font-bold uppercase tracking-widest mb-6">
              <ShieldCheck className="w-3 h-3" />
              NABL ACCREDITED & ISO CERTIFIED
            </div>
            <h1 className="text-4xl md:text-6xl font-display font-light text-white leading-tight mb-6">
              Precision in Every <br />
              <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-500">Microscopic Detail.</span>
            </h1>
            <p className="text-lg text-slate-400 mb-8 max-w-lg">
              Experience high-yield diagnostics with 99.8% report accuracy and 24-hour turnaround for 3,500+ specialized tests.
            </p>
            
            <div className="relative max-w-xl group z-40">
              <div className="relative shadow-2xl rounded-2xl bg-slate-900 overflow-hidden flex items-center border border-slate-700 focus-within:border-emerald-500 transition-all">
                <div className="pl-4">
                  <Search className="w-5 h-5 text-slate-500" />
                </div>
                <input 
                  type="text" 
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    onSearch(e.target.value);
                    setShowResults(e.target.value.length > 1);
                  }}
                  onFocus={() => query.length > 1 && setShowResults(true)}
                  placeholder="Search for blood tests, vitamin D, diabetes packages..." 
                  className="w-full py-5 px-4 outline-none bg-transparent text-slate-200 font-medium placeholder:text-slate-600"
                />
                <button className="bg-emerald-600 text-white px-6 py-4 rounded-xl font-bold hover:bg-emerald-700 transition-all m-1">
                  SEARCH
                </button>
              </div>

              <AnimatePresence>
                {showResults && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute top-full left-0 right-0 mt-2 bg-slate-800 rounded-2xl shadow-2xl border border-slate-700 overflow-hidden max-h-[400px] overflow-y-auto z-[50]"
                  >
                    {searchResults.length > 0 ? (
                      searchResults.map(test => (
                        <div 
                          key={test.id} 
                          className="p-4 hover:bg-slate-700 cursor-pointer flex justify-between items-center group transition-colors"
                          onClick={() => {
                            onAddToCart(test);
                            setShowResults(false);
                            setQuery('');
                          }}
                        >
                          <div>
                            <p className="font-bold text-slate-100">{test.name}</p>
                            <p className="text-xs text-slate-500 uppercase tracking-wider">{test.category}</p>
                          </div>
                          <div className="flex items-center gap-4">
                            <span className="font-bold text-emerald-400">₹{test.price}</span>
                            <div className="w-8 h-8 bg-emerald-500/10 rounded-full flex items-center justify-center text-emerald-500 group-hover:bg-emerald-500 group-hover:text-white transition-all">
                              <ShoppingCart className="w-4 h-4" />
                            </div>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="p-8 text-center text-slate-500">
                        <p className="font-bold mb-1">No tests found for "{query}"</p>
                        <p className="text-sm">Try searching for 'Blood', 'Thyroid', or 'Glucose'</p>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
              {showResults && (
                <div 
                  className="fixed inset-0 z-[-1]" 
                  onClick={() => setShowResults(false)}
                />
              )}
            </div>
            
            <div className="mt-10 flex flex-wrap gap-8 border-t border-slate-800 pt-8">
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-white">24h</span>
                <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500">Reporting Time</span>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-white">50k+</span>
                <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500">Samples Daily</span>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-white">12k+</span>
                <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500">Doctor Network</span>
              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative hidden lg:flex flex-col gap-6"
          >
            {/* Package Card */}
            <div className="bg-slate-800/40 p-8 rounded-3xl border border-white/5 backdrop-blur-md shadow-2xl relative z-10">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-xl font-bold text-white tracking-tight">Comprehensive <br />Full Body Checkup</h3>
                  <div className="w-8 h-1 bg-emerald-500 rounded-full mt-2" />
                </div>
                <span className="px-2 py-1 bg-amber-500/20 text-amber-500 text-[10px] font-bold rounded uppercase tracking-wider">Best Value</span>
              </div>
              <div className="space-y-3 mb-8">
                <div className="flex items-center gap-3 text-sm text-slate-400">
                  <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full shadow-[0_0_8px_rgba(16,185,129,0.6)]"></div> 
                  92 Vital Parameters Included
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-400">
                  <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full shadow-[0_0_8px_rgba(16,185,129,0.6)]"></div> 
                  Free Physician Consultation
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-400">
                  <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full shadow-[0_0_8px_rgba(16,185,129,0.6)]"></div> 
                  Free Home Sample Pickup
                </div>
              </div>
              <div className="flex items-end justify-between border-t border-slate-700/50 pt-6">
                <div>
                  <span className="text-slate-500 line-through text-xs mb-1 block">₹4,999</span>
                  <div className="text-3xl font-bold text-white tracking-tighter italic">₹1,999</div>
                </div>
                <button 
                  onClick={() => onAddToCart(HEALTH_PACKAGES[1])}
                  className="px-6 py-2 bg-white text-[#0F172A] font-bold rounded-xl hover:bg-emerald-400 transition-all shadow-lg active:scale-95"
                >
                  Add to Cart
                </button>
              </div>
            </div>

            {/* Availability Widget */}
            <div className="bg-emerald-600/10 p-6 rounded-3xl border border-emerald-500/20">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(16,185,129,1)]"></div>
                <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-[0.2em]">Nearby Availability</span>
              </div>
              <div className="text-slate-400 text-xs font-medium mb-1">Next Home Collection Slot:</div>
              <div className="text-xl font-bold text-white mb-4 italic tracking-tight">Today, 04:30 PM</div>
              <div className="flex items-center gap-4">
                <div className="flex -space-x-3">
                  {[1, 2].map(i => (
                    <div key={i} className="w-8 h-8 rounded-full border-2 border-[#0F172A] bg-slate-700 flex items-center justify-center text-[10px] font-bold">
                       JD
                    </div>
                  ))}
                  <div className="w-8 h-8 rounded-full border-2 border-[#0F172A] bg-emerald-500 flex items-center justify-center text-[10px] text-white font-bold shadow-lg shadow-emerald-500/20">
                    +14
                  </div>
                </div>
                <div className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest">Phlebotomists Active</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Features = () => {
  const features = [
    { title: 'Free Home Collection', icon: MapPin, text: 'Our phlebotomists come to you securely.' },
    { title: 'Digital Reports', icon: ShieldCheck, text: 'Access all history on your dashboard.' },
    { title: 'Accredited Labs', icon: Award, text: 'Highest industry standards for accuracy.' },
    { title: 'Doctor Review', icon: User, text: 'Get your reports reviewed by specialists.' },
  ];

  return (
    <section className="py-20 bg-slate-900/50 border-y border-slate-800/50">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-4 gap-12">
          {features.map((f, i) => (
            <div key={i} className="flex flex-col items-center text-center group">
              <div className="w-16 h-16 bg-slate-800 border border-slate-700 rounded-3xl flex items-center justify-center mb-6 group-hover:bg-emerald-500/10 group-hover:border-emerald-500/30 group-hover:text-emerald-500 transition-all duration-500 transform group-hover:rotate-6">
                <f.icon className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">{f.title}</h3>
              <p className="text-sm text-slate-400 group-hover:text-slate-300 transition-colors">{f.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

interface TestCardProps {
  test: Test;
  onAddToCart: (t: Test | HealthPackage) => void;
}

const TestCard: React.FC<TestCardProps> = ({ test, onAddToCart }) => {
  return (
    <div className="bg-slate-800/40 p-6 rounded-[32px] border border-white/5 hover:border-emerald-500/30 hover:bg-slate-800/60 transition-all group relative overflow-hidden">
      <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/5 blur-2xl rounded-full" />
      <div className="flex justify-between items-start mb-4 relative z-10">
        <span className="px-3 py-1 bg-slate-700/50 text-slate-400 text-[9px] font-bold rounded-full uppercase tracking-widest">{test.category}</span>
        <div className="flex items-center gap-1 text-emerald-500">
          <Star className="w-3 h-3 fill-current" />
          <span className="text-[10px] font-bold text-slate-300">4.9</span>
        </div>
      </div>
      <h3 className="text-lg font-bold text-white mb-2 group-hover:text-emerald-400 transition-colors uppercase tracking-tight italic">{test.name}</h3>
      <p className="text-sm text-slate-400 mb-6 line-clamp-2">{test.description}</p>
      
      <div className="flex items-center gap-3 mb-6 relative z-10">
        <div className="flex items-center gap-1 text-[10px] uppercase font-bold tracking-widest text-slate-500">
           <Clock className="w-3 h-3 text-emerald-500/50" />
           {test.tat}
        </div>
        <div className="w-1 h-1 bg-slate-700 rounded-full" />
        <div className="flex items-center gap-1 text-[10px] uppercase font-bold tracking-widest text-slate-500">
           <ShieldCheck className="w-3 h-3 text-emerald-500/50" />
           Verified
        </div>
      </div>

      <div className="flex items-center justify-between mt-auto relative z-10 border-t border-slate-700/50 pt-4">
        <div>
          <span className="text-2xl font-display font-black tracking-tighter italic text-white flex items-baseline gap-1">
             ₹{test.price}
             {test.originalPrice && <span className="text-xs text-slate-500 line-through italic ml-1">₹{test.originalPrice}</span>}
          </span>
        </div>
        <button 
          onClick={() => onAddToCart(test)}
          className="bg-emerald-600 text-white p-3 rounded-2xl hover:bg-emerald-500 transition-all active:scale-90 shadow-lg shadow-emerald-900/40"
        >
          <ShoppingCart className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

const HealthPackages = ({ onAddToCart }: { onAddToCart: (p: HealthPackage) => void }) => {
  return (
    <section className="py-24 bg-[#0F172A] text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-500/5 blur-[120px] -z-0" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-emerald-500/5 blur-[120px] -z-0" />
      
      <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10 text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-display font-light mb-6">Featured <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-500">Wellness Packs</span></h2>
        <p className="text-slate-400 max-w-2xl mx-auto font-medium">
          Save up to 60% with our curated health checkups. Preventive screening tailored for you and your family.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-3 gap-8">
          {HEALTH_PACKAGES.map((pkg) => (
            <div key={pkg.id} className="bg-slate-800/20 backdrop-blur-3xl border border-white/5 rounded-[48px] p-10 hover:border-emerald-500/30 hover:bg-slate-800/40 transition-all group flex flex-col relative">
              {pkg.popular && (
                <div className="absolute top-8 right-8">
                  <span className="bg-emerald-600 text-white text-[9px] font-black px-4 py-1.5 rounded-full uppercase tracking-[0.2em] shadow-xl shadow-emerald-900/20">Best Seller</span>
                </div>
              )}
              <h3 className="text-2xl font-bold mb-4 italic tracking-tighter uppercase">{pkg.name}</h3>
              <p className="text-slate-500 text-sm mb-8 leading-relaxed font-medium">{pkg.description}</p>
              
              <div className="space-y-4 mb-10 flex-grow">
                {pkg.testsIncluded.map((test, idx) => (
                  <div key={idx} className="flex items-center gap-4 text-sm text-slate-400">
                    <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full flex-shrink-0" />
                    {test}
                  </div>
                ))}
              </div>

              <div className="mt-auto border-t border-slate-700/30 pt-8">
                <div className="flex items-baseline gap-4 mb-8">
                  <span className="text-4xl font-display font-black tracking-tighter italic">₹{pkg.price}</span>
                  <span className="text-lg text-slate-600 line-through italic">₹{pkg.originalPrice}</span>
                </div>
                <button 
                  onClick={() => onAddToCart(pkg)}
                  className="w-full py-4 bg-white text-[#0F172A] rounded-[20px] font-black uppercase tracking-widest text-xs hover:bg-emerald-500 hover:text-white transition-all active:scale-95 shadow-xl"
                >
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const BookingCart = ({ 
    items, 
    onRemove, 
    onClose, 
    isOpen 
  }: { 
    items: (Test | HealthPackage)[]; 
    onRemove: (id: string) => void;
    onClose: () => void;
    isOpen: boolean;
  }) => {
  
  const [isSuccess, setIsSuccess] = useState(false);
  const total = items.reduce((acc, curr) => acc + curr.price, 0);

  const handleCheckout = () => {
    setIsSuccess(true);
    setTimeout(() => {
      setIsSuccess(false);
      onClose();
    }, 3000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[60]"
          />
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-slate-900 border-l border-slate-800 z-[70] shadow-2xl flex flex-col"
          >
            <div className="p-6 border-b border-slate-800 flex items-center justify-between">
              <h2 className="text-xl font-bold flex items-center gap-2 text-white">
                <ShoppingCart className="w-5 h-5 text-emerald-500" />
                Your Booking ({items.length})
              </h2>
              <button onClick={onClose} className="p-2 hover:bg-slate-800 text-slate-400 rounded-full transition-colors"><X /></button>
            </div>

            <div className="flex-grow overflow-y-auto p-6 space-y-6">
              {isSuccess ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="h-full flex flex-col items-center justify-center text-center p-8 uppercase tracking-tight"
                >
                  <div className="w-20 h-20 bg-emerald-500/10 text-emerald-500 rounded-full flex items-center justify-center mb-6">
                    <ShieldCheck className="w-10 h-10" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">Booking Confirmed!</h3>
                  <p className="text-sm text-slate-400">Our phlebotomist will contact you shortly for sample collection.</p>
                  <p className="text-[10px] text-emerald-500 mt-6 font-bold">Booking ID: #PL-{Math.floor(Math.random() * 100000)}</p>
                </motion.div>
              ) : items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center opacity-50">
                   <div className="w-20 h-20 bg-slate-800 rounded-full flex items-center justify-center mb-6">
                     <ShoppingCart className="w-10 h-10 text-slate-600" />
                   </div>
                   <p className="font-bold text-lg text-slate-300">Your cart is empty</p>
                   <p className="text-sm text-slate-500">Browse tests to add them here</p>
                </div>
              ) : (
                items.map(item => (
                  <div key={item.id} className="flex justify-between items-start gap-4">
                    <div className="flex-grow">
                      <h4 className="font-bold text-white leading-tight">{item.name}</h4>
                      <p className="text-xs text-slate-500 mt-1">₹{item.price}</p>
                    </div>
                    <button 
                      onClick={() => onRemove(item.id)}
                      className="p-1 text-slate-600 hover:text-red-500 transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))
              )}
            </div>

            {items.length > 0 && !isSuccess && (
              <div className="p-8 border-t border-slate-800 bg-slate-800/20">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-slate-500 font-medium uppercase tracking-widest text-[10px]">Grand Total</span>
                  <span className="text-2xl font-display font-black text-white italic">₹{total}</span>
                </div>
                <button 
                  onClick={handleCheckout}
                  className="w-full py-4 bg-emerald-600 text-white rounded-2xl font-bold shadow-lg shadow-emerald-900/40 hover:bg-emerald-500 transition-all active:scale-95"
                >
                  Confirm & Choose Slot
                </button>
                <p className="text-[10px] text-center text-slate-600 mt-4 uppercase tracking-tighter">Secure 256-bit SSL Encrypted Checkout</p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

const CorporatePartners = () => {
  const partners = ['Google', 'Amazon', 'Meta', 'Tata', 'Reliance', 'Infosys'];
  return (
    <section className="py-12 bg-[#0F172A] border-y border-slate-800/50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <p className="text-center text-[9px] font-black text-slate-500 uppercase tracking-[0.3em] mb-10">Trusted by 200+ Corporate Partners</p>
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-20 opacity-20 grayscale hover:opacity-50 transition-all duration-700">
          {partners.map(p => (
            <span key={p} className="text-2xl md:text-4xl font-display font-black tracking-tighter italic text-white uppercase">{p}</span>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="bg-[#0F172A] border-t border-slate-800 pt-20 pb-10">
    <div className="max-w-7xl mx-auto px-4 md:px-6">
      <div className="grid md:grid-cols-4 gap-12 mb-16">
        <div className="col-span-1 md:col-span-1">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center text-white font-bold text-lg">
               <div className="w-4 h-4 border border-white rounded-full flex items-center justify-center">
                 <div className="w-1 h-1 bg-white rounded-full"></div>
               </div>
            </div>
            <span className="font-display font-bold text-lg text-white italic tracking-tighter">JIO<span className="text-emerald-500">LABS</span></span>
          </div>
          <p className="text-sm text-slate-500 leading-relaxed mb-6 font-medium">
            Pioneering the future of diagnostics with medical expertise and advanced technology for clear results.
          </p>
          <div className="flex gap-4">
             {['twitter', 'facebook', 'instagram', 'linkedin'].map(s => (
               <div key={s} className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center cursor-pointer hover:bg-emerald-600 hover:text-white transition-all text-slate-500">
                 <span className="sr-only">{s}</span>
                 <div className="w-3 h-3 rounded-sm border border-current opacity-70" />
               </div>
             ))}
          </div>
        </div>
        
        <div>
          <h4 className="font-bold mb-6 text-white text-xs uppercase tracking-widest">Quick Links</h4>
          <ul className="space-y-4 text-sm text-slate-500 font-medium">
            <li><a href="#" className="hover:text-emerald-500 transition-colors">Book a Test</a></li>
            <li><a href="#" className="hover:text-emerald-500 transition-colors">Health Packages</a></li>
            <li><a href="#" className="hover:text-emerald-500 transition-colors">Lab Locator</a></li>
            <li><a href="#" className="hover:text-emerald-500 transition-colors">Corporate Checkups</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-6 text-white text-xs uppercase tracking-widest">Support</h4>
          <ul className="space-y-4 text-sm text-slate-500 font-medium">
            <li><a href="#" className="hover:text-emerald-500 transition-colors">Download App</a></li>
            <li><a href="#" className="hover:text-emerald-500 transition-colors">Contact Us</a></li>
            <li><a href="#" className="hover:text-emerald-500 transition-colors">FAQs</a></li>
            <li><a href="#" className="hover:text-emerald-500 transition-colors">Partner with Us</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-6 text-white text-xs uppercase tracking-widest">Contact</h4>
          <div className="space-y-4 text-sm font-medium">
            <div className="flex items-center gap-3 text-slate-500">
              <Phone className="w-4 h-4 text-emerald-500" />
              +91 9906389314
            </div>
            <div className="flex items-center gap-3 text-slate-500">
              <MessageSquare className="w-4 h-4 text-emerald-500" />
              aamirhamid@proton.me
            </div>
            <div className="flex items-start gap-3 text-slate-500">
              <MapPin className="w-4 h-4 text-emerald-500 flex-shrink-0" />
              Khaja bazar Janglatmandi Anantnag
            </div>
          </div>
        </div>
      </div>
      
      <div className="border-t border-slate-800 pt-10 flex flex-col md:flex-row justify-between items-center gap-4 text-[9px] text-slate-600 font-black uppercase tracking-[0.2em]">
        <div>© 2024 JIO LABS DIAGNOSTICS. All Rights Reserved.</div>
        <div className="flex gap-8">
           <a href="#" className="hover:text-slate-400">Privacy Policy</a>
           <a href="#" className="hover:text-slate-400">Terms of Use</a>
           <a href="#" className="hover:text-slate-400">Refund Policy</a>
        </div>
      </div>
    </div>
  </footer>
);

// --- Report Simulator ---
const ReportSimulator = () => {
  const [bookingId, setBookingId] = useState('');
  const [status, setStatus] = useState<'idle' | 'searching' | 'found' | 'error'>('idle');

  const handleSearch = () => {
    setStatus('searching');
    setTimeout(() => {
      if (bookingId.toLowerCase() === 'test123') setStatus('found');
      else setStatus('error');
    }, 1500);
  };

  return (
    <section className="py-24 bg-[#0F172A]" id="reports">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="bg-slate-800/30 rounded-[48px] p-8 md:p-20 border border-white/5 shadow-2xl overflow-hidden relative">
          <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/5 rounded-full -mr-48 -mt-48 blur-[100px]" />
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-3xl md:text-5xl font-display font-light text-white mb-8">Access Your <br /><span className="font-bold text-emerald-500">Secure Reports</span></h2>
              <p className="text-slate-400 mb-10 max-w-sm font-medium leading-relaxed">Enter your booking ID or linked mobile number to securely view and download your diagnostic reports instantly.</p>
              
              <div className="flex flex-col sm:flex-row gap-3">
                <input 
                  type="text" 
                  value={bookingId}
                  onChange={(e) => setBookingId(e.target.value)}
                  placeholder="Booking ID (try: test123)" 
                  className="flex-grow p-5 bg-slate-900/50 rounded-2xl border border-slate-700 focus:border-emerald-500 outline-none transition-all font-medium text-white"
                />
                <button 
                  onClick={handleSearch}
                  disabled={status === 'searching'}
                  className="bg-emerald-600 text-white px-8 py-5 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-emerald-500 transition-all flex items-center justify-center gap-2 shadow-xl shadow-emerald-900/20"
                >
                  {status === 'searching' ? 'Verifying...' : 'View Report'}
                </button>
              </div>
              
              {status === 'error' && (
                <p className="mt-4 text-red-400 text-xs font-bold uppercase tracking-widest">Invalid booking ID. Please check and try again.</p>
              )}
            </div>

            <div className="relative">
              <AnimatePresence mode="wait">
                {status === 'found' ? (
                  <motion.div 
                    key="found"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-10 bg-gradient-to-br from-emerald-600 to-emerald-800 text-white rounded-[32px] shadow-2xl relative z-10 border border-emerald-500/50"
                  >
                    <div className="flex justify-between items-start mb-10">
                       <div className="flex items-center gap-3">
                         <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                            <ShieldCheck className="w-6 h-6" />
                         </div>
                         <div>
                           <h4 className="font-black text-xl uppercase tracking-tighter italic">JIO REPORT</h4>
                           <p className="text-[10px] text-emerald-200 uppercase font-black tracking-[0.2em] opacity-70">Patient: John Doe | ID: #TEST123</p>
                         </div>
                       </div>
                    </div>
                    <div className="space-y-6 mb-10">
                      <div className="flex justify-between border-b border-white/10 pb-3">
                        <span className="text-emerald-100 text-xs uppercase tracking-widest font-black">Hemoglobin</span>
                        <span className="font-bold italic">14.2 g/dL</span>
                      </div>
                      <div className="flex justify-between border-b border-white/10 pb-3">
                        <span className="text-emerald-100 text-xs uppercase tracking-widest font-black">Blood Glucose</span>
                        <span className="font-bold italic text-amber-300">126 mg/dL *</span>
                      </div>
                      <div className="flex justify-between border-b border-white/10 pb-3">
                        <span className="text-emerald-100 text-xs uppercase tracking-widest font-black">Vit B12</span>
                        <span className="font-bold italic text-emerald-300">420 pg/mL</span>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <button className="flex-grow py-4 bg-white text-emerald-700 rounded-xl font-black uppercase tracking-widest text-[10px] hover:bg-emerald-50 transition-colors">Download PDF</button>
                      <button className="flex-shrink-0 w-12 h-12 bg-emerald-500 border border-emerald-400 text-white rounded-xl flex items-center justify-center hover:bg-emerald-400 transition-colors">
                        <Award className="w-5 h-5" />
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div 
                    key="idle"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="aspect-video bg-slate-900/50 rounded-[32px] flex flex-col items-center justify-center text-slate-600 p-12 text-center border border-slate-800"
                  >
                    <div className="w-20 h-20 bg-slate-800 rounded-full flex items-center justify-center mb-6 opacity-40">
                      <ShieldCheck className="w-10 h-10" />
                    </div>
                    <p className="font-black uppercase tracking-[0.3em] text-[10px] text-slate-500 mb-2">Secure Access Portal</p>
                    <p className="text-xs max-w-[220px] text-slate-600 font-medium">Your data is encrypted using military-grade AES standards.</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// --- Main App Component ---

export default function App() {
  const [cart, setCart] = useState<(Test | HealthPackage)[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [searchResults, setSearchResults] = useState<Test[]>([]);

  const addToCart = (item: Test | HealthPackage) => {
    setCart(prev => {
      if (prev.find(i => i.id === item.id)) return prev;
      return [...prev, item];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(i => i.id !== id));
  };

  const handleSearch = (query: string) => {
    const term = query.toLowerCase();
    if (!term) {
      setSearchResults([]);
      return;
    }
    const results = POPULAR_TESTS.filter(t => 
      t.name.toLowerCase().includes(term) || 
      t.category.toLowerCase().includes(term)
    );
    setSearchResults(results);
  };

  return (
    <div className="min-h-screen">
      <Navbar onCartClick={() => setIsCartOpen(true)} cartCount={cart.length} />
      
      <main>
        <Hero onSearch={handleSearch} searchResults={searchResults} onAddToCart={addToCart} />
        
        <Features />

        <CorporatePartners />

        <ReportSimulator />

        <section className="py-24 bg-[#0F172A]">
          <div className="max-w-7xl mx-auto px-4 md:px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
              <div>
                <h2 className="text-3xl md:text-5xl font-display font-light text-white mb-4 italic tracking-tight">Book <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-500">Popular Tests</span></h2>
                <p className="text-slate-500 max-w-xl font-medium">Curated list of most frequently ordered tests by doctors and patients.</p>
              </div>
              <button className="text-emerald-500 font-bold flex items-center gap-2 hover:gap-3 transition-all group uppercase tracking-widest text-xs">
                View All Tests <ChevronRight className="w-5 h-5" />
              </button>
            </div>
            
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {POPULAR_TESTS.map(test => (
                <TestCard key={test.id} test={test} onAddToCart={addToCart} />
              ))}
            </div>
          </div>
        </section>

        <HealthPackages onAddToCart={addToCart} />

        {/* Home Collection Steps */}
        <section className="py-24 bg-[#0F172A] relative overflow-hidden">
           <div className="max-w-7xl mx-auto px-4 md:px-6">
             <div className="grid lg:grid-cols-2 gap-20 items-center">
               <div className="relative">
                  <div className="absolute -top-10 -left-10 w-60 h-60 bg-emerald-500/5 rounded-full blur-3xl opacity-50" />
                  <img 
                    src="https://images.unsplash.com/photo-1576091160550-217359f42f8c?auto=format&fit=crop&q=80&w=800" 
                    alt="Home Collection" 
                    className="rounded-[40px] shadow-2xl relative z-10 opacity-70 grayscale hover:grayscale-0 transition-all duration-1000"
                  />
                  <div className="absolute -bottom-10 -right-10 bg-slate-800 p-8 rounded-3xl shadow-2xl z-20 max-w-xs border border-white/5 backdrop-blur-xl">
                     <div className="flex items-center gap-4 mb-4">
                        <div className="w-12 h-12 bg-emerald-500/10 text-emerald-500 rounded-full flex items-center justify-center">
                          <MapPin className="w-6 h-6" />
                        </div>
                        <span className="font-bold text-white uppercase tracking-tighter italic">Arriving in <span className="text-emerald-500">12 mins</span></span>
                     </div>
                     <p className="text-[10px] text-slate-500 uppercase tracking-widest font-black leading-relaxed">Track your phlebotomist in real-time as they arrive for sample collection.</p>
                  </div>
               </div>

               <div>
                 <h2 className="text-4xl font-display font-light text-white mb-10 italic tracking-tight">How it <span className="font-bold text-emerald-500">Works</span></h2>
                 <div className="space-y-12">
                    {[
                      { title: '1. Book your test', text: 'Select individual tests or customized health packages from our website or app.' },
                      { title: '2. Professional collection', text: 'Our certified phlebotomists collect the sample from your home or office at your selected time.' },
                      { title: '3. Digital Reports', text: 'Reports are verified by medical experts and delivered to your portal within 24 hours.' },
                    ].map((step, i) => (
                      <div key={i} className="flex gap-8 group">
                        <div className="flex-shrink-0 w-14 h-14 bg-slate-800 border border-slate-700 text-white rounded-2xl flex items-center justify-center font-black text-xl italic tracking-tighter group-hover:bg-emerald-600 group-hover:border-emerald-500 transition-all">
                          {i + 1}
                        </div>
                        <div>
                          <h4 className="font-bold text-xl mb-2 text-white uppercase tracking-tighter italic">{step.title}</h4>
                          <p className="text-slate-500 leading-relaxed font-medium">{step.text}</p>
                        </div>
                      </div>
                    ))}
                 </div>
               </div>
             </div>
           </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-[#0F172A]">
          <div className="max-w-7xl mx-auto px-4 md:px-6">
            <div className="bg-emerald-600 rounded-[64px] p-12 md:p-24 text-white relative overflow-hidden text-center shadow-2xl shadow-emerald-900/30 border border-emerald-500">
               <div className="absolute top-0 right-0 w-1/3 h-full bg-white/5 skew-x-12 -z-0" />
               <div className="absolute bottom-0 left-0 w-1/3 h-full bg-black/5 -skew-x-12 -z-0" />
               <h2 className="text-3xl md:text-6xl font-display font-black mb-8 relative z-10 italic uppercase tracking-tighter">Start Your Jio Health Journey</h2>
               <p className="text-emerald-100 mb-12 max-w-xl mx-auto relative z-10 font-bold uppercase tracking-widest text-[10px]">
                 Join 2 million+ users who trust JioLabs for their diagnostic needs. Get 15% off on your first booking with code: FIRSTJIO
               </p>
               <div className="flex flex-col sm:flex-row gap-6 justify-center relative z-10">
                 <button className="px-12 py-6 bg-white text-emerald-700 rounded-[24px] font-black uppercase tracking-[0.2em] text-xs shadow-2xl hover:bg-slate-100 transition-all active:scale-95">
                   Get Started Now
                 </button>
                 <button className="px-12 py-6 bg-emerald-700 text-white rounded-[24px] font-black uppercase tracking-[0.2em] text-xs hover:bg-emerald-800 transition-all border border-emerald-500 active:scale-95 shadow-2xl">
                   Browse All Tests
                 </button>
               </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      
      <BookingCart 
        items={cart} 
        onRemove={removeFromCart} 
        onClose={() => setIsCartOpen(false)} 
        isOpen={isCartOpen} 
      />

      {/* Floating Action Button */}
      <motion.button 
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-8 right-8 z-40 bg-emerald-500 text-white p-5 rounded-full shadow-[0_20px_50px_rgba(16,185,129,0.3)] flex items-center gap-3 font-black uppercase tracking-[0.2em] text-[10px] group overflow-hidden"
      >
        <MessageSquare className="w-6 h-6" />
        <span className="hidden sm:inline">WhatsApp Support</span>
      </motion.button>
    </div>
  );
}
