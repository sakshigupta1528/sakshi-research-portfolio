import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'AI Learning Roadmap | Generative AI & Deep Learning',
    description: 'An interactive guide through the essential algorithms and concepts in modern AI, from foundations to generative models.',
    keywords: ['AI Learning Path', 'Generative AI Roadmap', 'Machine Learning Curriculum', 'Deep Learning Guide'],
};

export default function RoadmapLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
