'use client';

import { useState } from 'react';
import {
  ChevronRight, BookOpen, Cpu, Brain,
  Network, Layers, Zap, Target,
  Sparkles, Rocket, TrendingUp, Code
} from 'lucide-react';

const roadmapData = {
  "Foundations": [
    {
      id: 1,
      title: "Mathematics for ML",
      description: "Linear Algebra, Calculus, Probability & Statistics",
      icon: BookOpen,
      color: "from-blue-400 to-cyan-400",
      details: "Essential mathematical foundations covering vectors, matrices, derivatives, integrals, probability distributions, and statistical inference.",
      resources: ["3Blue1Brown", "MIT 18.06", "Probability & Statistics for CS"]
    },
    {
      id: 2,
      title: "Python Programming",
      description: "NumPy, Pandas, Matplotlib, Jupyter",
      icon: Code,
      color: "from-green-400 to-emerald-400",
      details: "Core Python libraries for data manipulation, visualization, and scientific computing in ML workflows.",
      resources: ["Python for Data Analysis", "NumPy Documentation", "Kaggle Learn"]
    }
  ],
  "Core ML": [
    {
      id: 3,
      title: "Supervised Learning",
      description: "Regression, Classification, Decision Trees, SVM",
      icon: Target,
      color: "from-purple-400 to-pink-400",
      details: "Algorithms that learn from labeled training data to make predictions on unseen data.",
      resources: ["ISLR", "Andrew Ng's ML Course", "Scikit-learn Tutorials"]
    },
    {
      id: 4,
      title: "Unsupervised Learning",
      description: "Clustering, Dimensionality Reduction, PCA",
      icon: Network,
      color: "from-orange-400 to-red-400",
      details: "Finding patterns in unlabeled data through clustering, association, and dimensionality reduction.",
      resources: ["K-Means Clustering", "DBSCAN", "t-SNE/UMAP"]
    }
  ],
  "Deep Learning": [
    {
      id: 5,
      title: "Neural Networks",
      description: "MLPs, Backpropagation, Activation Functions",
      icon: Brain,
      color: "from-indigo-400 to-purple-400",
      details: "Fundamentals of artificial neural networks, including architectures, training algorithms, and optimization.",
      resources: ["Neural Networks and Deep Learning", "Backpropagation Paper", "Deep Learning Book"]
    },
    {
      id: 6,
      title: "Convolutional Neural Networks",
      description: "CNNs, Computer Vision, Image Classification",
      icon: Layers,
      color: "from-cyan-400 to-blue-400",
      details: "Specialized neural networks for processing grid-like data such as images, featuring convolutional layers and pooling.",
      resources: ["AlexNet Paper", "ResNet", "U-Net for Medical Imaging"]
    },
    {
      id: 7,
      title: "Recurrent Neural Networks",
      description: "RNNs, LSTMs, GRUs, Sequence Modeling",
      icon: TrendingUp,
      color: "from-yellow-400 to-orange-400",
      details: "Networks designed for sequential data, maintaining memory of previous inputs through hidden states.",
      resources: ["Understanding LSTM", "Sequence Models Course", "Transformer Architecture"]
    }
  ],
  "Generative AI": [
    {
      id: 8,
      title: "Variational Autoencoders",
      description: "VAEs, Latent Space, Generation",
      icon: Sparkles,
      color: "from-pink-400 to-rose-400",
      details: "Probabilistic generative models that learn latent representations and generate new data samples.",
      resources: ["Auto-Encoding Variational Bayes", "VAE Tutorial", "Applications in Healthcare"]
    },
    {
      id: 9,
      title: "Generative Adversarial Networks",
      description: "GANs, DCGANs, StyleGAN, Medical Imaging",
      icon: Zap,
      color: "from-red-400 to-orange-400",
      details: "Adversarial training framework where generator and discriminator networks compete to produce realistic samples.",
      resources: ["GAN Paper", "DCGAN", "Progressive GANs", "MedGAN"]
    },
    {
      id: 10,
      title: "Diffusion Models",
      description: "DDPMs, Stable Diffusion, Image Generation",
      icon: Rocket,
      color: "from-violet-400 to-purple-400",
      details: "State-of-the-art generative models that gradually add and remove noise to learn data distributions.",
      resources: ["Denoising Diffusion Probabilistic Models", "Stable Diffusion", "DALL-E 2"]
    },
    {
      id: 11,
      title: "Large Language Models",
      description: "Transformers, BERT, GPT, LLM Applications",
      icon: Cpu,
      color: "from-emerald-400 to-green-400",
      details: "Attention-based models that have revolutionized natural language processing and generation.",
      resources: ["Attention Is All You Need", "BERT Paper", "GPT Architecture", "LLaMA"]
    }
  ]
};

