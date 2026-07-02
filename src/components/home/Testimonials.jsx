import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

export function Testimonials() {
  return (
    <section className="py-24 border-b border-border">
      <div className="mb-16">
        <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">Don't just take our word for it</h2>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {[1, 2, 3].map((i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="bg-bg-secondary border border-border p-8 flex flex-col h-full"
          >
            <Quote className="text-border w-10 h-10 mb-6" />
            <p className="text-lg text-text-primary mb-8 flex-grow">
              "We'd been burned by two agencies before braxSystems. The difference? They actually shipped. Our app went live in 11 weeks."
            </p>
            <div className="flex items-center gap-4 mt-auto">
              <div className="w-12 h-12 bg-border rounded-full flex-shrink-0" />
              <div>
                <div className="font-medium">Sarah Jenkins</div>
                <div className="text-sm text-text-muted">Founder, TechStart</div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
