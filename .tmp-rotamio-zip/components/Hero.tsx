'use client';
import {motion} from 'motion/react';
import Image from 'next/image';

export default function Hero() {
  return (
    <section className="relative h-[80vh] flex items-center justify-center overflow-hidden rounded-3xl mx-4 my-2">
      <Image
        src="https://picsum.photos/seed/travel/1920/1080?blur=2"
        alt="Travel inspiration"
        fill
        className="object-cover"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-slate-900/40" />
      <motion.div
        initial={{opacity: 0, y: 20}}
        animate={{opacity: 1, y: 0}}
        transition={{duration: 0.8}}
        className="relative z-10 text-center text-white px-6"
      >
        <h1 className="text-6xl md:text-8xl font-serif font-medium tracking-tight mb-6">
          The world is closer<br />than you think.
        </h1>
        <p className="text-lg md:text-xl font-sans font-light max-w-2xl mx-auto mb-10">
          We hunt hidden airfare opportunities so you can focus on where to go next.
        </p>
        <button className="bg-orange-500 text-white px-8 py-4 rounded-full text-lg font-medium hover:bg-orange-600 transition-colors">
          Explore Deals
        </button>
      </motion.div>
    </section>
  );
}
