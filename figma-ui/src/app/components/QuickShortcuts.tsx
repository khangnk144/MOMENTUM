import { motion } from 'motion/react';
import { Mail, Calendar, FileText, Settings, Music, Github } from 'lucide-react';

export function QuickShortcuts() {
  const shortcuts = [
    { icon: Mail, label: 'Mail', color: 'bg-blue-500/80' },
    { icon: Calendar, label: 'Calendar', color: 'bg-purple-500/80' },
    { icon: FileText, label: 'Notes', color: 'bg-emerald-500/80' },
    { icon: Music, label: 'Music', color: 'bg-pink-500/80' },
    { icon: Github, label: 'GitHub', color: 'bg-slate-500/80' },
    { icon: Settings, label: 'Settings', color: 'bg-gray-500/80' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1, duration: 0.6 }}
      className="flex gap-4 bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl px-6 py-4"
    >
      {shortcuts.map((shortcut, index) => (
        <motion.button
          key={shortcut.label}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1 + index * 0.1, duration: 0.3 }}
          className="group flex flex-col items-center gap-2 hover:transform hover:scale-110 transition-all duration-200"
        >
          <div className={`${shortcut.color} w-14 h-14 rounded-2xl flex items-center justify-center backdrop-blur-sm group-hover:shadow-lg transition-all duration-200`}>
            <shortcut.icon className="w-7 h-7 text-white" />
          </div>
          <span className="text-xs text-white/70 group-hover:text-white transition-colors duration-200">
            {shortcut.label}
          </span>
        </motion.button>
      ))}
    </motion.div>
  );
}
