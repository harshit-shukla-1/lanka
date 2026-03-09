"use client";

import React from 'react';
import { Shield, Menu, X } from 'lucide-react';
import { Button } from "@/components/ui/button";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-white/5">
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2 group cursor-pointer">
          <Shield className="w-8 h-8 text-primary group-hover:rotate-12 transition-transform duration-300" />
          <span className="text-xl font-bold tracking-tighter uppercase italic">
            Lanka <span className="text-primary">Inc.</span>
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {["Products", "Innovation", "Legacy", "Strategic", "Contact"].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`} 
              className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
            >
              {item}
            </a>
          ))}
          <Button variant="outline" className="border-primary/50 text-primary hover:bg-primary hover:text-black rounded-full px-6">
            Secure Portal
          </Button>
        </div>

        <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {isMenuOpen && (
        <div className="md:hidden bg-background border-b border-white/5 p-6 space-y-4">
          {["Products", "Innovation", "Legacy", "Strategic", "Contact"].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`} 
              className="block text-lg font-medium"
              onClick={() => setIsMenuOpen(false)}
            >
              {item}
            </a>
          ))}
          <Button className="w-full bg-primary text-black rounded-full">Secure Portal</Button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;