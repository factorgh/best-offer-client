"use client";

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { 
  Search, 
  Menu, 
  ChevronDown,
  User,
  Search as SearchIcon,
  ChevronRight,
  Globe,
  Settings,
  Bell,
  Heart
} from 'lucide-react';

const VEHICLE_CATEGORIES = [
  { id: 'search', name: 'Search', heading: 'Quick Search' },
  { id: 'cars', name: 'Cars', heading: 'Popular Automobiles' },
  { id: 'suvs', name: 'SUVs', heading: 'SUV & Crossover Inventory' },
  { id: 'trucks', name: 'Pickup Trucks', heading: 'Light & Medium Duty Trucks' },
  { id: 'moto', name: 'Motorcycles', heading: 'Cruisers, Sport & Dirt Bikes' },
  { id: 'ev', name: 'Electric Vehicles', heading: 'Hybrid & Electric Inventory' },
  { id: 'heavy', name: 'Heavy Trucks', heading: 'Commercial & Vocational' },
  { id: 'rvs', name: 'RVs', heading: 'Campers & Motorhomes' },
  { id: 'trailers', name: 'Trailers', heading: 'Utility & Transport' },
  { id: 'rentals', name: 'Rental Vehicles', heading: 'Late Model Rentals' },
  { id: 'specialty', name: 'Specialty', heading: 'Exotics & Classics' },
];

const VEHICLE_SUBCONTENT: Record<string, string[]> = {
  cars: ["Toyota", "Honda", "Nissan", "BMW", "Mercedes-Benz", "Chevrolet", "Ford", "Hyundai", "Audi", "Lexus", "Volkswagen", "Dodge"],
  suvs: ["Jeep Wrangler", "Toyota RAV4", "Honda CR-V", "Ford Explorer", "Chevrolet Tahoe", "Nissan Rogue", "Kia Sorento", "Subaru Forester"],
  trucks: ["Ford F-150", "Chevrolet Silverado", "RAM 1500", "GMC Sierra", "Toyota Tacoma", "Nissan Frontier", "Ford Ranger"],
  moto: ["Harley-Davidson", "Honda", "Yamaha", "Kawasaki", "Polaris", "BMW", "Ducati", "Suzuki", "Triumph", "Can-Am"],
  ev: ["Tesla Model 3", "Tesla Model Y", "Nissan LEAF", "Chevrolet Bolt", "Ford F-150 Lightning", "Rivian R1T", "BMW i4", "Audi e-tron"],
  heavy: ["Freightliner", "Peterbilt", "Kenworth", "Mack", "International", "Volvo Trucks", "Hino", "Isuzu"],
  rvs: ["Winnebago", "Thor Motor Coach", "Forest River", "Jayco", "Airstream", "Grand Design", "Coachmen"],
  trailers: ["Utility", "Flatbed", "Enclosed", "Dump", "Container Chassis", "Dolly", "Grain Trailers"],
  rentals: ["Hertz Inventory", "Enterprise", "Avis", "Late Model Run & Drive", "Economy Rentals", "Luxury Rentals"],
  specialty: ["Ferrari", "Lamborghini", "Porsche 911", "Classic Mustangs", "Restomod Projects", "Bentley", "Rolls-Royce"],
  search: ["Run & Drive", "Buy Now", "Clear Title", "Salvage Title", "Flood Vehicles", "Auction Today", "Dream Rides"],
};

