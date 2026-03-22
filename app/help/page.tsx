"use client";

import { useState } from "react";
import { 
  Search, 
  HelpCircle, 
  BookOpen, 
  ShieldCheck, 
  CreditCard, 
  Truck, 
  UserPlus, 
  ChevronRight,
  MessageSquare,
  Phone,
  Mail,
  ExternalLink
} from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";

const HELP_CATEGORIES = [
  {
    id: "getting-started",
    icon: UserPlus,
    title: "Registration & Login",
    description: "Account setup, document requirements, and membership tiers.",
    links: ["Registering as Guest vs. Business", "Required Documents", "Membership Fees", "Password Reset"]
  },
  {
    id: "bidding",
    icon: ShieldCheck,
    title: "Bidding & Buying",
    description: "How to bid, pre-bid instructions, and Buy Now™ rules.",
    links: ["Understanding Pre-Bids", "Live Auction Participation", "Broker Requirements", "Maximum Bids"]
  },
  {
    id: "payments",
    icon: CreditCard,
    title: "Payments & Fees",
    description: "Acceptable payment methods, storage fees, and late penalties.",
    links: ["Wire Transfer Instructions", "Credit Card Limits", "Payment Deadlines", "Fee Schedules"]
  },
  {
    id: "logistics",
    icon: Truck,
    title: "Transportation",
    description: "Vehicle pickup, international shipping, and gate passes.",
    links: ["Picking Up Your Vehicle", "Best Offer Transport Service", "International Shipping Partners", "Storage Fee Avoidance"]
  }
];

const FAQS = [
  {
    q: "How do I upgrade to a licensed business buyer account?",
    a: "Upload your business license and tax certificates in the 'Account Preferences' section. Our compliance team will review your documents within 24-48 business hours."
  },
  {
    q: "What is the ACV shown on vehicle listings?",
    a: "ACV stands for Actual Cash Value. This is the estimated retail value of the vehicle before any damage occurred, as provided by insurance carriers."
  },
  {
    q: "Can I inspect a vehicle before the auction starts?",
    a: "Yes, registered buyers can visit the branch location during normal business hours. Please bring your Gate Pass and government-issued ID."
  }
];

export default function HelpPage() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="min-h-screen bg-[#F8F9FA] flex flex-col font-sans">
      <Navigation />

      {/* Hero Search Section */}
      <section className="bg-primary-red py-16 lg:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10" />
        <div className="container mx-auto px-6 relative z-10 text-center">
          <h1 className="text-4xl lg:text-6xl font-black text-white italic uppercase tracking-tighter mb-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
            How Can We <span className="text-action-gold">Help You?</span>
          </h1>
          <div className="max-w-3xl mx-auto relative group">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-400 group-focus-within:text-primary-red transition-colors" />
            <input 
              type="text" 
              placeholder="Search help topics, error codes, or policy guides..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-16 pr-8 py-5 rounded-xl bg-white text-gray-800 text-lg font-bold shadow-2xl border-none outline-none focus:ring-4 focus:ring-action-gold/30 transition-all placeholder:text-gray-300"
            />
          </div>
        </div>
      </section>

      <main className="container mx-auto px-6 -mt-10 relative z-20 pb-24">
        {/* Category Matrix */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {HELP_CATEGORIES.map((cat) => (
            <div key={cat.id} className="bg-white p-8 rounded-2xl shadow-xl border border-white hover:border-primary-red/10 group transition-all cursor-pointer">
              <div className="w-14 h-14 bg-primary-red/5 rounded-2xl flex items-center justify-center mb-6 text-primary-red group-hover:bg-primary-red group-hover:text-white transition-all duration-300">
                <cat.icon className="w-7 h-7" />
              </div>
              <h3 className="text-lg font-black uppercase tracking-tight text-gray-800 mb-3 group-hover:text-primary-red transition-colors">{cat.title}</h3>
              <p className="text-sm font-bold text-gray-400 mb-6 leading-relaxed uppercase tracking-wider">{cat.description}</p>
              <ul className="space-y-4">
                {cat.links.map(link => (
                  <li key={link} className="flex items-center gap-2 group/link cursor-pointer">
                    <ChevronRight className="w-3.5 h-3.5 text-gray-300 group-hover/link:text-primary-red" />
                    <span className="text-[11px] font-black uppercase tracking-widest text-gray-600 hover:text-primary-red transition-colors">{link}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Top FAQs */}
          <div className="lg:col-span-2 space-y-8">
            <div className="flex items-center gap-3 mb-10">
              <BookOpen className="w-6 h-6 text-primary-red" />
              <h2 className="text-2xl font-black uppercase tracking-tighter text-gray-800">Frequently Asked <span className="text-primary-red">Questions</span></h2>
            </div>
            
            <div className="space-y-4">
              {FAQS.map((faq, i) => (
                <div key={i} className="bg-white rounded-xl p-6 lg:p-8 border border-gray-100 shadow-sm hover:shadow-md transition-all">
                  <h4 className="text-lg font-black text-gray-800 mb-4 flex items-start gap-4 uppercase italic tracking-tight">
                    <span className="text-primary-red">Q:</span> {faq.q}
                  </h4>
                  <p className="text-gray-500 font-bold leading-relaxed border-l-4 border-neutral-grey pl-6 uppercase text-xs tracking-wide">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Support Sidebar */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-xl overflow-hidden relative">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary-red/5 rounded-full -mr-16 -mt-16" />
              <h3 className="text-xl font-black uppercase tracking-tighter text-gray-800 mb-8">Direct <span className="text-primary-red">Support</span></h3>
              
              <div className="space-y-8">
                <div className="flex items-center gap-5 group">
                  <div className="w-12 h-12 rounded-xl bg-green-50 text-green-600 flex items-center justify-center group-hover:bg-green-600 group-hover:text-white transition-all">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Live Chat</p>
                    <p className="text-sm font-black text-gray-800 uppercase tracking-tight">Active Now · 2m wait</p>
                  </div>
                </div>

                <div className="flex items-center gap-5 group">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Phone Support</p>
                    <p className="text-sm font-black text-gray-800 uppercase tracking-tight">+1 (800) BEST-OFFER</p>
                  </div>
                </div>

                <div className="flex items-center gap-5 group">
                  <div className="w-12 h-12 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center group-hover:bg-orange-600 group-hover:text-white transition-all">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Email Tickets</p>
                    <p className="text-sm font-black text-gray-800 uppercase tracking-tight">Support@BestOffer.com</p>
                  </div>
                </div>
              </div>

              <button className="w-full mt-10 py-4 bg-primary-red text-white rounded-xl font-black uppercase text-xs tracking-[0.2em] shadow-lg shadow-primary-red/20 hover:brightness-110 active:scale-95 transition-all">
                Open Support Ticket
              </button>
            </div>

            {/* Quick Links */}
            <div className="bg-[#333333] rounded-2xl p-8 text-white shadow-xl">
              <h4 className="text-sm font-black uppercase tracking-widest mb-6 border-b border-white/10 pb-4">Resources</h4>
              <ul className="space-y-4">
                {["Buyer Terms & Conditions", "Privacy Shield Policy", "Branch Locations Map", "IAAI System Status"].map(item => (
                  <li key={item} className="flex items-center justify-between group cursor-pointer">
                    <span className="text-[11px] font-bold text-gray-400 group-hover:text-white transition-colors">{item}</span>
                    <ExternalLink className="w-3.5 h-3.5 text-gray-500 group-hover:text-action-gold" />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
