import { useState, useEffect } from 'react';
import { Plus, Minus, Bell, ShieldCheck, Check } from 'lucide-react';
import Card from '@/components/common/Card';
import Button from '@/components/common/Button';
import Badge from '@/components/common/Badge';
import Modal from '@/components/common/Modal';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { useToggle } from '@/hooks/useToggle';
import { projectService } from '@/services/api';
import { formatDate } from '@/utils/helpers';

export default function ComponentsShowcase() {
  // Demo states
  const [count, setCount] = useLocalStorage('demo_counter', 0);
  const [isModalOpen, toggleModal] = useToggle(false);
  const [stats, setStats] = useState(null);
  const [loadingStats, setLoadingStats] = useState(true);

  useEffect(() => {
    projectService.getProjectStats().then((data) => {
      setStats(data);
      setLoadingStats(false);
    });
  }, []);

  return (
    <div className="space-y-8">
      {/* Intro */}
      <div>
        <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
          Reusable Components & Live Hooks Showcase
        </h2>
        <p className="text-sm text-slate-500 mt-1">
          या प्रोजेक्टमधील सर्व components आणि custom hooks थेट Tailwind CSS सह कसे काम करतात ते खाली पाहा.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Buttons Showcase */}
        <Card>
          <Card.Header
            title="Buttons (common/Button)"
            subtitle="विभिन्न Variants आणि Sizes चे बटन्स"
          />
          <Card.Body className="space-y-3">
            <div className="flex flex-wrap gap-2">
              <Button variant="primary" size="sm">Primary Sm</Button>
              <Button variant="primary" size="md">Primary Md</Button>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button variant="secondary" size="sm">Secondary</Button>
              <Button variant="outline" size="sm">Outline</Button>
              <Button variant="ghost" size="sm">Ghost</Button>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button variant="danger" size="sm">Danger</Button>
              <Button variant="success" size="sm" icon={ShieldCheck}>Verified</Button>
            </div>
          </Card.Body>
        </Card>

        {/* Badges Showcase */}
        <Card>
          <Card.Header
            title="Badges (common/Badge)"
            subtitle="Status आणि Tagging साठी सोपे Badges"
          />
          <Card.Body className="space-y-4">
            <div className="flex flex-wrap gap-2">
              <Badge variant="indigo">React 19</Badge>
              <Badge variant="emerald">Vite 8</Badge>
              <Badge variant="amber">Tailwind v4</Badge>
              <Badge variant="rose">Production Ready</Badge>
              <Badge variant="slate">Clean Code</Badge>
            </div>
            <p className="text-xs text-slate-500">
              Today's Date (via utils/helpers.js):{' '}
              <span className="font-semibold text-slate-700">{formatDate()}</span>
            </p>
          </Card.Body>
        </Card>

        {/* Custom Hook: useLocalStorage */}
        <Card>
          <Card.Header
            title="Hook: useLocalStorage"
            subtitle="Browser LocalStorage सह sync होणारा counter"
          />
          <Card.Body className="space-y-4">
            <div className="flex items-center justify-center p-4 bg-slate-50 rounded-xl border border-slate-100">
              <span className="text-4xl font-extrabold text-indigo-600 font-mono">
                {count}
              </span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <Button
                variant="outline"
                size="sm"
                icon={Minus}
                onClick={() => setCount((c) => Math.max(0, c - 1))}
              >
                Decr
              </Button>
              <Button
                variant="primary"
                size="sm"
                icon={Plus}
                onClick={() => setCount((c) => c + 1)}
              >
                Incr
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setCount(0)}
              >
                Reset
              </Button>
            </div>
            <p className="text-[11px] text-center text-slate-400">
              पेज रिफ्रेश केले तरी ही व्हॅल्यू सेव्ह राहते!
            </p>
          </Card.Body>
        </Card>

        {/* Modal Dialog */}
        <Card>
          <Card.Header
            title="Modal (common/Modal)"
            subtitle="Accessible Pop-up Dialog"
          />
          <Card.Body className="space-y-3">
            <p className="text-xs text-slate-600">
              ESC की दाबून किंवा बाहेरील क्लोज बटण दाबून सहज बंद होणारे मॉडेल:
            </p>
            <Button
              variant="primary"
              size="md"
              className="w-full"
              icon={Bell}
              onClick={toggleModal}
            >
              Open Interactive Modal
            </Button>
          </Card.Body>
        </Card>

        {/* API Service Demo */}
        <Card className="md:col-span-2">
          <Card.Header
            title="Service Layer (services/api.js)"
            subtitle="प्रोजेक्ट स्टेटस आणि आकडेवारी API द्वारे लोड होत आहे"
            action={<Badge variant="emerald">Live Service</Badge>}
          />
          <Card.Body>
            {loadingStats ? (
              <div className="py-6 text-center text-sm text-slate-400 animate-pulse">
                Loading service data...
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                <div className="p-3 bg-slate-50 rounded-lg">
                  <div className="text-lg font-bold text-slate-800">{stats?.totalComponents}+</div>
                  <div className="text-xs text-slate-500">Components</div>
                </div>
                <div className="p-3 bg-slate-50 rounded-lg">
                  <div className="text-lg font-bold text-slate-800">{stats?.customHooks}</div>
                  <div className="text-xs text-slate-500">Custom Hooks</div>
                </div>
                <div className="p-3 bg-slate-50 rounded-lg">
                  <div className="text-lg font-bold text-slate-800">{stats?.buildTool}</div>
                  <div className="text-xs text-slate-500">Bundler</div>
                </div>
                <div className="p-3 bg-slate-50 rounded-lg">
                  <div className="text-lg font-bold text-indigo-600">{stats?.cssEngine}</div>
                  <div className="text-xs text-slate-500">Styling</div>
                </div>
              </div>
            )}
          </Card.Body>
        </Card>
      </div>

      {/* Demo Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={toggleModal}
        title="Interactive Modal Component"
        footer={
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={toggleModal}>
              Cancel
            </Button>
            <Button variant="primary" size="sm" icon={Check} onClick={toggleModal}>
              Got It!
            </Button>
          </div>
        }
      >
        <div className="space-y-3">
          <p>
            हा मोडल <code>src/components/common/Modal.jsx</code> मधून येत आहे.
          </p>
          <div className="p-3 bg-indigo-50 text-indigo-900 rounded-lg text-xs leading-relaxed">
            Tailwind CSS द्वारे स्मूद ऍनिमेशन, बॅकड्रॉप ब्लर आणि ऍक्सेसिबिलिटी (Escape key detection) 
            सुलभतेने हाताळली गेली आहे.
          </div>
        </div>
      </Modal>
    </div>
  );
}
