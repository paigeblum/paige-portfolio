import Link from 'next/link';

export function Footer() {
  return (
    <footer className="mt-12 py-8 border-t border-white/10 bg-brand-dark/60 backdrop-blur">
      <div className="section flex flex-col md:flex-row md:items-center justify-between text-gray-400 text-sm">
        <p className="mb-4 md:mb-0">
          © {new Date().getFullYear()} Paige Blum. All rights reserved.
        </p>
        <div className="flex gap-4">
          <a href="mailto:paigemblum@gmail.com" className="hover:text-brand-pink">
            Email
          </a>
          <a
            href="https://www.linkedin.com/in/paige-blum/"
            className="hover:text-brand-pink"
            target="_blank"
          >
            LinkedIn
          </a>
          <a href="https://github.com/paigeblum" className="hover:text-brand-pink" target="_blank">
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}