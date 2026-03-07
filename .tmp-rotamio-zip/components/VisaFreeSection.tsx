'use client';
import {motion} from 'motion/react';

const visaFree = [
  {id: 1, title: 'Bali', description: 'Tropical escape'},
  {id: 2, title: 'Montenegro', description: 'Balkan charm'},
  {id: 3, title: 'Serbia', description: 'City break'},
];

export default function VisaFreeSection() {
  return (
    <section className="py-20 px-8 bg-slate-900 text-white rounded-3xl mx-4">
      <h2 className="text-4xl font-serif font-medium mb-12 text-center">Visa-free escapes</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {visaFree.map((item) => (
          <motion.div
            key={item.id}
            whileHover={{scale: 1.05}}
            className="bg-slate-800 p-8 rounded-2xl"
          >
            <h3 className="text-2xl font-serif mb-2">{item.title}</h3>
            <p className="text-slate-400 font-sans">{item.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
