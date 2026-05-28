import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, Sparkles, Check } from 'lucide-react';
import { QuizQuestion } from '../types';

interface QuizViewProps {
  questions: QuizQuestion[];
  currentQuestionIndex: number;
  answers: { [key: number]: string };
  onSelectOption: (questionId: number, value: string) => void;
  onPrevQuestion: () => void;
  onExit: () => void;
}

export default function QuizView({
  questions,
  currentQuestionIndex,
  answers,
  onSelectOption,
  onPrevQuestion,
  onExit
}: QuizViewProps) {
  const currentQuestion = questions[currentQuestionIndex];
  const progressPercent = ((currentQuestionIndex + 1) / questions.length) * 100;

  return (
    <div className="max-w-2xl mx-auto px-4 py-8 md:py-12 min-h-[calc(100vh-100px)] flex flex-col justify-between">
      {/* Quiz Header & Navbar */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={onPrevQuestion}
            className="w-10 h-10 rounded-full border border-stone-200 bg-white hover:bg-stone-50 active:scale-95 flex items-center justify-center transition-all cursor-pointer shadow-sm text-stone-700"
            title="Kembali"
          >
            <ChevronLeft size={20} />
          </button>
          <div className="flex flex-col items-center">
            <span className="text-[11px] font-bold tracking-widest text-[#c9a96e] uppercase">
              Rekomendasi Racikan
            </span>
            <span className="text-xs font-mono text-stone-500 font-bold mt-0.5">
              Langkah {currentQuestionIndex + 1} dari {questions.length}
            </span>
          </div>
          <button
            onClick={onExit}
            className="text-xs font-semibold text-stone-400 hover:text-stone-600 px-3 py-1.5 rounded-lg hover:bg-stone-100 transition-all cursor-pointer"
          >
            Keluar
          </button>
        </div>

        {/* Progress bar */}
        <div className="w-full bg-stone-200 h-1.5 rounded-full overflow-hidden mb-10">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progressPercent}%` }}
            transition={{ type: 'spring', stiffness: 80, damping: 15 }}
            className="h-full bg-[#c9a96e] rounded-full"
          />
        </div>

        {/* Question Info with Animation */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuestion.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="mb-8"
          >
            <span className="text-[10px] font-mono font-bold text-[#c9a96e] uppercase bg-amber-50 px-2 py-1 rounded">
              Pertanyaan {currentQuestion.id}
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1a3c2f] mt-3 leading-tight">
              {currentQuestion.title}
            </h2>
            <p className="text-stone-500 text-xs sm:text-sm mt-1.5">
              {currentQuestion.desc}
            </p>
          </motion.div>
        </AnimatePresence>

        {/* Options Grid */}
        <div className="space-y-4">
          <AnimatePresence mode="popLayout">
            {currentQuestion.options.map((opt, index) => {
              const isSelected = answers[currentQuestion.id] === opt.value;
              return (
                <motion.div
                  key={opt.value}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => onSelectOption(currentQuestion.id, opt.value)}
                  className={`group flex items-center gap-4 p-4 bg-white border-2 rounded-2xl cursor-pointer transition-all duration-300 hover:translate-x-1 ${
                    isSelected
                      ? 'border-[#c9a96e] bg-[#c9a96e]/5 shadow-md shadow-[#c9a96e]/10'
                      : 'border-stone-100 shadow-sm hover:border-stone-300 hover:shadow-md'
                  }`}
                >
                  {/* Option Image preview */}
                  <img
                    src={opt.img}
                    alt={opt.title}
                    className="w-12 h-12 rounded-xl object-cover"
                  />
                  
                  {/* Texts */}
                  <div className="flex-1">
                    <h3 className="font-semibold text-stone-800 text-sm sm:text-base group-hover:text-primary transition-colors">
                      {opt.title}
                    </h3>
                    <p className="text-stone-500 text-xs sm:text-sm font-light leading-snug">
                      {opt.desc}
                    </p>
                  </div>

                  {/* Choice Status Dot/Check */}
                  <div
                    className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                      isSelected
                        ? 'bg-[#c9a96e] border-[#c9a96e] scale-110'
                        : 'border-stone-300 bg-white'
                    }`}
                  >
                    {isSelected && <Check size={12} className="text-white fill-white" />}
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      {/* Footer support citation */}
      <div className="text-center text-[11px] text-stone-400 mt-12 flex items-center justify-center gap-1.5 font-sans">
        <Sparkles size={12} className="text-[#c9a96e]" /> Crafted based on traditional herbal remedies, modern tastes.
      </div>
    </div>
  );
}
