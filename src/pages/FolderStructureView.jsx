import { useState } from 'react';
import { Folder, FolderOpen, FileCode, CheckCircle2, Copy, Check } from 'lucide-react';
import Card from '@/components/common/Card';
import Badge from '@/components/common/Badge';
import Button from '@/components/common/Button';
import { FOLDER_STRUCTURE_DATA } from '@/constants';

function TreeItem({ item, depth = 0 }) {
  const [isOpen, setIsOpen] = useState(true);
  const isFolder = item.type === 'folder';

  return (
    <div className="select-none">
      <div
        onClick={() => isFolder && setIsOpen(!isOpen)}
        className={`flex items-center gap-2 py-1.5 px-2.5 rounded-lg text-sm transition-colors ${
          isFolder
            ? 'cursor-pointer hover:bg-slate-100 font-medium text-slate-800'
            : 'text-slate-600 hover:bg-slate-50'
        }`}
        style={{ paddingLeft: `${depth * 1.5 + 0.75}rem` }}
      >
        {isFolder ? (
          isOpen ? (
            <FolderOpen className="w-4 h-4 text-amber-500 shrink-0" />
          ) : (
            <Folder className="w-4 h-4 text-amber-500 shrink-0" />
          )
        ) : (
          <FileCode className="w-4 h-4 text-indigo-500 shrink-0" />
        )}

        <span className="font-mono text-xs sm:text-sm font-semibold">{item.name}</span>

        {item.desc && (
          <span className="text-xs text-slate-400 hidden md:inline-block ml-2 border-l border-slate-200 pl-2">
            {item.desc}
          </span>
        )}
      </div>

      {isFolder && isOpen && item.children && (
        <div className="border-l border-slate-200 ml-4">
          {item.children.map((child, idx) => (
            <TreeItem key={idx} item={child} depth={depth + 1} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function FolderStructureView() {
  const [copied, setCopied] = useState(false);

  const rawStructureText = `santosh-deepali/
├── public/                # Static assets (favicon, manifest, robots.txt)
├── src/
│   ├── assets/            # Bundled images, svg, icons
│   ├── components/        # Reusable UI components
│   │   ├── common/        # Primitive reusable widgets (Button, Modal, Card)
│   │   └── layout/        # Layout wrappers (Navbar, Footer, Sidebar)
│   ├── constants/         # App-level constants, configs, nav links
│   ├── context/           # React Context providers (Theme, Auth, Cart)
│   ├── hooks/             # Custom reusable React hooks
│   ├── pages/             # Route/View components (Home, Dashboard, Settings)
│   ├── services/          # API & HTTP services (Axios / Fetch instances)
│   ├── styles/            # Tailwind CSS imports & global stylesheets
│   ├── utils/             # Helper / utility functions (dates, string, math)
│   ├── App.jsx            # Main root application layout
│   └── main.jsx           # App mounting point with Context Providers
├── .gitignore
├── index.html
├── jsconfig.json          # Alias config (@/* -> src/*)
├── package.json
├── vite.config.js         # Vite + Tailwind CSS v4 config
└── README.md`;

  const handleCopy = () => {
    navigator.clipboard.writeText(rawStructureText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-indigo-900 via-indigo-800 to-slate-900 text-white rounded-2xl p-6 sm:p-8 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <Badge variant="indigo" className="bg-indigo-500/30 text-indigo-200 border-indigo-400/30 mb-3">
              Standard Architecture
            </Badge>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Production React + Vite Folder Structure
            </h1>
            <p className="text-indigo-200 text-sm mt-2 max-w-2xl leading-relaxed">
              हा फोल्डर स्ट्रक्चर इंडस्ट्रीच्या Best Practices नुसार तयार केला आहे. यामुळे प्रोजेक्ट स्केलेबल, 
              वाचायला सोपा आणि मेंटेन करायला अगदी सहज होतो.
            </p>
          </div>
          <Button
            variant="secondary"
            size="sm"
            onClick={handleCopy}
            className="bg-white/10 hover:bg-white/20 text-white border border-white/20"
            icon={copied ? Check : Copy}
          >
            {copied ? 'Copied Structure!' : 'Copy Tree'}
          </Button>
        </div>
      </div>

      {/* Two Column Layout: Interactive Tree & Folder Details */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Interactive Tree View */}
        <div className="lg:col-span-5">
          <Card>
            <Card.Header
              title="Interactive Tree Viewer"
              subtitle="क्लिक करून फोल्डर्स एक्सप्लोर करा (Expand/Collapse)"
            />
            <Card.Body className="max-h-[580px] overflow-y-auto">
              <div className="space-y-1">
                {FOLDER_STRUCTURE_DATA.map((item, index) => (
                  <TreeItem key={index} item={item} />
                ))}
              </div>
            </Card.Body>
          </Card>
        </div>

        {/* Breakdown Card Grid */}
        <div className="lg:col-span-7 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Card hover={false} className="border-l-4 border-l-indigo-500">
              <div className="flex items-center gap-2 mb-2 font-semibold text-slate-900">
                <CheckCircle2 className="w-4 h-4 text-indigo-600" />
                <span>src/components/</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                <strong>common/</strong> मध्ये पुन्हा वापरता येणारे Buttons, Cards, Modals ठेवा. 
                <strong>layout/</strong> मध्ये Navbar, Footer, Sidebar यासारखे स्ट्रक्चर्स ठेवा.
              </p>
            </Card>

            <Card hover={false} className="border-l-4 border-l-emerald-500">
              <div className="flex items-center gap-2 mb-2 font-semibold text-slate-900">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>src/pages/</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                प्रत्येक Route किंवा स्क्रीनसाठी वेगळे पेज कंपोनंट (उदा. Home, About, Dashboard) 
                इथे ठेवा.
              </p>
            </Card>

            <Card hover={false} className="border-l-4 border-l-amber-500">
              <div className="flex items-center gap-2 mb-2 font-semibold text-slate-900">
                <CheckCircle2 className="w-4 h-4 text-amber-600" />
                <span>src/hooks/ & context/</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                <strong>hooks/</strong> मध्ये कस्टम लॉजिक (उदा. useLocalStorage, useAuth) आणि 
                <strong>context/</strong> मध्ये ग्लोबल स्टेट्स (उदा. Theme, Cart) ठेवा.
              </p>
            </Card>

            <Card hover={false} className="border-l-4 border-l-violet-500">
              <div className="flex items-center gap-2 mb-2 font-semibold text-slate-900">
                <CheckCircle2 className="w-4 h-4 text-violet-600" />
                <span>src/services/ & utils/</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                <strong>services/</strong> मध्ये सर्व API calls / HTTP लॉजिक आणि 
                <strong>utils/</strong> मध्ये प्युअर फंक्शन्स (Formatters, Helpers) ठेवा.
              </p>
            </Card>
          </div>

          {/* Quick Alias Tip */}
          <Card className="bg-indigo-50/50 border-indigo-200">
            <h4 className="font-semibold text-indigo-950 text-sm mb-1 flex items-center gap-2">
              Path Alias Configured: <code>@/*</code>
            </h4>
            <p className="text-xs text-indigo-900/80 leading-relaxed">
              <code>../../../components/Button</code> ऐवजी थेट <code>@/components/common/Button</code> 
              अशी सोपी आणि सुरक्षित import path वापरू शकता! हे <code>vite.config.js</code> आणि 
              <code>jsconfig.json</code> मध्ये सेट केले आहे.
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
}
