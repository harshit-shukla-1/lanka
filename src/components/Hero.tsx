"use client";

import React from 'react';
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ChevronRight, Zap } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-24 md:pt-20 overflow-hidden">
      {/* Background Mythical Elements */}
      <div className="absolute inset-0 mythical-gradient z-0" />
      <div className="absolute top-1/4 -right-20 w-64 md:w-96 h-64 md:h-96 bg-primary/10 blur-[80px] md:blur-[120px] rounded-full" />
      <div className="absolute bottom-1/4 -left-20 w-64 md:w-96 h-64 md:h-96 bg-primary/5 blur-[80px] md:blur-[120px] rounded-full" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] md:text-xs font-bold tracking-widest uppercase mb-6"
          >
            <Zap className="w-3 h-3" /> Ancient Power, Modern Warfare
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl sm:text-5xl md:text-8xl font-black tracking-tight mb-6 md:mb-8 leading-[1.1] md:leading-[0.9]"
          >
            THE ARSENAL OF <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-amber-200 to-primary">MYTHICAL KINGS.</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-2xl text-muted-foreground mb-8 md:mb-10 max-w-2xl leading-relaxed"
          >
            Lanka Incorporated bridges the gap between legendary Vedic weaponry and futuristic autonomous defense. We build the "Pushpaka" drones and "Vajra" strike systems.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Button className="bg-primary text-black hover:bg-primary/90 text-base md:text-lg h-12 md:h-14 px-6 md:px-8 rounded-full font-bold group w-full sm:w-auto">
              Explore The Arsenal
              <ChevronRight className="ml-2 w-4 md:w-5 h-4 md:h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button variant="outline" className="border-white/10 hover:bg-white/5 text-base md:text-lg h-12 md:h-14 px-6 md:px-8 rounded-full w-full sm:w-auto">
              Strategic Briefing
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Hero Visual Decor */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="absolute right-0 top-1/2 -translate-y-1/2 w-1/3 hidden lg:block opacity-40 pointer-events-none"
      >
        <img 
          src="https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&q=80&w=800" 
          alt="Futuristic Defense Structure" 
          className="rounded-3xl border border-primary/20 gold-glow grayscale hover:grayscale-0 transition-all duration-700"
        />
      </motion.div>
    </section>
  );
};

export default Hero;