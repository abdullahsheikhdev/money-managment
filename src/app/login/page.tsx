'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Languages, Home, Building2, Eye, EyeOff } from 'lucide-react';

export default function LoginPage() {
  const [mode, setMode] = useState<'family' | 'bachelor'>('family');
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-screen bg-[#F3F7FA] font-sans flex flex-col">
      {/* Header */}
      <header className="flex justify-between items-center py-4 px-6 md:px-12 bg-white">
        <div className="text-2xl font-extrabold text-[#00501A] flex items-baseline gap-2">
          হিসাব রক্ষক
          <span className="text-sm font-medium text-gray-600">(Hisab Rokkhok)</span>
        </div>
        <div className="flex items-center gap-4">
          <button className="text-gray-600 hover:text-gray-900 transition-colors">
            <Languages className="w-5 h-5" />
          </button>
          <button className="text-sm font-bold text-[#00501A] hover:underline">
            লগ ইন
          </button>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1 flex flex-col lg:flex-row items-center justify-center p-6 md:p-12 gap-10 lg:gap-20 max-w-7xl mx-auto w-full">
        
        {/* Left Column */}
        <div className="flex-1 max-w-xl w-full">
          <h1 className="text-4xl lg:text-5xl font-extrabold text-[#00501A] leading-tight mb-6">
            আপনার অর্থের ওপর<br />পূর্ণ নিয়ন্ত্রণ রাখুন।
          </h1>
          <p className="text-lg text-gray-700 mb-10 leading-relaxed font-medium">
            বাংলাদেশি লাইফস্টাইলের জন্য বিশেষভাবে তৈরি অর্থ<br className="hidden md:block" />
            ব্যবস্থাপনা অ্যাপ। পরিবার বা হোস্টেল—যেখানেই থাকুন, হিসাব<br className="hidden md:block" />
            রাখা এখন আরও সহজ।
          </p>
          <div className="relative rounded-2xl overflow-hidden shadow-xl border-4 border-gray-800 bg-gray-800 aspect-4/3 w-full max-w-125">
             <div className="w-full h-full relative">
                <Image 
                  src="/images/dashboard.png" 
                  alt="Dashboard Preview" 
                  fill
                  className="object-cover rounded-xl"
                  priority
                />
             </div>
          </div>
        </div>

        {/* Right Column / Form Card */}
        <div className="bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-8 w-full max-w-115 border border-gray-100">
          <h2 className="text-[26px] font-extrabold text-[#0B1E28] mb-2">নতুন অ্যাকাউন্ট তৈরি করুন</h2>
          <p className="text-sm text-gray-500 mb-8 font-medium">নিবন্ধন করতে নিচের তথ্যগুলো পূরণ করুন</p>
          
          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-700 mb-3">আপনি কোন মোড ব্যবহার করতে চান?</label>
            <div className="flex gap-4">
              <button 
                onClick={() => setMode('family')}
                className={`flex-1 border rounded-xl p-5 flex flex-col items-center justify-center gap-2 transition-all ${
                  mode === 'family' 
                    ? 'border-[#00501A] bg-[#EAF4EB] text-[#00501A] ring-1 ring-[#00501A]' 
                    : 'border-gray-200 text-gray-600 hover:bg-gray-50'
                }`}
              >
                <Home className="w-7 h-7" />
                <div className="text-center">
                  <div className="font-extrabold text-base">ফ্যামিলি</div>
                  <div className="font-bold text-sm">(Family)</div>
                  <div className="text-[11px] mt-1 font-medium opacity-80">পুরো পরিবারের হিসাব</div>
                </div>
              </button>
              
              <button 
                onClick={() => setMode('bachelor')}
                className={`flex-1 border rounded-xl p-5 flex flex-col items-center justify-center gap-2 transition-all ${
                  mode === 'bachelor' 
                    ? 'border-[#00501A] bg-[#EAF4EB] text-[#00501A] ring-1 ring-[#00501A]' 
                    : 'border-gray-200 text-gray-600 hover:bg-gray-50'
                }`}
              >
                <Building2 className="w-7 h-7" />
                <div className="text-center">
                  <div className="font-extrabold text-base">ব্যাচেলর</div>
                  <div className="font-bold text-sm">(Bachelor)</div>
                  <div className="text-[11px] mt-1 font-medium opacity-80">মেস বা হোস্টেলের হিসাব</div>
                </div>
              </button>
            </div>
          </div>

          <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">পুরো নাম (Full Name)</label>
              <input 
                type="text" 
                placeholder="উদা: আব্দুল করিম" 
                className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#00501A] focus:border-transparent transition-shadow placeholder:text-gray-400" 
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">ইমেইল অথবা ফোন নম্বর</label>
              <input 
                type="text" 
                placeholder="example@mail.com বা ০১XXXXXXXXX" 
                className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#00501A] focus:border-transparent transition-shadow placeholder:text-gray-400" 
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">পাসওয়ার্ড</label>
              <div className="relative">
                <input 
                  type={showPassword ? 'text' : 'password'} 
                  placeholder="••••••••" 
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#00501A] focus:border-transparent transition-shadow placeholder:text-gray-400 tracking-widest" 
                />
                <button 
                  type="button" 
                  onClick={() => setShowPassword(!showPassword)} 
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <div className="flex items-start gap-3 mt-4 pt-1">
              <input 
                type="checkbox" 
                id="terms" 
                className="mt-1 w-4 h-4 text-[#00501A] border-gray-300 rounded focus:ring-[#00501A] cursor-pointer" 
              />
              <label htmlFor="terms" className="text-sm text-gray-700 cursor-pointer font-medium leading-tight pt-0.5">
                আমি হিসাব রক্ষকের <a href="#" className="text-[#00501A] underline font-bold hover:text-[#003d14]">শর্তাবলী</a> এবং <a href="#" className="text-[#00501A] underline font-bold hover:text-[#003d14]">গোপনীয়তা নীতি</a> মেনে নিচ্ছি।
              </label>
            </div>

            <button 
              type="submit" 
              className="w-full bg-[#00501A] hover:bg-[#003d14] text-white font-extrabold text-base rounded-lg py-4 mt-8 transition-colors shadow-md"
            >
              এগিয়ে যান (Continue)
            </button>
          </form>
          
          <div className="text-center mt-8 text-sm text-gray-700 font-medium">
            ইতিমধ্যেই অ্যাকাউন্ট আছে? <a href="#" className="text-[#00501A] font-extrabold hover:underline ml-1">লগ ইন করুন</a>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-[#F8FBFC] border-t border-gray-200 py-6 px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-4 text-sm font-semibold">
        <div className="text-[#00501A] font-extrabold text-lg">হিসাব রক্ষক</div>
        <div className="flex gap-6 text-gray-700">
          <a href="#" className="hover:text-[#00501A] transition-colors">গোপনীয়তা নীতি</a>
          <a href="#" className="hover:text-[#00501A] transition-colors">শর্তাবলী</a>
          <a href="#" className="hover:text-[#00501A] transition-colors">যোগাযোগ</a>
        </div>
        <div className="text-gray-500 font-medium text-xs">
          © ২০২৪ হিসাব রক্ষক। সর্বস্বত্ব সংরক্ষিত।
        </div>
      </footer>
    </div>
  );
}
