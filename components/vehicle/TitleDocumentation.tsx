"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  FileText,
  Shield,
  Globe,
  AlertCircle,
  CheckCircle,
} from "lucide-react";
import { Documentation as VehicleDocumentation } from "@/types/vehicle";

interface TitleDocumentationProps {
  documentation: VehicleDocumentation;
  className?: string;
}

const TitleDocumentation: React.FC<TitleDocumentationProps> = ({
  documentation,
  className = "",
}) => {
  const titleTypeColors: Record<string, string> = {
    Clean: "bg-green-100 text-green-800 border-green-200",
    Salvage: "bg-red-100 text-red-800 border-red-200",
    Rebuilt: "bg-orange-100 text-orange-800 border-orange-200",
    Flood: "bg-blue-100 text-blue-800 border-blue-200",
    Theft: "bg-purple-100 text-purple-800 border-purple-200",
  };

  return (
    <div className={`bg-white rounded-xl shadow-lg border border-neutral-grey p-8 font-sans ${className}`}>
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-xl font-black text-[#333333] uppercase tracking-tighter">
            Title & Documentation
          </h3>
          <div className="p-2.5 bg-[#F8F9FA] rounded border border-neutral-grey">
            <FileText className="w-5 h-5 text-primary-red" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="p-6 bg-[#F8F9FA] rounded border border-neutral-grey shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
                  Title Type
                </span>
                <div className={`px-3 py-1 rounded text-[10px] font-black uppercase tracking-widest border ${titleTypeColors[documentation.titleType] || "bg-gray-100 text-gray-800 border-gray-200"}`}>
                  {documentation.titleType}
                </div>
              </div>
              <p className="text-2xl font-black text-[#333333] uppercase">
                {documentation.titleType}
              </p>
            </div>

            <div className="p-6 bg-[#F8F9FA] rounded border border-neutral-grey shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
                  Title State
                </span>
                <Shield className="w-4 h-4 text-primary-red" />
              </div>
              <p className="text-2xl font-black text-[#333333] uppercase">
                {documentation.titleState}
              </p>
            </div>
        </div>

        {/* Info Blocks */}
        <div className="space-y-4">
            <div className={`p-6 rounded border flex items-center gap-5 ${documentation.exportEligible ? "bg-green-50 border-green-100" : "bg-red-50 border-red-100"}`}>
                <div className={`p-3 rounded border shadow-sm ${documentation.exportEligible ? "bg-white border-green-100 text-green-600" : "bg-white border-red-100 text-red-600"}`}>
                    <Globe className="w-6 h-6" />
                </div>
                <div>
                   <h4 className="text-[11px] font-black text-[#333333] uppercase tracking-widest mb-1">Export Eligibility</h4>
                   <p className={`text-[11px] font-bold uppercase tracking-wide ${documentation.exportEligible ? "text-green-800" : "text-red-800"}`}>
                     {documentation.exportEligible ? "Eligible for international export" : "International export restrictions apply"}
                   </p>
                </div>
            </div>

            {documentation.specialNotes && (
               <div className="p-6 bg-amber-50 rounded border border-amber-100 flex items-center gap-5">
                    <div className="p-3 bg-white rounded border border-amber-100 shadow-sm text-amber-600">
                        <AlertCircle className="w-6 h-6" />
                    </div>
                    <div>
                        <h4 className="text-[11px] font-black text-[#333333] uppercase tracking-widest mb-1">Special Notes</h4>
                        <p className="text-[11px] font-bold text-amber-800 uppercase tracking-wide leading-relaxed">
                            {documentation.specialNotes}
                        </p>
                    </div>
               </div>
            )}
        </div>
    </div>
  );
};

export default TitleDocumentation;
