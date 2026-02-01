
import React, { useEffect, useState } from 'react';
import { Smartphone, Apple, Play, Flame, Target, Zap, ChevronRight, Download, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// --- Reusable Components ---

const Button = ({ children, variant = 'primary', className = '', href, onClick, ...props }: any) => {
  const baseStyles = "px-6 py-3 rounded-full font-bold transition-all duration-300 flex items-center justify-center gap-2 transform active:scale-95 cursor-pointer";
  const variants = {
    primary: "bg-[#22D3EE] text-slate-900 hover:bg-[#67e8f9] neon-cyan",
    secondary: "bg-[#F472B6] text-white hover:bg-[#f9a8d4] neon-pink",
    outline: "border-2 border-white/20 text-white hover:bg-white/10 glass",
    ghost: "text-white hover:text-[#22D3EE] transition-colors"
  };
  
  const combinedClassName = `${baseStyles} ${variants[variant as keyof typeof variants]} ${className}`;

  if (href) {
    return (
      <a href={href} className={combinedClassName} target={href.startsWith('mailto:') ? '_self' : '_blank'} rel="noopener noreferrer" {...props}>
        {children}
      </a>
    );
  }

  return (
    <button className={combinedClassName} onClick={onClick} {...props}>
      {children}
    </button>
  );
};

const Card = ({ title, description, icon: Icon, color = 'cyan' }: any) => {
  const colors = {
    cyan: "text-[#22D3EE] border-[#22D3EE]/20",
    pink: "text-[#F472B6] border-[#F472B6]/20",
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -10 }}
      className="glass p-8 rounded-3xl border transition-all duration-500"
    >
      <div className={`p-4 rounded-2xl bg-white/5 w-fit mb-6 ${colors[color as keyof typeof colors]}`}>
        <Icon size={32} />
      </div>
      <h3 className="text-2xl font-bold mb-4">{title}</h3>
      <p className="text-slate-400 leading-relaxed">{description}</p>
    </motion.div>
  );
};

