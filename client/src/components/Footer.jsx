import React from 'react';
import { Link } from 'react-router-dom';
import { Dumbbell, Mail, Phone, MapPin, Instagram, Facebook, Youtube } from 'lucide-react';

// SVG Component for new X Logo
const XLogo = ({ className = "w-5 h-5" }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-12 border-b border-slate-800">
          {/* Brand Info */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-rose-600 to-rose-400 flex items-center justify-center text-white shadow-lg shadow-rose-600/30">
                <Dumbbell className="w-5 h-5 transform -rotate-45" />
              </div>
              <span className="text-2xl font-black tracking-wider text-white font-outfit">
                IRONPULSE
              </span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed">
              Empowering fitness enthusiasts, elite trainers, and fitness communities worldwide with seamless management, interactive sessions, and cutting-edge workout tracking.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a href="https://x.com" target="_blank" rel="noreferrer" className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-rose-600 hover:text-white flex items-center justify-center transition text-slate-400" aria-label="X (Twitter)">
                <XLogo className="w-4 h-4" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-rose-600 hover:text-white flex items-center justify-center transition text-slate-400" aria-label="Instagram">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-rose-600 hover:text-white flex items-center justify-center transition text-slate-400" aria-label="Facebook">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noreferrer" className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-rose-600 hover:text-white flex items-center justify-center transition text-slate-400" aria-label="YouTube">
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-lg font-outfit mb-4 border-l-4 border-rose-500 pl-3">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/" className="hover:text-rose-400 transition">Home Overview</Link></li>
              <li><Link to="/classes" className="hover:text-rose-400 transition">Browse Fitness Classes</Link></li>
              <li><Link to="/forum" className="hover:text-rose-400 transition">Community Discussions</Link></li>
              <li><Link to="/login" className="hover:text-rose-400 transition">Member Portal Login</Link></li>
              <li><Link to="/register" className="hover:text-rose-400 transition">Join IronPulse Community</Link></li>
            </ul>
          </div>

          {/* Class Categories */}
          <div>
            <h4 className="text-white font-bold text-lg font-outfit mb-4 border-l-4 border-rose-500 pl-3">
              Popular Programs
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/classes?category=HIIT" className="hover:text-rose-400 transition">High Intensity Interval (HIIT)</Link></li>
              <li><Link to="/classes?category=Yoga" className="hover:text-rose-400 transition">Vinyasa & Power Yoga</Link></li>
              <li><Link to="/classes?category=Strength" className="hover:text-rose-400 transition">Heavy Strength Training</Link></li>
              <li><Link to="/classes?category=Pilates" className="hover:text-rose-400 transition">Core Pilates & Conditioning</Link></li>
              <li><Link to="/classes?category=Cardio" className="hover:text-rose-400 transition">Cardio Endurance Blast</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-bold text-lg font-outfit mb-4 border-l-4 border-rose-500 pl-3">
              Contact Us
            </h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3 text-slate-400">
                <MapPin className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                <span>100 Pulse Plaza, Fitness Boulevard, New York, NY 10001</span>
              </li>
              <li className="flex items-center gap-3 text-slate-400">
                <Phone className="w-5 h-5 text-rose-500 shrink-0" />
                <span>+1 (800) 555-PULSE</span>
              </li>
              <li className="flex items-center gap-3 text-slate-400">
                <Mail className="w-5 h-5 text-rose-500 shrink-0" />
                <span>support@ironpulse.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} IronPulse Fitness Platform. All rights reserved.</p>
          <div className="flex gap-6">
            <span className="hover:text-slate-400 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-slate-400 cursor-pointer">Terms of Service</span>
            <span className="hover:text-slate-400 cursor-pointer">Community Guidelines</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
