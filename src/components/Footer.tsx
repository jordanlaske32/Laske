import { motion } from "motion/react";
import { Instagram, Twitter, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="py-12 bg-black border-t border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div className="lg:col-span-2">
            <a href="#" className="text-2xl font-black tracking-tighter text-white italic mb-6 block">
              LASKE<span className="text-[#E2FF00]">PERFORMANCE</span>LAB
            </a>
            <p className="text-zinc-400 text-sm max-w-md leading-relaxed mb-8">
              Elite sports physical therapy and performance optimization for athletes who refuse to settle for "good enough." Founded by Jordan Laske, student physical therapist.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-zinc-400 hover:text-[#E2FF00] hover:border-[#E2FF00]/50 transition-all">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-zinc-400 hover:text-[#E2FF00] hover:border-[#E2FF00]/50 transition-all">
                <Twitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-zinc-400 hover:text-[#E2FF00] hover:border-[#E2FF00]/50 transition-all">
                <Mail size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <li><a href="#services" className="text-zinc-400 hover:text-[#E2FF00] text-sm transition-colors">Services</a></li>
              <li><a href="#process" className="text-zinc-400 hover:text-[#E2FF00] text-sm transition-colors">Process</a></li>
              <li><a href="#about" className="text-zinc-400 hover:text-[#E2FF00] text-sm transition-colors">About</a></li>
              <li><a href="#faq" className="text-zinc-400 hover:text-[#E2FF00] text-sm transition-colors">FAQ</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-6">Contact</h4>
            <ul className="space-y-4">
              <li className="flex gap-3 text-zinc-400 text-sm">
                <MapPin size={16} className="text-[#E2FF00] flex-shrink-0" />
                <span>123 Performance Way, Athlete City, ST 12345</span>
              </li>
              <li className="flex gap-3 text-zinc-400 text-sm">
                <Phone size={16} className="text-[#E2FF00] flex-shrink-0" />
                <span>(555) 123-4567</span>
              </li>
              <li className="flex gap-3 text-zinc-400 text-sm">
                <Mail size={16} className="text-[#E2FF00] flex-shrink-0" />
                <span>jordan@laskeperformance.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-zinc-600 text-[10px] uppercase font-bold tracking-widest">
            &copy; {new Date().getFullYear()} Laske Performance Lab. All rights reserved.
          </p>
          <p className="text-zinc-600 text-[10px] uppercase font-bold tracking-widest">
            Designed for athletes. Built for performance.
          </p>
        </div>
      </div>
    </footer>
  );
}