const PhoneMockup = () => {
  const tasks = [
    { text: "Workout 30 min", color: "cyan", completed: true },
    { text: "Read 10 pages", color: "pink", completed: false },
    { text: "Call Mom", color: "cyan", completed: false },
  ];

  return (
    <div className="relative group animate-float">
      {/* Glow Effect */}
      <div className="absolute -inset-4 bg-gradient-to-tr from-[#22D3EE] to-[#F472B6] rounded-[3rem] blur-2xl opacity-20 group-hover:opacity-30 transition-opacity duration-500"></div>
      
      {/* Device Frame */}
      <div className="relative w-72 h-[580px] bg-slate-900 border-[8px] border-slate-800 rounded-[3rem] shadow-2xl overflow-hidden flex flex-col">
        {/* Notch */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-slate-800 rounded-b-2xl z-20"></div>
        
        {/* Screen Content */}
        <div className="flex-1 p-6 pt-12 flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <h4 className="text-xl font-bold">Today</h4>
            <div className="flex items-center gap-1 text-[#F472B6] font-bold">
              <Flame size={18} fill="currentColor" />
              <span>12</span>
            </div>
          </div>

          <div className="space-y-4">
            {tasks.map((task, i) => (
              <motion.div 
                key={i}
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.5 + i * 0.1 }}
                className="glass p-4 rounded-2xl flex items-center justify-between border-white/5"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center ${task.completed ? 'bg-cyan-400 border-cyan-400' : 'border-white/20'}`}>
                    {task.completed && <Zap size={14} className="text-slate-900" />}
                  </div>
                  <span className={`text-sm ${task.completed ? 'line-through text-slate-500' : 'text-white'}`}>{task.text}</span>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-auto bg-gradient-to-r from-cyan-400/20 to-pink-500/20 p-4 rounded-2xl border border-white/10 text-center">
            <p className="text-xs text-white/70 mb-1">Weekly Streak</p>
            <div className="flex justify-between gap-1 mt-2">
              {[1, 2, 3, 4, 5, 6, 7].map(d => (
                <div key={d} className={`w-full h-1.5 rounded-full ${d <= 5 ? 'bg-cyan-400' : 'bg-white/10'}`}></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Notifications ---

const Toast = ({ message, onClose }: { message: string, onClose: () => void }) => (
  <motion.div 
    initial={{ opacity: 0, y: 50, scale: 0.9 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    exit={{ opacity: 0, y: 20, scale: 0.9 }}
    className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[100] glass neon-pink px-6 py-4 rounded-2xl flex items-center gap-4 border-pink-500/30"
  >
    <div className="bg-pink-500 rounded-full p-2">
      <Apple size={20} className="text-white" />
    </div>
    <span className="font-bold">{message}</span>
    <button onClick={onClose} className="ml-2 text-white/50 hover:text-white transition-colors">
      <X size={18} />
    </button>
  </motion.div>
);

// --- Sections ---

const Header = ({ onDownloadClick }: { onDownloadClick: () => void }) => (
  <header className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
    <div className="max-w-7xl mx-auto glass rounded-full px-8 py-3 flex items-center justify-between">
      <div className="text-2xl font-black tracking-tighter flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
        <span className="text-gradient-cyan">Vibe</span>
        <span className="text-gradient-pink">Check</span>
      </div>
      <Button variant="primary" className="hidden md:flex" onClick={onDownloadClick}>
        <Download size={18} /> Télécharger
      </Button>
      <Button variant="ghost" className="md:hidden" onClick={onDownloadClick}>
        <Download size={20} />
      </Button>
    </div>
  </header>
);

const Hero = ({ onIOSClick }: { onIOSClick: () => void }) => (
  <section id="hero" className="relative pt-32 pb-20 px-6 overflow-hidden min-h-screen flex items-center">
    {/* Background Shapes */}
    <div className="absolute top-1/4 -left-24 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px]"></div>
    <div className="absolute bottom-1/4 -right-24 w-96 h-96 bg-pink-500/10 rounded-full blur-[120px]"></div>

    <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
      <motion.div 
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="inline-block px-4 py-1.5 glass border-white/10 rounded-full text-xs font-bold text-cyan-400 mb-6 uppercase tracking-widest">
          Version 2.0 disponible ✨
        </div>
        <h1 className="text-5xl md:text-7xl font-extrabold leading-[1.1] mb-8">
          Ne brise pas la chaîne. <br />
          <span className="text-gradient-cyan">Passe le Vibe Check.</span>
        </h1>
        <p className="text-xl text-slate-400 mb-10 max-w-lg leading-relaxed">
          L'app de to-do ultime pour atteindre tes 3 buts quotidiens et garder ta streak en feu. Sans fioritures, juste des vibes.
        </p>
        
        <div className="flex flex-wrap gap-4">
          <Button 
            variant="primary" 
            className="w-full sm:w-auto"
            href="https://github.com/vibe-check-app/vibe-check/releases/download/v1.0/app-release.apk"
          >
            <Smartphone size={20} /> Disponible sur Android
          </Button>
          <Button 
            variant="outline" 
            className="w-full sm:w-auto"
            onClick={onIOSClick}
          >
            <Apple size={20} /> Bientôt sur iOS
          </Button>
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="flex justify-center lg:justify-end"
      >
        <PhoneMockup />
      </motion.div>
    </div>
  </section>
);

const Features = () => (
  <section className="py-24 px-6 relative bg-slate-900/50">
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-black mb-6">
          Pourquoi <span className="text-gradient-cyan">VibeCheck</span> ?
        </h2>
        <p className="text-slate-400 max-w-xl mx-auto">
          Conçu pour la rapidité, l'esthétique et la productivité réelle. On se concentre sur l'essentiel.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        <Card 
          icon={Target} 
          title="Top 3 Goals" 
          description="Priorité Absolue. Choisis tes 3 combats du jour pour ne plus jamais te sentir submergé." 
          color="cyan"
        />
        <Card 
          icon={Flame} 
          title="Streak Mode" 
          description="Garde la Flamme. Complète tes tâches quotidiennes pour augmenter ta série et monter au classement." 
          color="pink"
        />
        <Card 
          icon={Zap} 
          title="Design Électrique" 
          description="Conçu pour ne pas te brûler les yeux. Un mode sombre natif avec des accents néon vibrants." 
          color="cyan"
        />
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="py-12 px-6 border-t border-white/5">
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
      <div className="text-xl font-black tracking-tighter">
        <span className="text-gradient-cyan">Vibe</span>
        <span className="text-gradient-pink">Check</span>
      </div>
      
      <div className="flex gap-8 text-sm text-slate-500 font-medium">
        <a href="#" className="hover:text-white transition-colors">Mentions Légales</a>
        <a href="mailto:contact@vibecheck.app" className="hover:text-white transition-colors">Contact</a>
        <a href="#" className="hover:text-white transition-colors">Twitter (X)</a>
      </div>

      <p className="text-sm text-slate-600">
        Copyright 2026 VibeCheck. All vibes reserved.
      </p>
    </div>
  </footer>
);

export default function App() {
  const [showNotification, setShowNotification] = useState(false);

  const handleSmoothScroll = () => {
    const heroSection = document.getElementById('hero');
    if (heroSection) {
      heroSection.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleIOSClick = () => {
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 4000);
  };

  return (
    <div className="min-h-screen selection:bg-[#22D3EE] selection:text-slate-900">
      <Header onDownloadClick={handleSmoothScroll} />
      <main>
        <Hero onIOSClick={handleIOSClick} />
        <Features />
      </main>
      <Footer />

      <AnimatePresence>
        {showNotification && (
          <Toast 
            message="La version iOS arrive très vite ! 🍎" 
            onClose={() => setShowNotification(false)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
}
