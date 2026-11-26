import { Heart } from 'lucide-react';
import { APP_CONFIG } from '@/constants';

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-slate-200 bg-white py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
        <div>
          <p className="font-medium text-slate-700">
            {APP_CONFIG.name}
          </p>
          <p className="mt-0.5">
            Designed with Scalable Architecture & Clean Code Standards
          </p>
        </div>

        <div className="flex items-center gap-1">
          <span>Crafted for</span>
          <span className="font-semibold text-slate-800">{APP_CONFIG.author}</span>
          <span>with</span>
          <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 mx-0.5" />
          <span>using Vite & Tailwind</span>
        </div>
      </div>
    </footer>
  );
}
