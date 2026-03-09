"use client";

import React from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import ProductSection from '@/components/ProductSection';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';
import { ShieldCheck, Target, Globe, Zap } from 'lucide-react';

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-black selection:font-bold">
      <Navbar />
      
      <main>
        <Hero />
        
        <ProductSection />

        {/* Vision Section */}
        <section id="innovation" className="py-16 md:py-24 relative overflow-hidden">
          <div className="container mx-auto px-6">
            <div className="bg-gradient-to-br from-secondary/80 to-background border border-white/5 rounded-[2rem] md:rounded-[3rem] p-8 md:p-20 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-full md:w-1/2 h-full bg-primary/5 blur-[80px] md:blur-[100px] pointer-events-none" />
              
              <div className="max-w-3xl relative z-10">
                <h2 className="text-3xl md:text-6xl font-black mb-6 md:mb-8 leading-tight">
                  LEGENDARY INTELLIGENCE. <br className="hidden md:block" />
                  <span className="text-primary italic">TOTAL DOMINANCE.</span>
                </h2>
                <p className="text-base md:text-xl text-muted-foreground mb-10 md:mb-12 leading-relaxed">
                  We leverage thousands of years of strategic philosophy to build systems that anticipate threats before they manifest. From the ten-headed coordination of Ravana to the unstoppable force of the Vajra, we provide the ultimate shield for sovereign nations.
                </p>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
                  {[
                    { icon: ShieldCheck, label: "Unbreakable" },
                    { icon: Target, label: "Precision" },
                    { icon: Globe, label: "Global" },
                    { icon: Zap, label: "Instant" }
                  ].map((stat, i) => (
                    <motion.div 
                      key={stat.label}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.1 }}
                      className="text-center p-4 rounded-2xl bg-white/5 border border-white/5"
                    >
                      <stat.icon className="w-6 h-6 md:h-8 md:w-8 text-primary mx-auto mb-3" />
                      <span className="text-[10px] md:text-xs font-bold uppercase tracking-widest">{stat.label}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Global Impact Section */}
        <section id="strategic" className="py-16 md:py-24">
          <div className="container mx-auto px-6 text-center">
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="max-w-4xl mx-auto"
            >
              <h2 className="text-2xl sm:text-3xl md:text-5xl font-black mb-6 md:mb-8 tracking-tighter italic">PROTECTING THE FUTURE BY HONORING THE PAST.</h2>
              <div className="h-1 w-16 md:w-24 bg-primary mx-auto mb-10 md:mb-12" />
              <img 
                src="https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&q=80&w=1200" 
                alt="Earth from Space with Network" 
                className="w-full rounded-[1.5rem] md:rounded-[2rem] border border-white/10 grayscale hover:grayscale-0 transition-all duration-1000 object-cover h-[300px] md:h-[400px]"
              />
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Index;