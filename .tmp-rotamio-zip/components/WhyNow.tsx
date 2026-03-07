'use client';
import {motion} from 'motion/react';

const reasons = [
  {id: 1, title: 'Smart Detection', description: 'Our algorithms find hidden price drops.'},
  {id: 2, title: 'Real-time Alerts', description: 'Be the first to know when fares fall.'},
  {id: 3, title: 'No Hidden Fees', description: 'We show you the real price.'},
];

export default function WhyNow() {
  return (
    <section className="py-20 px-8 bg-stone-100">
      <h2 className="text-4xl font-serif font-medium mb-12 text-center text-slate-900">Why now?</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {reasons.map((reason) => (
          <motion.div
            key={reason.id}
            whileHover={{y: -5}}
            className="bg-white p-8 rounded-2xl shadow-sm border border-stone-200"
          >
            <h3 className="text-2xl font-serif mb-4">{reason.title}</h3>
            <p className="text-slate-600 font-sans">{reason.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
