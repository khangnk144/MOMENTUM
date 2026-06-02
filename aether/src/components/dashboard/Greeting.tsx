import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { usePreferencesStore } from '../../stores/preferencesStore';

export function Greeting() {
  const userName = usePreferencesStore((state) => state.userName);
  const setUserName = usePreferencesStore((state) => state.setUserName);
  
  const [isEditing, setIsEditing] = useState(false);
  const [localName, setLocalName] = useState(userName);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setLocalName(userName);
  }, [userName]);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isEditing]);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  const handleSave = () => {
    if (localName.trim()) {
      setUserName(localName.trim());
    } else {
      setLocalName(userName); // Reset if empty
    }
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSave();
    } else if (e.key === 'Escape') {
      setLocalName(userName);
      setIsEditing(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.25, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="text-center mt-3 mb-5 flex justify-center items-center"
    >
      <h1
        className="flex items-center justify-center gap-2 flex-wrap px-4"
        style={{
          fontFamily: "'Outfit', 'Inter', sans-serif",
          fontSize: 'clamp(1.6rem, 3.5vw, 2.4rem)',
          fontWeight: 300,
          color: 'rgba(255,255,255,0.88)',
          letterSpacing: '-0.01em',
        }}
      >
        <span style={{ color: 'rgba(255,255,255,0.65)', fontWeight: 200 }}>{getGreeting()},</span>
        {isEditing ? (
          <input
            ref={inputRef}
            type="text"
            value={localName}
            onChange={(e) => setLocalName(e.target.value)}
            onBlur={handleSave}
            onKeyDown={handleKeyDown}
            className="outline-none text-center rounded-xl px-3 py-1"
            style={{
              background: 'rgba(255,255,255,0.08)',
              border: '1px solid rgba(255,255,255,0.25)',
              minWidth: '120px',
              width: '200px',
              color: 'white',
              fontFamily: 'inherit',
              fontSize: 'inherit',
              fontWeight: 400,
            }}
          />
        ) : (
          <span
            onDoubleClick={() => setIsEditing(true)}
            onClick={() => setIsEditing(true)}
            className="cursor-pointer transition-all duration-200 rounded-xl px-2 py-0.5"
            style={{ fontWeight: 400 }}
            title="Click to edit name"
          >
            {userName}
          </span>
        )}
      </h1>
    </motion.div>
  );
}
