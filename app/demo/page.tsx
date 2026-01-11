import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function DemoPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 bg-slate-50">
      <div className="max-w-2xl text-center space-y-6">
        <div className="inline-block p-3 rounded-full bg-blue-100 text-blue-700 mb-4">
          <span className="font-semibold text-sm">Interactive RAG Demo</span>
        </div>
        
        <h1 className="text-4xl font-bold text-slate-900">
          Chat with My Research (Beta)
        </h1>
        
        <p className="text-lg text-slate-600 leading-relaxed">
          I am currently building a RAG (Retrieval-Augmented Generation) pipeline that allows you to ask questions directly to my research papers.
        </p>
        
        <div className="p-6 bg-white rounded-lg border border-slate-200 shadow-sm text-left mt-6">
          <h3 className="font-medium text-slate-900 mb-2">Technical Implementation Plan:</h3>
          <ul className="list-disc list-inside space-y-2 text-slate-600 text-sm">
            <li><strong>Embeddings:</strong> OpenAI text-embedding-3-small</li>
            <li><strong>Vector DB:</strong> Pinecone / Supabase pgvector</li>
            <li><strong>LLM:</strong> GPT-4o-mini via Vercel AI SDK</li>
            <li><strong>Framework:</strong> Next.js App Router</li>
          </ul>
        </div>

        <div className="pt-8">
          <Link 
            href="/" 
            className="inline-flex items-center text-slate-600 hover:text-slate-900 transition font-medium"
          >
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}