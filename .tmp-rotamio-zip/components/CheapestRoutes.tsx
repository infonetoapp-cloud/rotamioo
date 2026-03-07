'use client';
import {motion} from 'motion/react';

const routes = [
  {id: 1, route: 'Istanbul - London', price: '€65'},
  {id: 2, route: 'Ankara - Berlin', price: '€55'},
  {id: 3, route: 'Izmir - Paris', price: '€70'},
];

export default function CheapestRoutes() {
  return (
    <section className="py-20 px-8">
      <h2 className="text-4xl font-serif font-medium mb-12 text-center text-slate-900">Cheapest routes this month</h2>
      <div className="max-w-2xl mx-auto space-y-4">
        {routes.map((route) => (
          <motion.div
            key={route.id}
            whileHover={{x: 10}}
            className="flex justify-between items-center bg-white p-6 rounded-2xl shadow-sm border border-stone-100"
          >
            <span className="text-lg font-sans font-medium text-slate-800">{route.route}</span>
            <span className="text-lg font-sans font-bold text-emerald-700">{route.price}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
