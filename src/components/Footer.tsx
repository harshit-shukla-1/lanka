"use client";

import { Shield } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="py-20 border-t border-white/5 bg-secondary/30">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <Shield className="w-8 h-8 text-primary" />
              <span className="text-2xl font-black uppercase italic tracking-tighter">
                Lanka <span className="text-primary">Inc.</span>
              </span>
            </div>
            <p className="text-muted-foreground max-w-md text-lg">
              Redefining global security through the convergence of mythical strategic doctrines and frontier defense technology.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold mb-6 uppercase tracking-widest text-xs text-primary">Divisions</h4>
            <ul className="space-y-4 text-muted-foreground">
              <li className="hover:text-white cursor-pointer transition-colors">Aerial Dominance</li>
              <li className="hover:text-white cursor-pointer transition-colors">Quantum Stealth</li>
              <li className="hover:text-white cursor-pointer transition-colors">Orbital Defense</li>
              <li className="hover:text-white cursor-pointer transition-colors">Cyber Warfare</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 uppercase tracking-widest text-xs text-primary">Connect</h4>
            <ul className="space-y-4 text-muted-foreground">
              <li className="hover:text-white cursor-pointer transition-colors">Intelligence Briefings</li>
              <li className="hover:text-white cursor-pointer transition-colors">Careers</li>
              <li className="hover:text-white cursor-pointer transition-colors">Press Room</li>
              <li className="hover:text-white cursor-pointer transition-colors">Investor Relations</li>
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col md:row items-center justify-between gap-4 text-sm text-muted-foreground">
          <p>© 2024 Lanka Incorporated. All Strategic Rights Reserved.</p>
          <div className="flex gap-8">
            <span className="hover:text-primary cursor-pointer transition-colors">Privacy Protocol</span>
            <span className="hover:text-primary cursor-pointer transition-colors">Security Standards</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;