import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, ArrowRight, Eye, ClipboardList } from 'lucide-react';

interface HeroViewProps {
  onStartQuiz: () => void;
  onViewMenu: () => void;
}

export default function HeroView({ onStartQuiz, onViewMenu }: HeroViewProps) {
  return (
    <div className="relative min-h-[calc(100vh-100px)] flex flex-col justify-end p-6 md:p-12 overflow-hidden bg-stone-950">
      {/* Background with blur shadow */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=1200&q=80"
          alt="Jamu Traditional"
          className="w-full h-full object-cover object-center filter brightness-[0.35] contrast-125"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-900/60 to-transparent" />
      </div>

      <div className="relative z-10 max-w-xl w-full">
        {/* Animated Badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 bg-accent/20 border border-accent/40 px-3 py-1.5 rounded-full mb-6 backdrop-blur-md"
        >
          <span className="w-2 h-2 bg-accent rounded-full animate-pulse" />
          <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-accent-light flex items-center gap-1">
            <Sparkles size={10} className="text-accent" />
            Kedai Jamu Modern Gedeg
          </span>
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-white leading-[1.1] mb-4"
        >
          Temukan Racikan <br />
          <span className="text-accent italic font-normal">Herbal Alami</span> Anda
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-stone-300 text-sm sm:text-base leading-relaxed mb-8 max-w-lg font-light"
        >
          Racikan jamu lokal yang disempurnakan dengan selera modern, suasana hati, dan kebutuhan kebugaran Anda. Tanpa ribet, diseduh segar setiap hari.
        </motion.p>

        {/* Interactive Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <button
            onClick={onStartQuiz}
            className="flex-1 bg-accent text-primary hover:bg-accent-light active:scale-[0.98] px-6 py-4 rounded-2xl font-semibold text-sm transition-all duration-300 flex items-center justify-center gap-2 group shadow-lg shadow-accent/20 cursor-pointer"
          >
            Cari Racikan Herbal Anda
            <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
          </button>

          <button
            onClick={onViewMenu}
            className="bg-stone-900/60 hover:bg-stone-800/80 hover:border-accent-light/50 border border-stone-700/60 text-white active:scale-[0.98] px-6 py-4 rounded-2xl font-medium text-sm transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer backdrop-blur-md"
          >
            <Eye size={16} />
            Lihat Semua Menu
          </button>
        </motion.div>
      </div>
      
      {/* Small touch note indicator */}
      <div className="absolute bottom-4 right-4 text-[10px] text-stone-500 font-mono hidden sm:block">
        Gedeg Self-Service Tablet v1.2
      </div>
    </div>
  );
}
