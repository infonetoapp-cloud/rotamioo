'use client';
import {motion} from 'motion/react';

export default function DiscoveryPrompt() {
  return (
    <section className="py-20 px-8 text-center bg-stone-50">
      <motion.h2
        initial={{opacity: 0, y: 20}}
        whileInView={{opacity: 1, y: 0}}
        transition={{duration: 0.6}}
        className="text-4xl md:text-5xl font-serif font-medium text-slate-900 tracking-tight"
      >
        Where did prices fall this week?
      </motion.h2>
    </section>
  );
}
