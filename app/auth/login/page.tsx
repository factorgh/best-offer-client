"use client";

import { useState } from "react";
import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await login({ email, password });
      router.push("/");
    } catch (err) {
      alert("Invalid credentials");
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans">
      {/* Top Header Section */}
      <div className="container mx-auto px-6 pt-12 flex justify-between items-center max-w-xl">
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

      {/* Login Form Container */}
      <main className="flex-1 container mx-auto px-6 flex flex-col items-center pt-16">
         <div className="w-full max-w-[420px]">
            <h1 className="text-3xl font-bold text-[#333333] mb-2">Log in</h1>
            <div className="w-12 h-1 bg-primary-red mb-12" />

            <form onSubmit={handleSubmit} className="space-y-8">
               <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest">Email</label>
                  <input 
                     type="email" 
                     value={email}
                     onChange={(e) => setEmail(e.target.value)}
                     className="w-full px-4 py-3 border border-gray-200 outline-none focus:border-primary-red transition-all text-sm font-medium"
                     required
                  />
               </div>

               <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest">Password</label>
                  <input 
                     type="password" 
                     value={password}
                     onChange={(e) => setPassword(e.target.value)}
                     className="w-full px-4 py-3 border border-gray-200 outline-none focus:border-primary-red transition-all text-sm font-medium"
                     required
                  />
               </div>

               <div className="flex items-center gap-2">
                  <input type="checkbox" id="remember" className="w-4 h-4 accent-primary-red" />
                  <label htmlFor="remember" className="text-xs font-bold text-gray-500 uppercase tracking-tight">Remember Me</label>
               </div>

               <button 
                  type="submit"
                  className="w-full bg-primary-red text-white py-4 font-black text-sm uppercase tracking-widest rounded-sm shadow-xl hover:brightness-110 transition-all"
               >
                  Log in
               </button>
            </form>

            <div className="mt-8 text-center space-y-6">
               <Link href="/auth/forgot" className="text-xs font-black text-[#5C8AD1] hover:underline uppercase tracking-wide">
                  Forgot Password?
               </Link>
               <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">
                  Don't have an account? <Link href="/auth/register" className="text-primary-red hover:underline ml-1">Register</Link>
               </p>
            </div>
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
