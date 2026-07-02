import { Link } from 'react-router-dom';
import { Button } from '../ui/Button';

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-bg-primary/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto flex h-16 items-center justify-between px-6 md:px-8">
        <Link to="/" className="flex items-center gap-2">
          {/* Add a highly stylistic text logo */}
          <span className="font-heading font-bold text-xl tracking-tight text-text-primary">
            brax<span className="text-accent">Systems</span>
          </span>
        </Link>
        <nav className="hidden md:flex gap-6 items-center">
          <Link to="/services" className="text-sm font-medium text-text-secondary hover:text-text-primary transition-colors">Services</Link>
          <Link to="/about" className="text-sm font-medium text-text-secondary hover:text-text-primary transition-colors">About</Link>
          <Link to="/contact">
            <Button size="sm">Start a Project</Button>
          </Link>
        </nav>
        {/* Mobile menu button could go here */}
      </div>
    </header>
  );
}
