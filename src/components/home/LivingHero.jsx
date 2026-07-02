import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Button } from '../ui/Button';

export function LivingHero() {
  const [text, setText] = useState('');
  const fullText = "We build software that doesn't get rebuilt.";
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setText(fullText.substring(0, i));
      i++;
      if (i > fullText.length) {
        clearInterval(interval);
        setIsTyping(false);
      }
    }, 50); // Typing speed
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-[70vh] flex flex-col justify-center border-b border-border relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent/5 rounded-full blur-[120px] -z-10 pointer-events-none" />
      
      <div className="font-mono text-accent mb-6 flex items-center text-sm">
        <span className="mr-2">~</span>
        <span>./build-product.sh</span>
      </div>
      
      <h1 className="text-5xl md:text-7xl font-heading font-bold mb-6 min-h-[140px] md:min-h-[160px]">
        {text}
        {isTyping && <motion.span 
          animate={{ opacity: [1, 0] }} 
          transition={{ repeat: Infinity, duration: 0.8 }}
          className="inline-block w-4 h-12 md:h-16 bg-accent ml-1 align-middle"
        />}
      </h1>
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: isTyping ? 0 : 1, y: isTyping ? 20 : 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <p className="text-xl text-text-secondary mb-10 max-w-2xl">
          Stop hiring agencies. Start shipping products with a team that engineers precision. We are your product team, not your vendor.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4">
          <Button size="lg">Start a Project</Button>
          <Button variant="secondary" size="lg">See Our Work</Button>
        </div>
      </motion.div>
    </div>
  );
}
