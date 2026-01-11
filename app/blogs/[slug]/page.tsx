import { notFound } from 'next/navigation';
import { Calendar, Clock, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import type { Metadata } from 'next';

type Props = {
  params: { slug: string };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = blogPosts[params.slug as keyof typeof blogPosts];

  if (!post) {
    return {
      title: 'Post Not Found',
    };
  }

  return {
    title: `${post.title} | Sakshi Gupta Research`,
    description: post.title, // Post titles are descriptive enough, or we could add excerpts to blogPosts object
    openGraph: {
      title: post.title,
      description: `Read about ${post.title} by Sakshi Gupta`,
      type: 'article',
      publishedTime: post.date,
      authors: ['Sakshi Gupta'],
      tags: post.tags,
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: `Technical insights on ${post.title}`,
    },
  };
}
// Mock blog data - you can move this to a separate file or database
const blogPosts = {
  'deconstructing-transformers-healthcare': {
    title: 'Deconstructing "Attention Is All You Need": How Transformers Revolutionized Medical Imaging',
    date: 'September 28, 2025',
    readTime: '12 min read',
    tags: ['Transformers', 'Healthcare AI', 'Medical Imaging', 'NLP', 'Computer Vision'],
    content: `
      <p class="lead text-xl text-slate-600 mb-10 italic border-l-4 border-blue-500 pl-6">
        "The shift from local receptive fields to global context has fundamentally changed how we interpret medical imagery. It's not just about seeing pixels; it's about understanding relationships across the entire clinical context."
      </p>

      <h2 class="text-3xl font-bold text-slate-900 mt-12 mb-6">The Original Transformer Architecture</h2>
      <p>When Vaswani et al. published "Attention Is All You Need" in 2017, they likely didn't anticipate its impact beyond natural language processing. The key innovation was the <strong>self-attention mechanism</strong>, which allows the model to weigh the importance of different parts of the input sequence differently. Unlike Recurrent Neural Networks (RNNs) that process data sequentially, Transformers process entire sequences in parallel, capturing long-range dependencies that were previously elusive.</p>
      
      <h2 class="text-3xl font-bold text-slate-900 mt-12 mb-6">Medical Imaging Adaptation: From Words to Patches</h2>
      <p>In medical imaging, we treat 2D images (or 3D volumes) as sequences of patches. This approach, pioneered by the <strong>Vision Transformer (ViT)</strong>, breaks down a medical scan into a grid of flattened patches. Each patch becomes a token in the transformer's vocabulary, similar to a word in a sentence.</p>
      
      <div class="bg-blue-50/50 p-8 rounded-2xl border border-blue-100 my-10">
        <h4 class="font-bold text-blue-900 mb-2">Why This Matters for Clinicians:</h4>
        <p class="text-blue-800/80 m-0">In pathology or radiology, a small cluster of pixels in one corner of an image might be critically related to a feature in another. Transformers can 'see' these relationships instantly, whereas traditional CNNs are limited by their local convolutional kernels.</p>
      </div>

      <h2 class="text-3xl font-bold text-slate-900 mt-12 mb-6">Case Study: Breakthroughs in Early Detection</h2>
      <p>Recent adaptations of ViTs for diabetic retinopathy and early-stage breast cancer screening have shown remarkable performance. By pretraining on vast amounts of general imagery and fine-tuning on specialized clinical datasets, these models achieve near-human (and sometimes superhuman) accuracy.</p>
      
      <h2 class="text-3xl font-bold text-slate-900 mt-12 mb-6">The Power of Interpretability</h2>
      <p>One of the biggest hurdles in healthcare AI is the "Black Box" problem. Transformers offer a unique solution through <strong>Attention Maps</strong>. By visualizing where the model is looking, we can provide clinicians with a heatmap of suspicious regions, fostering trust and enabling better collaborative decision-making between AI and human experts.</p>
      
      <h2 class="text-3xl font-bold text-slate-900 mt-12 mb-6">Future Directions: Multimodal Excellence</h2>
      <p>The next frontier is multimodal transformers that can process medical images alongside clinical notes, lab results, and genetic data. Imagine a system that doesn't just look at an MRI, but also 'reads' the patient's history to provide a truly personalized diagnostic recommendation.</p>
    `,
  },
  'hyperband-optimization-skin-analysis': {
    title: 'Why I Used Hyperband Optimization for Skin Lesion Analysis (and Why Grid Search Failed)',
    date: 'October 22, 2025',
    readTime: '8 min read',
    tags: ['Hyperparameter Tuning', 'Computer Vision', 'Optimization', 'Medical AI'],
    content: `
      <p class="lead text-xl text-slate-600 mb-10 italic border-l-4 border-blue-500 pl-6">
        "The most painful part of deep learning isn't the code; it's the waiting. Hyperband didn't just save time; it gave us the freedom to dream bigger with our architectures."
      </p>

      <h2 class="text-3xl font-bold text-slate-900 mt-12 mb-6">The Grid Search Grinding Halt</h2>
      <p>In the early stages of my skin lesion classification research, I found myself trapped in 'optimization hell'. Using standard Grid Search, I was trying to tune 5 key hyperparameters. With just 10 variations each, I was looking at 100,000 potential models. My workstation was humming for days, and the results were... mediocre. I felt like I was searching for a needle in a haystack, but the haystack kept getting bigger.</p>
      
      <h2 class="text-3xl font-bold text-slate-900 mt-12 mb-6">Discovery: The "Aha!" Moment</h2>
      <p>I realized that traditional methods were wasting 90% of their effort on bad configurations. That's when I discovered <strong>Hyperband</strong>. Unlike Grid Search, which gives every configuration equal time, Hyperband is like a fast-paced tournament. It starts many configurations with small resources (like few epochs) and only moves the winners to the next round.</p>
      
      <div class="bg-indigo-50/50 p-8 rounded-2xl border border-indigo-100 my-10">
        <h4 class="font-bold text-indigo-900 mb-2">The Result?</h4>
        <p class="text-indigo-800/80 m-0">We reduced our total training time from an estimated 3 weeks to just under 48 hours. But more importantly, we found a 'hidden' combination of learning rate and dropout that boosted our accuracy from 84% to a breakthrough 92.8%.</p>
      </div>

      <h2 class="text-3xl font-bold text-slate-900 mt-12 mb-6">Beyond the Numbers</h2>
      <p>This journey taught me that in AI research, the tools we use to <em>find</em> our models are just as important as the models themselves. By automating the 'boring' part of tuning, I could focus on what actually matters: the clinical impact of our predictions.</p>
    `,
  },
  'generative-ai-medical-data': {
    title: 'Beyond GANs: The Next Frontier of Generative AI in Medical Data Synthesis',
    date: 'November 15, 2025',
    readTime: '15 min read',
    tags: ['Generative AI', 'Medical Data', 'Privacy', 'VAEs', 'Diffusion Models'],
    content: `
      <p class="lead text-xl text-slate-600 mb-10 italic border-l-4 border-indigo-500 pl-6">
        "We are moving from a world of data scarcity to a world of data abundance. Synthetic data is the bridge that allows us to innovate without compromising patient trust."
      </p>

      <h2 class="text-3xl font-bold text-slate-900 mt-12 mb-6">The Privacy Paradox</h2>
      <p>In medical research, we are often caught in a paradox: we need massive datasets to build reliable AI, but that data is highly sensitive and protected. For years, Generative Adversarial Networks (GANs) were our best hope, but they often struggle with 'mode collapse'—producing the same image over and over again, or worse, leaking real patient features.</p>
      
      <h2 class="text-3xl font-bold text-slate-900 mt-12 mb-6">The Diffusion Revolution</h2>
      <p>The real breakthrough came with <strong>Diffusion Models</strong>. By learning to reconstruct an image from pure noise, these models can generate an almost infinite variety of diverse, realistic, and completely synthetic medical scans. I've spent the last few months exploring how these models can create 'edge case' data—rare pathologies that are nearly impossible to find in standard clinical trials.</p>
      
      <div class="bg-blue-50/50 p-8 rounded-2xl border border-blue-100 my-10">
        <h4 class="font-bold text-blue-900 mb-2">My Vision for the Future:</h4>
        <p class="text-blue-800/80 m-0">I imagine a future where a researcher in a small clinic can access a 'synthetic twin' of a global medical database, allowing them to test life-saving algorithms without ever touching a single sensitive record. That's the power of generative AI in healthcare.</p>
      </div>

      <h2 class="text-3xl font-bold text-slate-900 mt-12 mb-6">The Ethical North Star</h2>
      <p>As we push these boundaries, our responsibility grows. We must ensure that synthetic data is rigorously validated—not just to look 'real', but to be clinically accurate. Our goal isn't just to make pretty pictures; it's to save lives by democratizing access to high-quality medical information.</p>
    `,
  },
};

// Generate static paths for all blog posts
export async function generateStaticParams() {
  return Object.keys(blogPosts).map((slug) => ({
    slug,
  }));
}

export default function BlogPost({ params }: { params: { slug: string } }) {
  const post = blogPosts[params.slug as keyof typeof blogPosts];

  if (!post) notFound();

  return (
    <div className="min-h-screen bg-slate-50/50 pt-32 pb-24 px-4 overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-b from-blue-50/50 to-transparent -z-10" />

      <div className="max-w-3xl mx-auto">
        <Link
          href="/blogs"
          className="inline-flex items-center gap-2 text-blue-600 mb-12 hover:pl-2 transition-all font-bold uppercase tracking-widest text-xs"
        >
          <ArrowLeft size={16} /> Back to all articles
        </Link>

        <article className="premium-card overflow-hidden">
          <div className="h-2 bg-gradient-to-r from-blue-500 to-indigo-600" />
          <div className="p-8 md:p-16">
            <header className="mb-12 pb-12 border-b border-slate-100">
              <div className="flex items-center gap-6 text-sm text-slate-400 font-bold uppercase tracking-widest mb-8">
                <span className="flex items-center gap-2">
                  <Calendar size={18} className="text-blue-500" /> {post.date}
                </span>
                <span className="flex items-center gap-2">
                  <Clock size={18} className="text-indigo-500" /> {post.readTime}
                </span>
              </div>

              <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-8 leading-tight">
                {post.title}
              </h1>

              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-4 py-1.5 bg-slate-100 text-slate-500 rounded-xl text-xs font-bold uppercase tracking-wider border border-slate-100"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </header>

            <div
              className="prose prose-lg max-w-none text-slate-700 
                prose-headings:text-slate-900 prose-headings:font-bold
                prose-a:text-blue-600 prose-strong:text-slate-900
                prose-blockquote:border-blue-500 prose-blockquote:bg-blue-50/50 prose-blockquote:py-2 prose-blockquote:px-6 prose-blockquote:rounded-r-xl"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />

            <div className="mt-16 pt-12 border-t border-slate-100">
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center text-white text-2xl font-bold shadow-lg shadow-blue-500/20">
                  SG
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900">Sakshi Gupta</h3>
                  <p className="text-slate-600">
                    Undergraduate AI Researcher @ Chandigarh University
                  </p>
                </div>
              </div>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}