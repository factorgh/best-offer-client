"use client";

import Link from "next/link";
import { 
  Facebook, 
  Linkedin, 
  Instagram, 
  Youtube, 
  ChevronDown 
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#333333] text-gray-300 py-16 text-xs font-bold uppercase tracking-widest leading-relaxed">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10 border-b border-gray-600 pb-12 mb-12">
          {/* Company */}
          <div className="space-y-4">
            <h4 className="text-white text-sm font-black mb-4">Company</h4>
            <div className="flex flex-col space-y-2">
              <Link href="/about" className="hover:text-primary-red transition-colors">About Us</Link>
              <Link href="/locations" className="hover:text-primary-red transition-colors">Locations</Link>
              <Link href="/careers" className="hover:text-primary-red transition-colors">Careers</Link>
              <Link href="/investor-relations" className="hover:text-primary-red transition-colors">Investor Relations</Link>
              <Link href="/apps" className="hover:text-primary-red transition-colors">BestOffer Apps</Link>
              <Link href="/blog" className="hover:text-primary-red transition-colors">Blog</Link>
            </div>
          </div>

          {/* Vehicles */}
          <div className="space-y-4">
            <h4 className="text-white text-sm font-black mb-4">Vehicles</h4>
            <div className="flex flex-col space-y-2">
              <Link href="/vehicles/cars" className="hover:text-primary-red transition-colors">Cars</Link>
              <Link href="/vehicles/trucks" className="hover:text-primary-red transition-colors">Trucks</Link>
              <Link href="/vehicles/motorcycles" className="hover:text-primary-red transition-colors">Motorcycles</Link>
              <Link href="/vehicles/suvs" className="hover:text-primary-red transition-colors">SUVs</Link>
              <Link href="/vehicles/rvs" className="hover:text-primary-red transition-colors">RVs</Link>
            </div>
          </div>

          {/* Help */}
          <div className="space-y-4">
            <h4 className="text-white text-sm font-black mb-4">Help</h4>
            <div className="flex flex-col space-y-2">
              <Link href="/resources" className="hover:text-primary-red transition-colors">New Buyer Resources</Link>
              <Link href="/how-to-buy" className="hover:text-primary-red transition-colors">How to Buy</Link>
              <Link href="/brokers" className="hover:text-primary-red transition-colors">Find a Broker</Link>
              <Link href="/docs" className="hover:text-primary-red transition-colors">Documents & Forms</Link>
              <Link href="/videos" className="hover:text-primary-red transition-colors">Tutorial Videos</Link>
              <Link href="/contact" className="hover:text-primary-red transition-colors">Contact Us</Link>
            </div>
          </div>

          {/* App Store Links */}
          <div className="space-y-6 md:col-span-2">
            <div className="flex flex-col gap-4">
               <h4 className="text-white text-sm font-black mb-2">Download the App</h4>
               <div className="flex gap-4">
                  <div className="h-10 w-32 bg-black border border-gray-600 rounded flex items-center justify-center cursor-pointer hover:border-gray-400">
                    <span className="text-[10px]">App Store</span>
                  </div>
                  <div className="h-10 w-32 bg-black border border-gray-600 rounded flex items-center justify-center cursor-pointer hover:border-gray-400">
                    <span className="text-[10px]">Google Play</span>
                  </div>
               </div>
            </div>

            <div className="space-y-4">
               <h4 className="text-white text-sm font-black mb-2">Follow Us</h4>
               <div className="flex gap-4">
                  <Facebook className="w-5 h-5 hover:text-white cursor-pointer" />
                  <Linkedin className="w-5 h-5 hover:text-white cursor-pointer" />
                  <Instagram className="w-5 h-5 hover:text-white cursor-pointer" />
                  <Youtube className="w-5 h-5 hover:text-white cursor-pointer" />
               </div>
            </div>
          </div>
        </div>

        {/* Grid Footer Sub-sections (as per Screenshot 2) */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-y-12 gap-x-10 mb-16 border-b border-gray-600 pb-12">
          {[
            { title: "BestOffer Interact™", items: ["Innovative Auto Auction Tools"] },
            { title: "BestOffer Transport™", items: ["Door-to-Door Vehicle Delivery"] },
            { title: "BestOffer Buy Now™", items: ["Don't Wait for an Auction"] },
            { title: "Finance", items: ["Buy Now, Pay Over Time"] },
            { title: "BestOffer Loan Payoff®", items: ["Faster Payoff Payments"] },
            { title: "Inspection Services®", items: ["Remote Inspections & Appraisals"] },
            { title: "Dealer Cat Services", items: ["Offload Vehicles After Catastrophe"] },
            { title: "BestOffer AuctionNow®", items: ["Digital Auto Auction Platform"] },
          ].map(section => (
            <div key={section.title}>
              <h5 className="text-white text-[10px] font-black mb-3">{section.title}</h5>
              {section.items.map(i => (
                <p key={i} className="text-[9px] text-gray-400 leading-tight block hover:text-white cursor-pointer transition-colors font-bold uppercase tracking-widest">{i}</p>
              ))}
            </div>
          ))}
        </div>

        {/* Final Disclaimer */}
        <div className="flex flex-col md:flex-row justify-between items-center text-[10px] text-gray-500 font-black tracking-widest gap-4">
          <p>© 2026 BestOffer Holdings, LLC. All Rights Reserved</p>
          <div className="flex flex-wrap gap-4 text-center justify-center">
            <Link href="/auction-rules" className="hover:text-white transition-colors">Auction Rules/Buyer Agreement</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms & Conditions</Link>
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/accessibility" className="hover:text-white transition-colors">Accessibility</Link>
            <Link href="/cookie-preferences" className="hover:text-white transition-colors">Cookie Preferences</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
