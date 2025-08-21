import { ProjectCard } from '../../components/ProjectCard';

const projects = [
  {
    title: 'Generative Album Art',
    description:
      'Pipeline that maps lyric sentiment and audio features to visual art direction, encapsulating the essence of a record in a single image.',
    tags: ['Python', 'PyTorch', 'NLP', 'Audio Analysis'],
    href: '#',
  },
  {
    title: 'Image Steerability Study',
    description:
      'Research exploring the steerability of convolutional neural networks with linear regression and CNN models to discover discrete and continuous features.',
    tags: ['Machine Learning', 'Computer Vision'],
    href: '#',
  },
  {
    title: 'Lyric Generation Experiment',
    description:
      'Song lyric generation model using a bidirectional LSTM and recurrent neural network; analysis and results in a Medium article.',
    tags: ['NLP', 'RNN', 'LSTM'],
    href: 'https://medium.com/@paigemblum',
  },
  {
    title: 'LiveTime Recommendation Engine',
    description:
      'Prototype event recommendation engine and sponsor analytics platform built for a startup.',
    tags: ['Next.js', 'TypeScript', 'Tailwind', 'Data Pipelines'],
    href: 'https://github.com/paigeblum/sponsor-analytics',
  },
];

export default function ProjectsPage() {
  return (
    <div className="section py-14">
      <h1 className="text-3xl md:text-5xl font-bold mb-6">Projects</h1>
      <p className="text-gray-300 mb-8">
        Selected work, experiments and prototypes.
      </p>
      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((project, index) => (
          <ProjectCard key={index} {...project} />
        ))}
      </div>
    </div>
  );
}