export default function Navigation() {
  const { state, logout } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [activeVehCat, setActiveVehCat] = useState('ev');
  const pathname = usePathname();

  const navLinks = [
    { name: "Vehicles", hasDropdown: true },
    { name: "Auctions", hasDropdown: true },
    { name: "My Auction Center", hasDropdown: true },
    { name: "Buying", href: "/buying" },
    { name: "Selling", href: "/selling" },
    { name: "Insights", href: "/insights" },
    { name: "Company", hasDropdown: true },
  ];

  const getSubLinks = (dropdown: string) => {
    switch(dropdown) {
        case 'Vehicles':
            return VEHICLE_CATEGORIES.map(cat => ({
                name: cat.name,
                href: `/vehicles?${cat.id === 'search' ? 'filter' : 'make'}=${cat.name}`
            }));
        case 'Auctions':
            return [
                { name: "Live Auctions", href: "/auctions?type=live" },
                { name: "Timed Auctions", href: "/auctions?type=timed" },
                { name: "Buy Now", href: "/auctions?type=buy-now" },
                { name: "Gov Auctions", href: "/auctions?type=gov" },
                { name: "Public Auctions", href: "/auctions?type=public" },
                { name: "Dream Rides", href: "/auctions?type=dream" },
                { name: "Electric Vehicle Auctions", href: "/auctions?type=ev" },
                { name: "Rec Rides", href: "/auctions?type=rec" },
                { name: "Specialty", href: "/auctions?type=specialty" },
                { name: "Virtual Lane", href: "/auctions?type=virtual" },
                { name: "Locations", href: "/locations" },
            ];
        case 'My Auction Center':
            return [
                { name: "Dashboard", href: "/dashboard" },
                { name: "Bids", href: "/dashboard/bids" },
                { name: "Watchlist", href: "/dashboard/watchlist" },
                { name: "Payments", href: "/dashboard/payments" },
                { name: "Notifications", href: "/dashboard/notifications" },
                { name: "Preferences", href: "/dashboard/preferences" },
            ];
        case 'Company':
            return [
                { name: "About Us", href: "/about" },
                { name: "Careers", href: "/careers" },
                { name: "Investor Relations", href: "/investors" },
                { name: "News", href: "/news" },
                { name: "Locations", href: "/locations" },
                { name: "Contact Us", href: "/contact" },
            ];
        default: return [];
    }
  };

  return (
    <header className="bg-white sticky top-0 z-[100] shadow-sm font-sans border-b border-border-subtle" onMouseLeave={() => setActiveDropdown(null)}>
      {/* Utility Bar */}
      <div className="bg-[#f2f2f2] border-b border-gray-200">
          <div className="container mx-auto px-8 h-8 flex items-center justify-end gap-6">
              <Link href="/help" className="text-[10px] font-bold text-gray-500 uppercase tracking-widest hover:text-primary-red transition-all">Help Center</Link>
              <div className="flex items-center gap-2 text-[10px] font-bold text-gray-500 uppercase tracking-widest cursor-pointer hover:text-primary-red">
                  <Globe className="w-3 h-3" /> EN / USD
              </div>
          </div>
      </div>

      <div className="container mx-auto px-0 bg-white relative flex flex-col">
        {/* Main Nav Area - Desktop Only */}
        <div className="hidden lg:flex h-[72px] items-stretch border-b border-gray-100">
            {/* Logo */}
            <Link href="/" className="bg-primary-red px-10 flex items-center justify-center min-w-[150px] group transition-all h-full z-10 shadow-lg">
                <div className="flex flex-col items-center">
                    <span className="text-4xl font-black text-white italic tracking-tighter leading-none">B</span>
                    <span className="text-[9px] font-black text-white/90 uppercase tracking-[0.4em] mt-1 group-hover:tracking-[0.5em] transition-all">OFFER</span>
                </div>
            </Link>

            <div className="flex-1 flex items-center justify-between px-8">
                <nav className="flex items-center gap-8 h-full">
                    {navLinks.map((link) => (
                        <div
                            key={link.name}
                            className="h-full flex items-center relative"
                            onMouseEnter={() => setActiveDropdown(link.name)}
                        >
                            <Link
                                href={link.href || "#"}
                                className={`flex items-center gap-1 text-[11px] font-black text-[#333333] hover:text-primary-red transition-all uppercase tracking-wider h-full ${
                                    pathname === link.href ? "text-primary-red" : ""
                                }`}
                            >
                                {link.name}
                                {link.hasDropdown && <ChevronDown className={`w-3.5 h-3.5 transition-transform ${activeDropdown === link.name ? 'rotate-180 text-primary-red' : 'text-gray-300'}`} />}
                            </Link>

                            {/* Standard Dropdown (Non-Vehicles) */}
                            {activeDropdown === link.name && link.name !== 'Vehicles' && link.hasDropdown && (
                                <div className="absolute top-full left-0 w-[240px] bg-white border-t-2 border-primary-red shadow-2xl z-50 animate-in fade-in slide-in-from-top-1 duration-200">
                                    <ul className="py-2">
                                        {getSubLinks(link.name).map(sub => (
                                            <li key={sub.name}>
                                                <Link 
                                                    href={sub.href} 
                                                    className="block px-6 py-3 text-[11px] font-black text-gray-600 hover:bg-gray-50 hover:text-primary-red transition-all uppercase tracking-wide border-b border-gray-50 last:border-0"
                                                    onClick={() => setActiveDropdown(null)}
                                                >
                                                    {sub.name}
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </div>
                    ))}
                </nav>

                <div className="flex items-center gap-6">
                    <div className="flex items-center gap-4 text-[10px] font-black text-gray-600 uppercase">
                        {state.isAuthenticated ? (
                            <div className="flex items-center gap-4">
                                <Link href="/dashboard" className="hover:text-primary-red transition-all flex items-center gap-2">
                                    <User className="w-4 h-4" /> Account
                                </Link>
                                <button onClick={logout} className="hover:text-primary-red transition-all">Log Out</button>
                            </div>
                        ) : (
                            <>
                                <Link href="/auth/register" className="hover:text-primary-red transition-all">Register</Link>
                                <span className="text-gray-300 w-[1px] h-3 bg-gray-200" />
                                <Link href="/auth/login" className="hover:text-primary-red transition-all">Log In</Link>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </div>

        {/* Search Row & Mega-Menu - Desktop Only */}
        <div className="hidden lg:flex h-[52px] items-center px-8 relative bg-white border-b border-gray-100">
             <div className="relative flex-1 group max-w-3xl">
               <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-primary-red transition-colors" />
               <input 
                 type="text" 
                 placeholder="Search for Vehicles, Auctions and Locations" 
                 className="w-full pl-12 pr-4 py-2 bg-gray-50 border border-transparent focus:border-primary-red focus:bg-white outline-none text-[11px] font-bold text-gray-700 placeholder:text-gray-400 transition-all rounded-md"
               />
             </div>
             <div className="flex items-center gap-4 ml-8">
                <Link href="/vehicles" className="bg-primary-red text-white h-9 px-8 text-[10px] font-black uppercase flex items-center justify-center tracking-widest rounded transition-all hover:brightness-110">
                    Search
                </Link>
                <div className="flex items-center gap-4 text-gray-400">
                    <Heart className="w-5 h-5 cursor-pointer hover:text-primary-red transition-all" />
                    <Bell className="w-5 h-5 cursor-pointer hover:text-primary-red transition-all" />
                </div>
             </div>

             {/* Vehicle Mega-Menu Renderer */}
             {activeDropdown === 'Vehicles' && (
                <div 
                    className="absolute top-full left-0 right-0 bg-white border-t-2 border-primary-red shadow-2xl z-50 animate-in fade-in slide-in-from-top-1 duration-200"
                    onMouseEnter={() => setActiveDropdown('Vehicles')}
                >
                    <div className="flex min-h-[480px]">
                        <div className="w-64 bg-[#F9FAFB] border-r border-gray-100 py-6">
                            {VEHICLE_CATEGORIES.map(cat => (
                                <button
                                    key={cat.id}
                                    onMouseEnter={() => setActiveVehCat(cat.id)}
                                    className={`w-full px-8 py-3.5 text-[11px] font-black uppercase tracking-widest text-left flex items-center justify-between transition-all ${activeVehCat === cat.id ? 'bg-white text-primary-red border-l-4 border-primary-red' : 'text-gray-500 hover:text-primary-red'}`}
                                >
                                    {cat.name}
                                    {(cat.id !== 'search' && cat.id !== 'learn') && <ChevronRight className="w-4 h-4" />}
                                </button>
                            ))}
                        </div>
                        <div className="flex-1 p-12 bg-white flex flex-col">
                            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-gray-400 border-b border-gray-100 pb-5 mb-10">
                                {VEHICLE_CATEGORIES.find(c => c.id === activeVehCat)?.heading || 'Inventory Items'}
                            </h3>
                            <div className="grid grid-cols-3 gap-y-6 gap-x-16 overflow-y-auto max-h-[300px] no-scrollbar">
                                {(VEHICLE_SUBCONTENT[activeVehCat] || []).map(item => (
                                    <Link 
                                        key={item} 
                                        href={`/vehicles?${activeVehCat === 'search' ? 'filter' : 'make'}=${item}`} 
                                        className="text-[12px] font-bold text-gray-600 hover:text-primary-red transition-all"
                                        onClick={() => setActiveDropdown(null)}
                                    >
                                        {item}
                                    </Link>
                                ))}
                            </div>
                            <div className="mt-auto pt-8 border-t border-gray-100">
                                <Link 
                                    href="/vehicles" 
                                    className="inline-block px-12 py-4 bg-primary-red text-white text-[10px] font-black uppercase tracking-widest transition-all rounded shadow-lg hover:brightness-110"
                                    onClick={() => setActiveDropdown(null)}
                                >
                                    Explore {VEHICLE_CATEGORIES.find(c => c.id === activeVehCat)?.name || 'All'} Inventory
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
             )}
        </div>
      </div>

      {/* Mobile Menu */}
      <div className="lg:hidden flex items-center justify-between px-6 py-4 border-t border-gray-100">
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2">
              <Menu className="w-6 h-6" />
          </button>
          <Link href="/" className="text-xl font-black italic text-primary-red tracking-tighter">B OFFER</Link>
          <SearchIcon className="w-6 h-6 text-gray-400" />
          
          {isMenuOpen && (
            <div className="fixed inset-0 bg-white z-[200] p-10 overflow-y-auto">
               <div className="flex justify-between items-center mb-10">
                   <div className="text-2xl font-black italic text-primary-red tracking-tighter">B OFFER</div>
                   <button onClick={() => setIsMenuOpen(false)}><Menu className="w-8 h-8 rotate-90" /></button>
               </div>
               <nav className="space-y-6">
                    {navLinks.map(link => (
                        <div key={link.name} className="space-y-4">
                            <div className="text-sm font-black uppercase tracking-widest text-[#333333] border-b border-gray-100 pb-4">{link.name}</div>
                            {link.hasDropdown && (
                                <ul className="pl-6 space-y-4">
                                    {getSubLinks(link.name).map(sub => (
                                        <li key={sub.name}>
                                            <Link href={sub.href} className="text-xs font-bold text-gray-500 uppercase tracking-widest hover:text-primary-red">{sub.name}</Link>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    ))}
               </nav>
            </div>
          )}
      </div>
    </header>
  );
}
