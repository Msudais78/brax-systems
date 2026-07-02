import { PageWrapper } from '../components/layout/PageWrapper';
import { LivingHero } from '../components/home/LivingHero';
import { SocialProof } from '../components/home/SocialProof';
import { ServiceRadar } from '../components/home/ServiceRadar';
import { HonestTable } from '../components/home/HonestTable';
import { Process } from '../components/home/Process';
import { Testimonials } from '../components/home/Testimonials';
import { FinalCTA } from '../components/home/FinalCTA';

export function Home() {
  return (
    <PageWrapper>
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <LivingHero />
        <SocialProof />
        <ServiceRadar />
        <HonestTable />
        
        {/* Placeholder for Selected Work (Case Studies) */}
        <section className="py-24 border-b border-border">
          <div className="mb-16 flex justify-between items-end">
            <div>
              <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">Selected Work</h2>
              <p className="text-text-secondary text-lg">Proof that we execute.</p>
            </div>
            <div className="hidden md:block">
              <button className="text-accent hover:text-accent-dim text-sm font-medium">View all case studies →</button>
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {/* Case Study Placeholders */}
            {[1, 2].map(i => (
              <div key={i} className="group cursor-pointer">
                <div className="w-full aspect-video bg-bg-secondary border border-border mb-4 overflow-hidden relative">
                  <div className="absolute inset-0 bg-accent/5 group-hover:bg-accent/10 transition-colors" />
                </div>
                <h3 className="font-heading font-bold text-xl mb-2">Project Placeholder {i}</h3>
                <p className="text-text-secondary">Reduced load time from 8s to 0.4s</p>
              </div>
            ))}
          </div>
        </section>

        <Process />
        <Testimonials />
      </div>
      <FinalCTA />
    </PageWrapper>
  );
}
