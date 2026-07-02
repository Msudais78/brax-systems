import { motion } from 'framer-motion';
import { GitCommit, GitBranch, GitMerge, CheckCircle2 } from 'lucide-react';

export function Process() {
  const steps = [
    {
      id: 1,
      icon: <GitCommit className="w-6 h-6" />,
      title: 'Discovery & Scope',
      desc: 'We map exactly what to build to hit your goals. No guessing.',
    },
    {
      id: 2,
      icon: <GitBranch className="w-6 h-6" />,
      title: 'Design & Architecture',
      desc: 'We engineer the data model and design the interface in parallel.',
    },
    {
      id: 3,
      icon: <GitMerge className="w-6 h-6" />,
      title: 'Sprints & Demos',
      desc: 'We build in 2-week cycles. You see working software every Friday.',
    },
    {
      id: 4,
      icon: <CheckCircle2 className="w-6 h-6" />,
      title: 'Launch & Support',
      desc: 'We deploy to production and stick around to make sure it scales.',
    },
  ];

  return (
    <section className="py-24 border-b border-border">
      <div className="mb-16">
        <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">How we work</h2>
        <p className="text-text-secondary text-lg">A systematic approach to shipping software that works.</p>
      </div>

      <div className="relative">
        <div className="absolute left-[27px] top-4 bottom-4 w-0.5 bg-border hidden md:block" />
        
        <div className="space-y-12">
          {steps.map((step, i) => (
            <motion.div 
              key={step.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex flex-col md:flex-row gap-6 md:gap-12 relative"
            >
              <div className="flex items-center md:items-start gap-4">
                <div className="w-14 h-14 rounded-full bg-bg-secondary border border-border flex items-center justify-center text-accent z-10 shrink-0">
                  {step.icon}
                </div>
                <div className="md:hidden font-mono text-text-muted">0{step.id}</div>
              </div>
              
              <div className="pt-2">
                <div className="hidden md:block font-mono text-text-muted mb-2">0{step.id}</div>
                <h3 className="text-xl font-heading font-bold mb-2">{step.title}</h3>
                <p className="text-text-secondary max-w-md">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
