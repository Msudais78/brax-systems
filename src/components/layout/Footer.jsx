export function Footer() {
  return (
    <footer className="border-t border-border bg-bg-secondary mt-24">
      <div className="max-w-7xl mx-auto px-6 md:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <span className="font-heading font-bold text-xl tracking-tight text-text-primary">
              brax<span className="text-accent">Systems</span>
            </span>
            <p className="mt-4 text-text-secondary max-w-sm">
              We build software that doesn't get rebuilt. Stop hiring agencies. Start shipping products.
            </p>
          </div>
          <div>
            <h3 className="font-heading font-semibold mb-4 text-text-primary">Company</h3>
            <ul className="space-y-2 text-text-secondary">
              <li><a href="/about" className="hover:text-accent transition-colors">About</a></li>
              <li><a href="/services" className="hover:text-accent transition-colors">Services</a></li>
              <li><a href="/contact" className="hover:text-accent transition-colors">Contact</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-heading font-semibold mb-4 text-text-primary">Social</h3>
            <ul className="space-y-2 text-text-secondary">
              <li><a href="#" className="hover:text-accent transition-colors">LinkedIn</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Twitter</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center text-sm text-text-muted">
          <p>&copy; {new Date().getFullYear()} braxSystems. All rights reserved.</p>
          {/* Ticker integration later */}
          <div className="mt-4 md:mt-0 font-mono text-xs">
            <span className="text-accent">→</span> Shipped v1.0.0 · Just now
          </div>
        </div>
      </div>
    </footer>
  );
}
