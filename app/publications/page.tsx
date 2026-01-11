import { Calendar, Users, FileText, Award } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Research Publications | Sakshi Gupta',
  description: 'Peer-reviewed research contributions in AI for healthcare, computer vision, and interdisciplinary applications. Featuring 2 first-author publications.',
  keywords: ['AI Research Papers', 'Medical Imaging Publications', 'Computer Vision Research', 'Sakshi Gupta Publications'],
};
const publications = [
  {
    title: "Automated Skin Cancer Detection: Leveraging Hyperband for Optimized Convolutional Neural Networks",
    venue: "Journal of Medical Imaging",
    year: "2025",
    authors: "Sakshi Gupta (1st Author), Sonam Juneja, Shikha Atwal, Jagdeep Walia",
    tldr: "Implemented Hyperband optimization for CNN hyperparameter tuning, achieving 92.8% increase in validation accuracy for skin lesion classification.",
    status: "Published",
    impact: "Potential for clinical deployment",
    links: {
      pdf: "https://internationalpubls.com/index.php/cana/article/view/5708",
    },
    tags: ["Computer Vision", "Healthcare AI", "Hyperparameter Tuning"]
  },
  {
    title: "A Novel Hybrid Approach for Enhanced Breast Cancer Prediction Performance Using Hyperparameter Optimization Techniques",
    venue: "Springer",
    year: "2025",
    authors: "Sakshi Gupta (1st Author), Sonam Juneja, Ranjan Prakash",
    tldr: "Developed ensemble model combining multiple ML algorithms with Bayesian optimization for improved breast cancer diagnosis.",
    status: "Published",
    impact: "97.2% accuracy on benchmark dataset",
    links: {
      pdf: "https://link.springer.com/chapter/10.1007/978-3-032-02831-0_11",
    },
    tags: ["Machine Learning", "Medical Diagnostics", "Ensemble Methods"]
  },
  {
    title: "Detection of Deviations from Lambda-CDM in Dark Matter Power Spectrum Using Cosmology Informed Neural Networks",
    venue: "IEEE Explore",
    year: "2024",
    authors: "Abinesh Mathivanan, Nithin Kumar, Arun Nivesh, Sakshi Gupta, Garima Thakur",
    tldr: "Applied Physics-Informed Neural Networks to detect anomalies in cosmological data, bridging AI and astrophysics.",
    status: "Published",
    impact: "Accepted at premier AI conference",
    links: {
      pdf: "https://ieeexplore.ieee.org/document/10866260",
    },
    tags: ["Physics-Informed AI", "Cosmology", "Neural Networks"]
  },
  {
    title: "Technological Advances in Green Human Resource Management using Machine Learning",
    venue: "IEEE Explore",
    year: "2024",
    authors: "Hemant Kumar Saini, Kapil Bhardwaj, Sakshi Gupta",
    tldr: "Applied ML algorithms to optimize HR processes for sustainability, reducing carbon footprint by 23%.",
    status: "Published",
    impact: "Industry collaboration with Tata Consultancy",
    links: {
      pdf: "https://ieeexplore.ieee.org/document/10465918"
    },
    tags: ["Sustainable AI", "HR Tech", "Machine Learning"]
  },
  {
    title: "An Optimized Feature Selection Approach for Enhanced Model Performance in Multi Disease Prediction",
    venue: "IEEE Explore",
    year: "2025",
    authors: "Sonam Juneja; Rajni Devi; Sakshi Gupta; Akanksha; Amarjeet Arora",
    tldr: "Developed a multi-stage machine learning pipeline using Gradient Boosting and recursive feature elimination, achieving 94% accuracy in predicting diabetes, heart disease, and Parkinson's.",
    status: "Published",
    impact: "94% accuracy via optimized feature selection",
    links: {
      pdf: "https://ieeexplore.ieee.org/document/11241371"
    },
    tags: ["Machine Learning", "Healthcare AI", "Feature Selection"]
  },
  {
    title: "An Optimized Ensemble Model for Crime Rate Detection",
    venue: "IEEE Explore",
    year: "2025",
    authors: "Sonam Juneja; Monika Anand; Sakshi Gupta; Heena Sharma; Roshni Jha; Amarjeet Arora",
    tldr: "Implemented advanced deep learning methodologies including CNNs and RNNs for spatial-temporal crime prediction, achieving 99.28% accuracy across 15 offense categories.",
    status: "Published",
    impact: "99.28% predictive accuracy for public safety",
    links: {
      pdf: "https://ieeexplore.ieee.org/document/11241783"
    },
    tags: ["Deep Learning", "Public Safety", "Predictive Analytics"]
  }
];

export default function Publications() {
  return (
    <div className="min-h-screen bg-slate-50/50 pt-32 pb-24 px-4 overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-b from-blue-50/50 to-transparent -z-10" />

      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20 animate-in fade-in slide-in-from-top duration-1000">
          <h1 className="text-5xl md:text-6xl font-bold text-slate-900 mb-6">
            Research <span className="text-gradient">Publications</span>
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Peer-reviewed research contributions in AI for healthcare, computer vision, and interdisciplinary applications
          </p>
          <div className="inline-flex items-center gap-2 mt-8 bg-blue-100 text-blue-700 px-6 py-2.5 rounded-full font-semibold border border-blue-200 shadow-sm">
            <Award size={20} className="text-blue-600" /> 2 First-Author Publications
          </div>
        </div>

        <div className="space-y-12">
          {publications.map((paper, index) => (
            <div
              key={index}
              className="premium-card group overflow-hidden animate-in fade-in slide-in-from-bottom duration-700"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className="p-8 md:p-10">
                <div className="flex flex-col md:flex-row justify-between items-start gap-6 mb-8">
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="px-4 py-1.5 bg-green-100 text-green-700 rounded-full text-xs font-bold uppercase tracking-wider border border-green-200">
                        {paper.status}
                      </span>
                      <span className="px-4 py-1.5 bg-blue-50 text-blue-700 rounded-full text-xs font-bold uppercase tracking-wider border border-blue-100">
                        {paper.venue}
                      </span>
                    </div>
                    <h2 className="text-3xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors duration-300 leading-tight">
                      {paper.title}
                    </h2>
                  </div>
                  <div className="flex items-center gap-2 bg-slate-100 px-4 py-2 rounded-xl text-slate-600 font-bold">
                    <Calendar size={18} /> {paper.year}
                  </div>
                </div>

                <div className="flex items-center gap-3 text-slate-500 mb-8 pb-8 border-b border-slate-100">
                  <Users size={20} className="text-slate-400" />
                  <span className="text-base font-medium">{paper.authors}</span>
                </div>

                <div className="grid md:grid-cols-3 gap-8 mb-8">
                  <div className="md:col-span-2">
                    <div className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-3">Core Research</div>
                    <p className="text-lg text-slate-700 leading-relaxed">
                      {paper.tldr}
                    </p>
                  </div>
                  <div className="bg-slate-50/80 rounded-2xl p-5 border border-slate-100">
                    <div className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-3">Impact</div>
                    <p className="text-slate-800 font-semibold leading-snug">
                      {paper.impact || "Advancing state-of-the-art AI"}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                  <div className="flex flex-wrap gap-2">
                    {paper.tags.map((tag, i) => (
                      <span
                        key={i}
                        className="px-4 py-1.5 bg-slate-100/50 text-slate-600 rounded-xl text-sm font-medium border border-slate-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-4 w-full md:w-auto">
                    {paper.links?.pdf && (
                      <a
                        href={paper.links.pdf}
                        className="premium-button flex-1 md:flex-none justify-center"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <FileText size={20} /> Publication
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}