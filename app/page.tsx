import Link from 'next/link';
import { Github, Linkedin, Mail, FileText, Sparkles, BookOpen, ArrowRight, Calendar } from 'lucide-react';
import ResearchHighlight from './components/ResearchHighlight';

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-24 px-4 max-w-6xl mx-auto overflow-hidden">
        {/* Decorative background elements */}
        <div className="absolute top-0 right-0 -z-10 w-96 h-96 bg-blue-100/30 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 -z-10 w-96 h-96 bg-indigo-100/30 rounded-full blur-3xl" />

        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="space-y-8 animate-in fade-in slide-in-from-left duration-1000">
            <div className="inline-flex items-center gap-2 bg-blue-100/50 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold border border-blue-200">
              <Sparkles size={16} /> Undergraduate AI Researcher
            </div>

            <div className="space-y-4">
              <h1 className="text-6xl md:text-7xl font-bold tracking-tight text-slate-900">
                Sakshi <span className="text-gradient">Gupta</span>
              </h1>
              <h2 className="text-2xl md:text-3xl text-slate-600 font-medium leading-tight">
                Advancing Medical Diagnostics with <span className="text-slate-900">Deep Learning</span>
              </h2>
            </div>

            <p className="text-xl text-slate-600 leading-relaxed max-w-xl">
              I am an <strong className="text-blue-600 font-semibold">Undergraduate student</strong> at Chandigarh University with a passion for
              <strong className="text-blue-600 font-semibold"> AI in Healthcare</strong> and
              <strong className="text-blue-600 font-semibold"> Generative AI</strong>. My research focuses on
              developing ethical, scalable deep learning solutions for early disease detection
              and medical image analysis.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                href="/publications"
                className="premium-button"
              >
                <BookOpen size={18} /> View Research
              </Link>
              <a
                href="/Sakshi_Gupta_CV.pdf"
                target="_blank"
                className="secondary-button"
              >
                <FileText size={18} /> Download CV
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-10 border-t border-slate-200/60">
              <div>
                <div className="text-3xl font-bold text-slate-900">4+</div>
                <div className="text-sm font-medium text-slate-500 uppercase tracking-wider">Publications</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-slate-900">2</div>
                <div className="text-sm font-medium text-slate-500 uppercase tracking-wider">First-Author</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-slate-900">92.8%</div>
                <div className="text-sm font-medium text-slate-500 uppercase tracking-wider">Accuracy Boost</div>
              </div>
            </div>
          </div>

          {/* Right Column - Profile Image */}
          <div className="relative animate-in fade-in slide-in-from-right duration-1000">
            <div className="relative z-10 bg-white p-4 rounded-3xl shadow-2xl shadow-blue-500/10 rotate-2 hover:rotate-0 transition-all duration-500">
              <div className="bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl aspect-square flex items-center justify-center overflow-hidden">
                <div className="text-center group">
                  <div className="w-56 h-56 mx-auto bg-white/20 backdrop-blur-xl rounded-full mb-6 flex items-center justify-center text-white text-6xl font-black group-hover:scale-110 transition-transform duration-500 shadow-xl">
                    SG
                  </div>
                  <p className="text-white/90 font-medium italic px-8">&quot;Making AI work for better healthcare outcomes&quot;</p>
                </div>
              </div>
            </div>
            {/* Decorative elements behind image */}
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-yellow-200/50 rounded-full blur-2xl animate-pulse" />
            <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-indigo-200/50 rounded-full blur-3xl opacity-50" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] border-2 border-slate-100 rounded-[3rem] -z-10 rotate-6" />
          </div>
        </div>
      </section>

      {/* Research Highlights */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Research Highlights</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">Selected projects demonstrating innovation in AI</p>
          </div>
          <ResearchHighlight />
        </div>
      </section>

      {/* Latest Blogs Section */}
      <section className="py-24 bg-slate-50/50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-4xl font-bold text-slate-900 mb-4">Latest <span className="text-gradient">Blogs</span></h2>
              <p className="text-slate-600">Deep dives into AI research and technical implementations</p>
            </div>
            <Link href="/blogs" className="text-blue-600 font-bold hover:text-blue-700 transition-colors flex items-center gap-2">
              View All Posts <ArrowRight size={18} />
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Deconstructing Transformers",
                excerpt: "How Transformers revolutionized medical imaging and diagnostics.",
                date: "Sept 28, 2025",
                tag: "Healthcare AI",
                slug: "deconstructing-transformers-healthcare"
              },
              {
                title: "Hyperband Optimization",
                excerpt: "Why I used Hyperband for skin lesion analysis over Grid Search.",
                date: "Oct 22, 2025",
                tag: "Computer Vision",
                slug: "hyperband-optimization-skin-analysis"
              },
              {
                title: "Beyond GANs",
                excerpt: "Exploring the next frontier of Generative AI in medical data.",
                date: "Nov 15, 2025",
                tag: "Generative AI",
                slug: "generative-ai-medical-data"
              }
            ].map((blog, i) => (
              <Link key={i} href={`/blogs/${blog.slug}`} className="premium-card group p-6 block">
                <div className="text-xs font-bold text-blue-600 uppercase tracking-widest mb-3">{blog.tag}</div>
                <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors mb-3">{blog.title}</h3>
                <p className="text-slate-600 text-sm mb-6 line-clamp-2">{blog.excerpt}</p>
                <div className="flex items-center gap-2 text-slate-400 text-xs font-medium">
                  <Calendar size={14} /> {blog.date}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Links */}
      <section className="py-20 max-w-6xl mx-auto px-4">
        <div className="text-center">
          <h3 className="text-2xl font-bold mb-10">Connect With Me</h3>
          <div className="flex justify-center gap-8">
            {[
              { icon: Mail, link: 'mailto:sakshigupta0982@gmail.com', label: 'Email' },
              { icon: Github, link: 'https://github.com/yourusername', label: 'GitHub' },
              { icon: Linkedin, link: 'https://linkedin.com/in/yourusername', label: 'LinkedIn' },
            ].map((item) => (
              <a
                key={item.label}
                href={item.link}
                className="p-5 bg-white border border-slate-100 rounded-2xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 group shadow-lg shadow-slate-200/50"
                aria-label={item.label}
              >
                <item.icon className="w-8 h-8 text-slate-700 group-hover:text-blue-600 transition-colors" />
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}