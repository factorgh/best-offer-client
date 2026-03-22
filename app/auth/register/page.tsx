"use client";

import { useState } from "react";
import Link from "next/link";
import { Check } from "lucide-react";

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
    acceptTerms: false,
  });

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans">
      {/* Top Header Section */}
      <div className="container mx-auto px-6 pt-12 flex justify-between items-center max-w-5xl">
         <Link href="/" className="flex flex-col items-center group">
            <div className="flex bg-primary-red p-2.5 items-center justify-center transform group-hover:scale-105 transition-transform">
               <span className="text-4xl font-black text-white italic tracking-tighter leading-none">B</span>
               <span className="text-[9px] font-black text-white/90 uppercase tracking-[0.3em] mt-1 ml-1">OFFER</span>
            </div>
         </Link>
         <Link href="/help" className="text-[11px] font-bold text-gray-500 hover:text-primary-red border-b border-gray-500 hover:border-primary-red transition-all">
            Help
         </Link>
      </div>

      <main className="flex-1 container mx-auto px-6 py-20 flex flex-col md:flex-row gap-16 items-start justify-center max-w-7xl">
        {/* Left Side: Info */}
        <div className="max-w-md space-y-10 py-8">
          <div className="space-y-6">
            <h2 className="text-3xl font-black text-[#333333] tracking-tight leading-[1.1]">Register with BestOffer Today</h2>
            <p className="text-[13px] text-gray-500 font-bold leading-relaxed uppercase tracking-wide">
              Creating a BestOffer account takes you one step closer to finding your next vehicle. Register as a Guest or upgrade your account for full bidding and buying privileges. You'll also receive important updates and the latest inventory highlights directly to your inbox.
            </p>
          </div>
          
          <div className="space-y-8">
            <div>
              <h3 className="text-xs font-black text-[#333333] uppercase tracking-wider mb-3">BestOffer Registered Buyer Account</h3>
              <p className="text-[11px] text-gray-400 font-bold leading-relaxed uppercase tracking-tight">
                Upgrading your account to become a BestOffer Registered Buyer gives you full access to bid on and buy vehicles from any of our 200+ locations. Once your membership fee is submitted and buying documents are reviewed, you'll be ready to bid and buy.
              </p>
            </div>
            
            <div>
              <h3 className="text-xs font-black text-[#333333] uppercase tracking-wider mb-3">BestOffer Guest Account</h3>
              <p className="text-[11px] text-gray-400 font-bold leading-relaxed uppercase tracking-tight">
                Browse thousands of vehicles in our inventory, add vehicles to your Watch List and watch our daily online auctions in real time. Free BestOffer Guest accounts do not qualify to bid on and buy vehicles until you upgrade to a Registered Buyer Account.
              </p>
            </div>
          </div>

          <div className="bg-neutral-grey/20 p-8 rounded-lg border border-neutral-grey group cursor-pointer">
             <div className="relative w-full h-48 bg-black rounded overflow-hidden flex items-center justify-center">
                <div className="absolute inset-0 bg-primary-red/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                <span className="relative z-10 text-white font-black text-[10px] uppercase tracking-[0.4em] text-center px-8">Video: Top Reasons to REGISTER with BESTOFFER</span>
             </div>
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="w-full max-w-xl bg-white p-12 rounded border border-neutral-grey shadow-sm">
          <h1 className="text-4xl font-black text-[#333333] mb-4">Create Account</h1>
          <div className="w-12 h-1 bg-primary-red mb-12" />

          <form className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest">First Name</label>
                <input 
                  type="text" 
                  className="w-full px-4 py-3 bg-neutral-grey/10 border border-gray-200 outline-none focus:border-primary-red transition-all text-sm font-bold"
                  required
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest">Last Name</label>
                <input 
                  type="text" 
                  className="w-full px-4 py-3 bg-neutral-grey/10 border border-gray-200 outline-none focus:border-primary-red transition-all text-sm font-bold"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest">Email</label>
              <input 
                type="email" 
                className="w-full px-4 py-3 bg-neutral-grey/10 border border-gray-200 outline-none focus:border-primary-red transition-all text-sm font-bold"
                required
              />
            </div>

            <div className="space-y-2 relative">
              <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest">Password</label>
              <input 
                type="password" 
                className="w-full px-4 py-3 bg-neutral-grey/10 border border-gray-200 outline-none focus:border-primary-red transition-all text-sm font-bold"
                required
              />
              <p className="text-[9px] text-gray-400 font-bold uppercase mt-1">Min 8 chars, 1 uppercase, 1 number</p>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest">Confirm Password</label>
              <input 
                type="password" 
                className="w-full px-4 py-3 bg-neutral-grey/10 border border-gray-200 outline-none focus:border-primary-red transition-all text-sm font-bold"
                required
              />
            </div>

            {/* Captcha Placeholder */}
            <div className="bg-[#F8F9FA] border border-gray-200 p-6 flex items-center justify-between mb-10 shadow-sm">
               <div className="flex items-center gap-4">
                  <div className="w-7 h-7 border-2 border-gray-300 bg-white rounded flex items-center justify-center">
                    <Check className="w-5 h-5 text-transparent" />
                  </div>
                  <span className="text-[13px] font-bold text-gray-600">I'm not a robot</span>
               </div>
               <div className="text-right flex flex-col items-center">
                  <img src="https://www.gstatic.com/recaptcha/api2/logo_48.png" className="w-8 h-8 opacity-60 mb-1" alt="reCAPTCHA" />
                  <span className="text-[8px] font-bold text-gray-400 uppercase tracking-tighter">reCAPTCHA</span>
               </div>
            </div>

            <div className="flex items-start gap-4">
              <input 
                type="checkbox" 
                id="terms"
                className="mt-1 w-5 h-5 accent-primary-red border-gray-300 rounded cursor-pointer"
                required
              />
              <label htmlFor="terms" className="text-[11px] text-gray-500 font-bold leading-relaxed uppercase tracking-wider cursor-pointer">
                By checking this box, you confirm that you've read and accepted our <Link href="#" className="text-primary-red hover:underline">Terms of Use</Link> and <Link href="#" className="text-primary-red hover:underline">Privacy Policy</Link>.
              </label>
            </div>

            <button 
              type="submit"
              className="w-full py-5 bg-primary-red/30 text-white font-black uppercase tracking-[0.3em] shadow-xl hover:brightness-110 transition-all text-sm mt-8"
            >
              Create Account
            </button>
          </form>
          
          <p className="text-center mt-8 text-[11px] font-bold text-gray-400 uppercase tracking-widest">
            Already a member? <Link href="/auth/login" className="text-primary-red hover:underline ml-1">Log In</Link>
          </p>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-12 bg-white border-t border-neutral-grey text-center">
         <div className="container mx-auto px-6 space-y-4">
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
               BestOffer | Two Westbrook Corporate Center, 10th Floor, Westchester, IL 60154
            </p>
            <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
               {[
                 "Auction Rules/Buyer Agreement", 
                 "Terms and Conditions", 
                 "Privacy Policy", 
                 "Accessibility", 
                 "Cookie Preferences"
               ].map(item => (
                 <Link key={item} href="#" className="hover:text-primary-red border-b border-transparent hover:border-primary-red transition-all">{item}</Link>
               ))}
            </div>
            <p className="text-[10px] font-bold text-gray-300 uppercase tracking-widest mt-4">
               © 2026 BestOffer Holdings, LLC. All Rights Reserved
            </p>
         </div>
      </footer>
    </div>
  );
}
