import { CheckCircle2 } from 'lucide-react';
import Card from '@/components/common/Card';

export default function GuidelinesView() {
  const rules = [
    {
      title: '1. Separation of Concerns (कामाची विभागणी)',
      desc: 'UI कंपोनंट्स (components/), डेटा फेचिंग (services/), ग्लोबल स्टेट (context/), आणि लॉजिक (hooks/) एकमेकांपासून वेगळे ठेवा.',
      tips: ['फक्त व्हिज्युअल कामासाठी कंपोनंट वापरा, डायरेक्ट API fetch कंपोनंटमध्ये न करता services मधून करा.'],
    },
    {
      title: '2. Reusable Primitives vs Feature Components',
      desc: 'लहान आणि अनेकदा वापरले जाणारे घटक (Buttons, Inputs, Modals) नेहमी components/common/ मध्ये ठेवा.',
      tips: ['एका विशिष्ट फिचरपुरते मर्यादित कंपोनंट्स (उदा. CartTable, UserProfile) फिचर फोल्डर किंवा pages मध्ये ठेवा.'],
    },
    {
      title: '3. Custom Hooks चा वापर',
      desc: 'जर एकाच प्रकारचे लॉजिक किंवा स्टेट 2 पेक्षा जास्त कंपोनंट्समध्ये लागत असेल, तर त्याचा Custom Hook बनवा.',
      tips: ['नेहमी use ने सुरू होणारे नाव द्या (उदा. useLocalStorage, useAuth, useDebounce).'],
    },
    {
      title: '4. Absolute Path Aliases (@/*)',
      desc: 'नेहमी @/ सह इम्पॉर्ट करा (उदा. @/components/common/Button).',
      tips: ['यामुळे फाईल इतर फोल्डरमध्ये हलवल्यास import errors येत नाहीत.'],
    },
  ];

  const namingConventions = [
    { item: 'Components & Pages', format: 'PascalCase', example: 'Button.jsx, HomePage.jsx, MainLayout.jsx' },
    { item: 'Custom Hooks', format: 'camelCase (use prefix)', example: 'useLocalStorage.js, useDebounce.js' },
    { item: 'Utility & Services', format: 'camelCase', example: 'helpers.js, api.js, authService.js' },
    { item: 'Constants', format: 'UPPER_SNAKE_CASE', example: 'APP_CONFIG, API_ENDPOINTS' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
          Architecture Guidelines & Best Practices
        </h2>
        <p className="text-sm text-slate-500 mt-1">
          प्रोजेक्ट वाढताना कोड स्वच्छ, मेंटेन करण्याजोगा आणि बग-मुक्त राहण्यासाठी खालील नियमांचे पालन करा.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {rules.map((rule, idx) => (
          <Card key={idx}>
            <Card.Header title={rule.title} />
            <Card.Body className="space-y-3">
              <p className="text-slate-700">{rule.desc}</p>
              <div className="bg-slate-50 border border-slate-200/80 rounded-lg p-3 text-xs space-y-1.5">
                {rule.tips.map((tip, tIdx) => (
                  <div key={tIdx} className="flex items-start gap-2 text-slate-600">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{tip}</span>
                  </div>
                ))}
              </div>
            </Card.Body>
          </Card>
        ))}
      </div>

      {/* Naming Conventions */}
      <Card>
        <Card.Header
          title="Naming Conventions (नावे देण्याची नियमावली)"
          subtitle="प्रोजेक्टमध्ये एकसंधता (Consistency) राखण्यासाठी"
        />
        <Card.Body>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-semibold">
                <tr>
                  <th className="py-2.5 px-3">घटक (Item)</th>
                  <th className="py-2.5 px-3">कन्व्हेन्शन (Format)</th>
                  <th className="py-2.5 px-3">उदाहरणे (Examples)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {namingConventions.map((row, i) => (
                  <tr key={i} className="hover:bg-slate-50/50">
                    <td className="py-2.5 px-3 font-medium text-slate-900">{row.item}</td>
                    <td className="py-2.5 px-3 font-mono text-indigo-600 text-xs">{row.format}</td>
                    <td className="py-2.5 px-3 font-mono text-slate-600 text-xs">{row.example}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card.Body>
      </Card>
    </div>
  );
}
