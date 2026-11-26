import { Layers, FolderTree, Palette, BookOpen } from 'lucide-react';
import { APP_CONFIG } from '@/constants';
import Badge from '@/components/common/Badge';

export default function Navbar({ activeTab, setActiveTab }) {
  const tabs = [
    { id: 'structure', label: 'Folder Structure', icon: FolderTree },
    { id: 'components', label: 'UI Components', icon: Palette },
    { id: 'guidelines', label: 'Architecture Guide', icon: BookOpen },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-white/90 backdrop-blur-md border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo / Brand */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-500 flex items-center justify-center text-white shadow-md shadow-indigo-200">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-slate-900 text-base sm:text-lg tracking-tight">
                  {APP_CONFIG.shortName}
                </span>
                <Badge variant="indigo">v{APP_CONFIG.version}</Badge>
              </div>
              <p className="text-xs text-slate-500 hidden sm:block">
                React 19 + Vite 8 + Tailwind CSS v4
              </p>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="flex items-center gap-1 sm:gap-2">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all duration-150 cursor-pointer ${
                    isActive
                      ? 'bg-indigo-50 text-indigo-700 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>
    </header>
  );
}
