'use client';
import {motion} from 'motion/react';
import Image from 'next/image';

const destinations = [
  {id: 1, city: 'Santorini', price: '€120', tag: 'Summer'},
  {id: 2, city: 'Paris', price: '€90', tag: 'Weekend'},
  {id: 3, city: 'New York', price: '€350', tag: 'Adventure'},
  {id: 4, city: 'Dubai', price: '€280', tag: 'Luxury'},
];

export default function DestinationCards() {
  return (
    <section className="py-20 px-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {destinations.map((dest) => (
          <motion.div
            key={dest.id}
            whileHover={{y: -5}}
            className="bg-white rounded-2xl p-4 shadow-sm border border-stone-100"
          >
            <div className="relative h-60 rounded-xl overflow-hidden mb-4">
              <Image
                src={`https://picsum.photos/seed/${dest.city}/400/300`}
                alt={dest.city}
                fill
                className="object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex justify-between items-center">
              <h3 className="text-xl font-serif text-slate-900">{dest.city}</h3>
              <span className="text-xs font-sans font-medium text-orange-600 bg-orange-50 px-2 py-1 rounded-full">{dest.tag}</span>
            </div>
            <p className="text-sm font-sans font-medium text-emerald-700 mt-1">{dest.price}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
