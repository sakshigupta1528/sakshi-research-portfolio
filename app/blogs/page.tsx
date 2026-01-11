import Link from 'next/link';
import { Calendar, Clock, ArrowRight } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Research Blog | AI, Healthcare & Computer Vision Insights',
  description: 'Technical deep dives into transformer architectures, hyperparameter optimization, and generative AI for medical data synthesis.',
  keywords: ['AI Research Blog', 'Medical AI Blog', 'Machine Learning Insights', 'Computer Vision Research'],
};
const blogs = [
  {
    slug: 'deconstructing-transformers-healthcare',
    title: 'Deconstructing "Attention Is All You Need": How Transformers Revolutionized Medical Imaging',
    excerpt: 'An in-depth analysis of how the Transformer architecture, originally designed for NLP, is now powering breakthroughs in medical diagnostics and healthcare AI.',
    date: '2025-09-28',
    readTime: '12 min read',
    tags: ['Transformers', 'Healthcare AI', 'Medical Imaging'],
    image: '/api/placeholder/600/400',
  },
  {
    slug: 'hyperband-optimization-skin-analysis',
    title: 'Why I Used Hyperband Optimization for Skin Lesion Analysis (and Why Grid Search Failed)',
    excerpt: 'A personal journey through the frustration of traditional grid search and the exhilaration of discovering Hyperband, which transformed our approach to skin lesion classification.',
    date: '2025-10-22',
    readTime: '8 min read',
    tags: ['Hyperparameter Tuning', 'Computer Vision', 'Optimization'],
    image: '/api/placeholder/600/400',
  },
  {
    slug: 'generative-ai-medical-data',
    title: 'Beyond GANs: The Next Frontier of Generative AI in Medical Data Synthesis',
    excerpt: 'An inspiring look at the future of healthcare where synthetic data, powered by diffusion models, solves the privacy paradox and accelerates life-saving research.',
    date: '2025-11-15',
    readTime: '15 min read',
    tags: ['Generative AI', 'Medical Data', 'Privacy'],
    image: '/api/placeholder/600/400',
  },
];

export default function Blogs() {
  return (
    <div className="min-h-screen bg-slate-50/50 pt-32 pb-24 px-4 overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-b from-blue-50/50 to-transparent -z-10" />

      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-20 animate-in fade-in slide-in-from-top duration-1000">
          <h1 className="text-5xl md:text-6xl font-bold text-slate-900 mb-6">
            Research <span className="text-gradient">Blog</span>
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Deep dives into AI research, technical implementations, and thoughts on the future of healthcare technology
          </p>
        </div>

        <div className="space-y-12">
          {blogs.map((blog, index) => (
            <article
              key={blog.slug}
              className="premium-card group overflow-hidden animate-in fade-in slide-in-from-bottom duration-700"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className="md:flex">
                <div className="md:w-1/3 bg-gradient-to-br from-blue-500/10 to-indigo-600/10 p-12 flex items-center justify-center border-r border-slate-100">
                  <div className="text-center group-hover:scale-110 transition-transform duration-500">
                    <div className="w-20 h-20 bg-white rounded-2xl shadow-xl flex items-center justify-center text-4xl mb-4 group-hover:rotate-6 transition-transform">
                      📄
                    </div>
                    <div className="text-xs text-blue-600 font-black uppercase tracking-widest bg-blue-50 px-3 py-1 rounded-full">
                      {blog.tags[0]}
                    </div>
                  </div>
                </div>

                <div className="md:w-2/3 p-10">
                  <div className="flex items-center gap-6 text-sm text-slate-400 font-bold uppercase tracking-widest mb-6 pb-6 border-b border-slate-50">
                    <span className="flex items-center gap-2">
                      <Calendar size={16} className="text-blue-500" /> {blog.date}
                    </span>
                    <span className="flex items-center gap-2">
                      <Clock size={16} className="text-indigo-500" /> {blog.readTime}
                    </span>
                  </div>

                  <h2 className="text-3xl font-bold text-slate-900 mb-6 group-hover:text-blue-600 transition-colors leading-tight">
                    {blog.title}
                  </h2>

                  <p className="text-slate-600 mb-8 leading-relaxed text-lg">
                    {blog.excerpt}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-10">
                    {blog.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-4 py-1.5 bg-slate-100/50 text-slate-500 rounded-xl text-xs font-bold uppercase tracking-wider border border-slate-100"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <Link
                    href={`/blogs/${blog.slug}`}
                    className="premium-button inline-flex group/btn"
                  >
                    Read Full Article <ArrowRight size={18} className="group-hover/btn:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}