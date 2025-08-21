import Link from 'next/link';

export type Project = {
  title: string;
  description: string;
  tags: string[];
  href: string;
};

export function ProjectCard({ title, description, tags, href }: Project) {
  return (
    <div className="card flex flex-col h-full">
      <div className="flex-1">
        <h3 className="text-xl font-semibold mb-2">{title}</h3>
        <p className="text-gray-300 mb-4">{description}</p>
        <div className="flex flex-wrap gap-2">
          {tags.map((tag, index) => (
            <span
              key={index}
              className="text-xs bg-brand-light text-brand-dark px-2 py-1 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
      {href && (
        <div className="pt-4">
          <Link href={href} className="text-brand-pink underline text-sm" target="_blank">
            View Project
          </Link>
        </div>
      )}
    </div>
  );
}