export default function Roadmap() {
  const [selectedTopic, setSelectedTopic] = useState(roadmapData.Foundations[0]);

  return (
    <div className="min-h-screen pt-32 pb-16 px-4 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Generative AI <span className="text-blue-300">Learning Roadmap</span>
          </h1>
          <p className="text-lg text-slate-300 max-w-2xl mx-auto">
            Interactive guide through the essential algorithms and concepts in modern AI and machine learning
          </p>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Left: Roadmap Navigation */}
          <div className="lg:col-span-3">
            <div className="space-y-12">
              {Object.entries(roadmapData).map(([category, topics]) => (
                <div key={category}>
                  <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                    <div className="w-2 h-8 bg-blue-500 rounded"></div>
                    {category}
                  </h2>

                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {topics.map((topic) => (
                      <button
                        key={topic.id}
                        onClick={() => setSelectedTopic(topic)}
                        className={`p-6 rounded-xl text-left transition-all duration-300 ${selectedTopic.id === topic.id
                          ? 'bg-gradient-to-br ' + topic.color + ' text-white transform scale-105 shadow-2xl'
                          : 'bg-white/10 text-slate-300 hover:bg-white/20 hover:scale-102'
                          }`}
                      >
                        <div className="flex items-start justify-between mb-3">
                          <topic.icon className="w-8 h-8" />
                          <ChevronRight className={`w-5 h-5 ${selectedTopic.id === topic.id ? 'opacity-100' : 'opacity-0'
                            } transition-opacity`} />
                        </div>
                        <h3 className="font-bold text-lg mb-1">{topic.title}</h3>
                        <p className="text-sm opacity-90">{topic.description}</p>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Topic Details */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <div className="text-center mb-6">
                <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${selectedTopic.color} mb-4`}>
                  <selectedTopic.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white">{selectedTopic.title}</h3>
                <p className="text-slate-300 text-sm mt-1">{selectedTopic.description}</p>
              </div>

              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-white mb-2">Details</h4>
                  <p className="text-slate-300 text-sm">{selectedTopic.details}</p>
                </div>

                <div>
                  <h4 className="font-semibold text-white mb-2">Learning Resources</h4>
                  <ul className="space-y-2">
                    {selectedTopic.resources.map((resource, index) => (
                      <li key={index} className="text-slate-300 text-sm flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-blue-400 rounded-full"></div>
                        {resource}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-white/20">
                  <p className="text-sm text-slate-400">
                    <strong>Pro Tip:</strong> Build projects at each stage to solidify understanding.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Progress Visualization */}
        <div className="mt-16 bg-white/5 rounded-2xl p-8 backdrop-blur-sm border border-white/10">
          <h3 className="text-2xl font-bold text-white mb-6 text-center">Learning Progress</h3>
          <div className="relative">
            <div className="absolute top-1/2 left-0 right-0 h-1 bg-white/10 -translate-y-1/2"></div>
            <div className="relative flex justify-between">
              {Object.values(roadmapData).flatMap((topics) =>
                topics.map((topic) => (
                  <div key={topic.id} className="relative z-10">
                    <div
                      className={`w-4 h-4 rounded-full ${selectedTopic.id >= topic.id
                        ? 'bg-gradient-to-br ' + topic.color
                        : 'bg-white/30'
                        }`}
                    ></div>
                    <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-xs text-slate-300 whitespace-nowrap">
                      #{topic.id}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}