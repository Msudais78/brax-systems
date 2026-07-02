import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const services = [
  { id: 'software', name: 'Software Development', desc: 'Custom backends, APIs, and systems that handle real scale — not tutorials.', metric: '1M+ req/s handled' },
  { id: 'web', name: 'Web Development', desc: 'High-performance web apps built for conversion and speed.', metric: 'Sub-second LCPs' },
  { id: 'app', name: 'App Development', desc: 'Native-feeling mobile experiences that users actually keep installed.', metric: '4.9 App Store Avg' },
  { id: 'saas', name: 'SaaS Development', desc: 'From 0 to paying customers. We build SaaS products that generate revenue.', metric: '15+ SaaS launched' },
  { id: 'marketing', name: 'Digital Marketing', desc: 'Growth strategies engineered with data, not guesswork.', metric: '3x avg ROI' },
  { id: 'ux', name: 'UI/UX Design', desc: 'Interfaces that feel invisible and interactions that feel inevitable.', metric: '0 dead ends' },
  { id: 'data', name: 'Data Analysis', desc: 'We turn your data into decisions, not dashboards nobody looks at.', metric: '100% actionable' },
];

export function ServiceRadar() {
  const [activeService, setActiveService] = useState(services[0]);

  return (
    <section className="py-24 border-b border-border">
      <div className="mb-16">
        <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">What we do</h2>
        <p className="text-text-secondary text-lg">We don't do everything. We just do the things that ship products.</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 items-center min-h-[400px]">
        {/* Radar "Nodes" */}
        <div className="w-full lg:w-1/2 flex flex-col gap-2 relative">
          <div className="absolute -left-6 top-0 bottom-0 w-px bg-border hidden lg:block" />
          
          {services.map((svc) => (
            <div 
              key={svc.id}
              className={`cursor-pointer py-3 px-4 rounded-sm transition-all relative ${activeService.id === svc.id ? 'bg-bg-tertiary text-text-primary' : 'text-text-secondary hover:text-text-primary hover:bg-bg-secondary'}`}
              onMouseEnter={() => setActiveService(svc)}
              onClick={() => setActiveService(svc)}
            >
              {activeService.id === svc.id && (
                <motion.div 
                  layoutId="active-indicator" 
                  className="absolute left-0 top-0 bottom-0 w-1 bg-accent rounded-l-sm"
                />
              )}
              <div className="font-heading font-medium text-lg lg:text-xl flex justify-between items-center">
                {svc.name}
                <ChevronRight className={`w-5 h-5 transition-transform ${activeService.id === svc.id ? 'text-accent translate-x-1' : 'opacity-0 -translate-x-2'}`} />
              </div>
            </div>
          ))}
        </div>

        {/* Active Detail Panel */}
        <div className="w-full lg:w-1/2 bg-bg-secondary border border-border p-8 lg:p-12 relative overflow-hidden min-h-[300px] flex flex-col justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeService.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
            >
              <div className="font-mono text-accent text-sm mb-4">/services/{activeService.id}</div>
              <h3 className="text-2xl lg:text-3xl font-heading font-bold mb-4">{activeService.name}</h3>
              <p className="text-text-secondary text-lg mb-8">{activeService.desc}</p>
              
              <div className="flex items-center gap-4 border-t border-border/50 pt-6 mt-auto">
                <div className="bg-bg-primary px-3 py-1 text-xs font-mono border border-border text-text-muted">
                  PROOF
                </div>
                <div className="font-medium">{activeService.metric}</div>
              </div>

              <div className="mt-8">
                <Link to="/services" className="text-accent hover:text-accent-dim text-sm font-medium flex items-center gap-1 group">
                  Explore full service <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
