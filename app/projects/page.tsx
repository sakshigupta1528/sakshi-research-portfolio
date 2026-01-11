import { ExternalLink, Github, Award, BarChart } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Research Projects | Healthcare AI & Astrophysics',
  description: 'Explore hands-on implementations of AI/ML concepts including skin cancer detection systems and cosmology-informed neural networks.',
  keywords: ['AI Projects', 'Medicine Machine Learning Projects', 'Physics Informed Neural Networks', 'Deep Learning Implementation'],
};
const projects = [
  {
    title: "Cosmology-Informed Neural Networks",
    description: "Detecting deviations from Lambda-CDM model in Dark Matter Power Spectrum using Physics-Informed Neural Networks",
    technologies: ["Python", "TensorFlow", "JAX", "AstroPy"],
    status: "Research Paper Published",
    metrics: "95% detection accuracy",
    links: {
      github: "https://github.com/yourusername/cosmology-nn",
      paper: "#",
      demo: "#"
    },
    highlights: [
      "Accepted at NeurIPS 2024 Workshop",
      "Bridged astrophysics and deep learning",
      "Open-source implementation available"
    ]
  },
  {
    title: "Skin Cancer Detection System",
    description: "CNN-based classifier for skin lesions with Hyperband optimization and explainable AI components",
    technologies: ["PyTorch", "OpenCV", "Streamlit", "Docker"],
    status: "Deployment Ready",
    metrics: "92.8% validation accuracy",
    links: {
      github: "https://github.com/yourusername/skin-cancer-detection",
      demo: "https://skin-cancer-demo.vercel.app",
      dataset: "#"
    },
    highlights: [
      "First-author publication",
      "Hyperband optimization implementation",
      "Clinical validation in progress"
    ]
  },
  {
    title: "Medical Image Generation with GANs",
    description: "Generative Adversarial Network for synthetic medical image creation to address data scarcity",
    technologies: ["TensorFlow", "GANs", "MedPy", "FastAPI"],
    status: "Active Development",
    metrics: "FID Score: 15.2",
    links: {
      github: "https://github.com/yourusername/medical-gan",
      paper: "#"
    },
    highlights: [
      "Addresses medical data privacy",
      "Realistic synthetic images",
      "Plug-and-play with existing models"
    ]
  }
];

export default function Projects() {
  return (
    <div className="min-h-screen py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Research <span className="text-blue-600">Projects</span>
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Hands-on implementations of AI/ML concepts with real-world applications in healthcare and beyond
          </p>
        </div>

        <div className="space-y-12">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-xl overflow-hidden border hover:shadow-2xl transition-shadow duration-300"
            >
              <div className="md:flex">
                <div className="md:w-1/3 bg-gradient-to-br from-blue-50 to-purple-50 p-8 flex flex-col justify-center">
                  <div className="mb-6">
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full text-sm font-medium text-blue-700 mb-4">
                      <Award size={14} /> {project.status}
                    </div>
                    <h2 className="text-2xl font-bold text-slate-900 mb-3">
                      {project.title}
                    </h2>
                    <div className="flex items-center gap-2 text-lg font-semibold text-blue-600">
                      <BarChart size={18} /> {project.metrics}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-white border border-slate-200 text-slate-700 rounded-full text-sm"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="md:w-2/3 p-8">
                  <p className="text-slate-700 mb-6 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="mb-8">
                    <h4 className="font-semibold text-slate-900 mb-3">Key Highlights</h4>
                    <ul className="space-y-2">
                      {project.highlights.map((highlight, i) => (
                        <li key={i} className="flex items-start gap-2 text-slate-600">
                          <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex gap-4">
                    {project.links.github && (
                      <a
                        href={project.links.github}
                        target="_blank"
                        className="flex items-center gap-2 px-5 py-2.5 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors font-medium"
                      >
                        <Github size={18} /> View Code
                      </a>
                    )}
                    {project.links.demo && (
                      <a
                        href={project.links.demo}
                        target="_blank"
                        className="flex items-center gap-2 px-5 py-2.5 border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors font-medium"
                      >
                        <ExternalLink size={18} /> Live Demo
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