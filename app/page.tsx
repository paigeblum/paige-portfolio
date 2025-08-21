import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="section py-20 md:py-28">
      <div className="grid md:grid-cols-2 gap-10 items-center">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass mb-4">
            <span className="text-sm text-gray-200">AI Engineer • Creative Technologist</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            Hi, I&apos;m <span className="accent">Paige Blum</span>.
          </h1>
          <p className="text-lg text-gray-300 mt-4 max-w-prose">
            I build delightful, intelligent experiences. Explore my projects, read my resume,
            and reach out if you want to collaborate.
          </p>
          <div className="mt-8 flex gap-4">
            <Link href="/projects" className="btn-primary">
              View Projects
            </Link>
            <Link href="/resume" className="btn-outline">
              Resume
            </Link>
          </div>
        </div>
        <div className="card">
          <h3 className="text-xl font-semibold mb-3">Currently</h3>
          <p className="text-gray-300">• AI Engineer @ Microsoft&apos;s Infinity Ward</p>
          <p className="text-gray-300">• Building AI vehicle and dialogue systems for large‑scale games</p>
          <div className="mt-6">
            <h4 className="font-semibold mb-2">Focus Areas</h4>
            <ul className="grid grid-cols-2 gap-2 text-gray-200">
              <li>Scalable systems</li>
              <li>Real‑time simulation</li>
              <li>Applied ML</li>
              <li>Generative art</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}