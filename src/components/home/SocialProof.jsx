import { motion } from 'framer-motion';

export function SocialProof() {
  return (
    <section className="py-12 border-b border-border flex flex-col items-center justify-center text-center">
      <p className="text-sm font-mono text-text-muted uppercase tracking-wider mb-8">Trusted by teams who ship</p>
      
      <div className="flex flex-wrap justify-center items-center gap-12 opacity-50 grayscale">
        {/* Placeholder logos */}
        <div className="text-xl font-heading font-bold tracking-tighter">Acme Corp</div>
        <div className="text-xl font-heading font-bold tracking-tighter">Globex</div>
        <div className="text-xl font-heading font-bold tracking-tighter">Soylent</div>
        <div className="text-xl font-heading font-bold tracking-tighter">Initech</div>
      </div>
      
      <div className="mt-12 bg-bg-secondary inline-block px-6 py-3 rounded-sm border border-border">
        <span className="text-accent font-mono mr-2">97%</span>
        <span className="text-text-secondary text-sm">of clients ship to production within 90 days</span>
      </div>
    </section>
  );
}
