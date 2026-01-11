'use client';

import { useState } from 'react';
import { Brain, Cpu, Zap, LineChart } from 'lucide-react';

const highlights = [
  {
    title: "Cosmology-Informed Neural Networks",
    description: "Detecting deviations from Lambda-CDM model in Dark Matter Power Spectrum",
    icon: Brain,
    metrics: "95% detection accuracy",
    color: "from-purple-500 to-pink-500",
  },
  {
    title: "Automated Skin Cancer Detection",
    description: "CNN with Hyperband optimization achieving 92.8% validation accuracy boost",
    icon: Cpu,
    metrics: "92.8% accuracy improvement",
    color: "from-blue-500 to-cyan-500",
  },
  {
    title: "Breast Cancer Prediction",
    description: "Hybrid approach with hyperparameter optimization for enhanced diagnostics",
    icon: LineChart,
    metrics: "Top 5% Kaggle benchmark",
    color: "from-green-500 to-emerald-500",
  },
  {
    title: "Generative AI in Healthcare",
    description: "Exploring GANs for synthetic medical imaging and data augmentation",
    icon: Zap,
    metrics: "Ongoing research",
    color: "from-orange-500 to-red-500",
  },
];

export default function ResearchHighlight() {
  const [active, setActive] = useState(0);

  const getColorClass = (index: number, activeIndex: number) => {
    if (index !== activeIndex) return 'bg-white hover:shadow-lg';

    switch (index) {
      case 0: return 'bg-gradient-to-br from-purple-500 to-pink-500 text-white transform scale-105 shadow-xl';
      case 1: return 'bg-gradient-to-br from-blue-500 to-cyan-500 text-white transform scale-105 shadow-xl';
      case 2: return 'bg-gradient-to-br from-green-500 to-emerald-500 text-white transform scale-105 shadow-xl';
      case 3: return 'bg-gradient-to-br from-orange-500 to-red-500 text-white transform scale-105 shadow-xl';
      default: return 'bg-white';
    }
  };

  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
      {highlights.map((item, index) => (
        <div
          key={index}
          className={`p-6 rounded-2xl border transition-all duration-500 cursor-pointer ${getColorClass(index, active)}`}
          onClick={() => setActive(index)}
          onMouseEnter={() => setActive(index)}
        >
          <div className={`p-3 rounded-xl w-fit mb-4 ${active === index ? 'bg-white/20' : 'bg-slate-100'
            }`}>
            <item.icon className="w-6 h-6" />
          </div>
          <h3 className="font-bold text-lg mb-2">{item.title}</h3>
          <p className={`text-sm mb-3 ${active === index ? 'text-white/90' : 'text-slate-600'
            }`}>
            {item.description}
          </p>
          <div className={`text-sm font-medium ${active === index ? 'text-white' : 'text-blue-600'
            }`}>
            {item.metrics}
          </div>
        </div>
      ))}
    </div>
  );
}