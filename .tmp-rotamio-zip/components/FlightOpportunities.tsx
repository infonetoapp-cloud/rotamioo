'use client';
import {motion} from 'motion/react';
import Image from 'next/image';

const opportunities = [
  {id: 1, city: 'Rome', price: '€89', image: 'https://picsum.photos/seed/rome/400/500'},
  {id: 2, city: 'Lisbon', price: '€75', image: 'https://picsum.photos/seed/lisbon/400/500'},
  {id: 3, city: 'Tokyo', price: '€450', image: 'https://picsum.photos/seed/tokyo/400/500'},
  {id: 4, city: 'Bali', price: '€320', image: 'https://picsum.photos/seed/bali/400/500'},
];

export default function FlightOpportunities() {
  return (
    <section className="py-12 px-8 overflow-hidden">
      <div className="flex gap-6 overflow-x-auto pb-6 scrollbar-hide">
        {opportunities.map((opp) => (
          <motion.div
            key={opp.id}
            whileHover={{y: -10}}
            className="flex-none w-64 h-80 rounded-2xl overflow-hidden relative group"
          >
            <Image
              src={opp.image}
              alt={opp.city}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent" />
            <div className="absolute bottom-4 left-4 text-white">
              <h3 className="text-xl font-serif">{opp.city}</h3>
              <p className="text-sm font-sans font-medium text-emerald-300">{opp.price}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
