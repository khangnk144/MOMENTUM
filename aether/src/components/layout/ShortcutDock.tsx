import { motion } from 'framer-motion';
import { Mail, Calendar, FileText, Settings, Music, StickyNote, Link } from 'lucide-react';
import { useShortcutStore } from '../../stores/shortcutStore';

const iconMap: Record<string, any> = {
  mail: Mail,
  calendar: Calendar,
  'sticky-note': StickyNote,
  file: FileText,
  music: Music,
  github: Link,
  settings: Settings,
  link: Link,
};

export function ShortcutDock() {
  const shortcuts = useShortcutStore((state) => state.shortcuts);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1, duration: 0.6 }}
      className="flex gap-4 bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl px-6 py-4"
    >
      {shortcuts.map((shortcut, index) => {
        const Icon = iconMap[shortcut.icon] || Link;
        return (
          <motion.button
            key={shortcut.id}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1 + index * 0.1, duration: 0.3 }}
            className="group flex flex-col items-center gap-2 hover:transform hover:scale-110 transition-all duration-200"
            onClick={() => {
              if (shortcut.url.startsWith('#')) {
                // Handle internal navigation or modals
              } else {
                window.location.href = shortcut.url;
              }
            }}
          >
            <div className={`bg-gradient-to-br ${shortcut.color} w-14 h-14 rounded-2xl flex items-center justify-center backdrop-blur-sm group-hover:shadow-lg transition-all duration-200`}>
              <Icon className="w-7 h-7 text-white" />
            </div>
            <span className="text-xs text-white/70 group-hover:text-white transition-colors duration-200">
              {shortcut.title}
            </span>
          </motion.button>
        );
      })}
    </motion.div>
  );
}
