import { Button } from '../ui/Button';
import { Link } from 'react-router-dom';

export function FinalCTA() {
  return (
    <section className="py-32 bg-bg-primary text-center">
      <div className="max-w-3xl mx-auto px-6">
        <h2 className="text-4xl md:text-6xl font-heading font-bold mb-8 text-text-primary">
          Ready to build something that actually ships?
        </h2>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link to="/contact">
            <Button size="lg" className="w-full sm:w-auto">Start a Project</Button>
          </Link>
          <a href="mailto:hello@braxsystems.com">
            <Button variant="secondary" size="lg" className="w-full sm:w-auto">Schedule a Call</Button>
          </a>
        </div>
      </div>
    </section>
  );
}
