import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Sparkles, Target, Zap } from 'lucide-react';
import { useOnboardingStore } from '../../stores/onboardingStore';
import { usePreferencesStore } from '../../stores/preferencesStore';

export function Onboarding() {
  const [step, setStep] = useState(0);
  const [name, setName] = useState('');
  
  const completeOnboarding = useOnboardingStore((state) => state.completeOnboarding);
  const setUserName = usePreferencesStore((state) => state.setUserName);

  const steps = [
    {
      icon: Sparkles,
      title: 'Welcome to Your Focus Space',
      description: 'A beautiful, peaceful dashboard designed to help you start each day with intention and clarity.',
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      icon: Target,
      title: 'Set Your Daily Focus',
      description: 'Choose one main task each morning. Stay focused on what truly matters.',
      gradient: 'from-cyan-500 to-blue-500',
    },
    {
      icon: Zap,
      title: 'Build Better Habits',
      description: 'Track your habits, manage tasks, and stay productive with elegant tools at your fingertips.',
      gradient: 'from-emerald-500 to-teal-500',
    },
  ];

  const currentStep = steps[step];

  const handleNext = () => {
    if (step < steps.length - 1) {
      setStep(step + 1);
    } else if (name.trim()) {
      setUserName(name.trim());
      completeOnboarding();
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-gradient-to-br from-slate-900 via-indigo-900 to-purple-900 flex items-center justify-center p-4">
      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl w-full"
        >
          <div className="bg-white/10 backdrop-blur-2xl border border-white/20 rounded-3xl p-6 sm:p-12 text-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
              className={`w-20 h-20 mx-auto mb-8 rounded-3xl bg-gradient-to-br ${currentStep.gradient} flex items-center justify-center`}
            >
              <currentStep.icon className="w-10 h-10 text-white" />
            </motion.div>

            <h1 className="text-4xl font-light text-white mb-4">{currentStep.title}</h1>
            <p className="text-white/70 text-lg mb-8 leading-relaxed">{currentStep.description}</p>

            {step === steps.length - 1 && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="mb-8"
              >
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && name.trim() && handleNext()}
                  placeholder="What's your name?"
                  className="w-full max-w-md mx-auto bg-white/10 border border-white/20 rounded-2xl px-6 py-4 text-white placeholder:text-white/40 text-center text-lg focus:outline-none focus:bg-white/15 focus:border-white/30"
                  autoFocus
                />
              </motion.div>
            )}

            <div className="flex items-center justify-center gap-2 mb-8">
              {steps.map((_, i) => (
                <div
                  key={i}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === step ? 'w-8 bg-white' : 'w-1.5 bg-white/30'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={handleNext}
              disabled={step === steps.length - 1 && !name.trim()}
              className={`group bg-white/20 hover:bg-white/30 backdrop-blur-sm border border-white/30 rounded-2xl px-8 py-4 text-white flex items-center gap-3 mx-auto transition-all duration-300 ${
                step === steps.length - 1 && !name.trim() ? 'opacity-50 cursor-not-allowed' : 'hover:scale-105'
              }`}
            >
              {step === steps.length - 1 ? "Let's Begin" : 'Continue'}
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
            </button>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
