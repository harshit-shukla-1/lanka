"use client";

import React from 'react';
import { motion } from "framer-motion";
import { Plane, Zap, ShieldAlert, Cpu } from 'lucide-react';
import FeatureCard from './FeatureCard';

const products = [
  {
    icon: Plane,
    title: "Pushpaka Mark-IV",
    description: "Multi-role heavy lift autonomous drone fleet with VTOL capabilities, inspired by the legendary flying chariot. Capable of trans-continental deployment."
  },
  {
    icon: Zap,
    title: "Vajra Strike System",
    description: "Directed energy weaponry capable of neutralizing threats with surgical precision. The thunderbolt of the modern battlefield."
  },
  {
    icon: ShieldAlert,
    title: "Maya Stealth Fabric",
    description: "Adaptive camouflage technology that renders terrestrial and aerial assets invisible across IR and visible spectrums."
  },
  {
    icon: Cpu,
    title: "Ravana AI Core",
    description: "Neural network defense processing capable of managing 10 distinct strategic theaters simultaneously with near-zero latency."
  }
];

const ProductSection = () => {
  return (
    <section id="products" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-sm font-bold tracking-widest text-primary uppercase mb-4 italic underline underline-offset-8 decoration-primary/30">The Arsenal</h2>
            <p className="text-4xl md:text-6xl font-black tracking-tighter">ENGINEERED FOR SUPREMACY.</p>
          </div>
          <p className="text-muted-foreground max-w-sm">
            Our systems don't just defend; they redefine the tactical landscape through ancient wisdom and future physics.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product, idx) => (
            <FeatureCard 
              key={product.title}
              {...product}
              delay={idx * 0.1}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductSection;