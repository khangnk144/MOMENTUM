import { useState } from 'react';
import type { ComponentType } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Code, Mail, Music, Plus, Search, StickyNote, Trash2 } from 'lucide-react';
import { useShortcutStore, type Shortcut } from '../../stores/shortcutStore';

const iconMap: Record<Shortcut['icon'], ComponentType<{ className?: string }>> = {
  mail: Mail,
  calendar: Calendar,
  notes: StickyNote,
  music: Music,
  github: Code,
  search: Search,
};

const colors = ['bg-sky-500/85', 'bg-violet-500/85', 'bg-emerald-500/85', 'bg-rose-500/85', 'bg-amber-500/85'];

function normalizeUrl(value: string): string {
  const trimmed = value.trim();
  if (!trimmed) return '';
  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
}

export function QuickShortcuts() {
  const shortcuts = useShortcutStore((state) => state.shortcuts);
  const addShortcut = useShortcutStore((state) => state.addShortcut);
  const deleteShortcut = useShortcutStore((state) => state.deleteShortcut);
  const [isAdding, setIsAdding] = useState(false);
  const [label, setLabel] = useState('');
  const [url, setUrl] = useState('');

  const handleAdd = (event: React.FormEvent) => {
    event.preventDefault();
    const normalizedUrl = normalizeUrl(url);
    const normalizedLabel = label.trim();
    if (!normalizedLabel || !normalizedUrl) return;

    addShortcut({
      label: normalizedLabel,
      url: normalizedUrl,
      icon: 'search',
      color: colors[shortcuts.length % colors.length],
    });
    setLabel('');
    setUrl('');
    setIsAdding(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="flex max-w-[calc(100vw-2rem)] items-center gap-2 overflow-x-auto rounded-2xl px-3 py-2 custom-scrollbar"
      style={{
        background: 'rgba(0,0,0,0.18)',
        backdropFilter: 'blur(24px)',
        WebkitBackdropFilter: 'blur(24px)',
        border: '1px solid rgba(255,255,255,0.09)',
        boxShadow: '0 4px 24px rgba(0,0,0,0.15), inset 0 1px 0 rgba(255,255,255,0.06)',
      }}
    >
      {shortcuts.map((shortcut) => {
        const Icon = iconMap[shortcut.icon];
        return (
          <div key={shortcut.id} className="group relative">
            <a
              href={shortcut.url}
              target="_blank"
              rel="noreferrer"
              className="flex w-14 shrink-0 flex-col items-center gap-1.5 rounded-xl p-1.5 transition-all duration-200 hover:scale-105"
              style={{ color: 'rgba(255,255,255,0.65)' }}
              title={shortcut.label}
            >
              <span
                className={`${shortcut.color} flex h-9 w-9 items-center justify-center rounded-xl`}
                style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.2)' }}
              >
                <Icon className="h-4.5 w-4.5 text-white" style={{ width: '18px', height: '18px' }} />
              </span>
              <span
                className="max-w-full truncate"
                style={{ fontSize: '10px', fontWeight: 500, color: 'rgba(255,255,255,0.6)' }}
              >
                {shortcut.label}
              </span>
            </a>
            <button
              onClick={() => deleteShortcut(shortcut.id)}
              className="absolute -right-1 -top-1 hidden h-4.5 w-4.5 items-center justify-center rounded-full backdrop-blur transition-all duration-150 hover:bg-red-500/80 group-hover:flex"
              style={{
                width: '18px',
                height: '18px',
                background: 'rgba(0,0,0,0.55)',
                color: 'rgba(255,255,255,0.75)',
              }}
              title="Delete shortcut"
            >
              <Trash2 className="h-2.5 w-2.5" style={{ width: '10px', height: '10px' }} />
            </button>
          </div>
        );
      })}

      {isAdding ? (
        <form onSubmit={handleAdd} className="flex w-56 shrink-0 items-center gap-2">
          <input
            value={label}
            onChange={(event) => setLabel(event.target.value)}
            placeholder="Name"
            className="min-w-0 flex-1 rounded-xl px-3 py-2 outline-none"
            style={{
              background: 'rgba(255,255,255,0.08)',
              border: '1px solid rgba(255,255,255,0.14)',
              color: 'white',
              fontSize: '12px',
            }}
            autoFocus
          />
          <input
            value={url}
            onChange={(event) => setUrl(event.target.value)}
            placeholder="URL"
            className="min-w-0 flex-1 rounded-xl px-3 py-2 outline-none"
            style={{
              background: 'rgba(255,255,255,0.08)',
              border: '1px solid rgba(255,255,255,0.14)',
              color: 'white',
              fontSize: '12px',
            }}
          />
        </form>
      ) : (
        <button
          onClick={() => setIsAdding(true)}
          className="flex shrink-0 items-center justify-center rounded-xl transition-all duration-200 hover:scale-105"
          style={{
            width: '38px',
            height: '38px',
            background: 'rgba(255,255,255,0.06)',
            border: '1px dashed rgba(255,255,255,0.2)',
            color: 'rgba(255,255,255,0.5)',
          }}
          title="Add shortcut"
        >
          <Plus className="h-4 w-4" />
        </button>
      )}
    </motion.div>
  );
}
