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
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.2, duration: 0.8 }}
      className="text-center mb-8 flex justify-center items-center"
    >
      <h1 className="text-3xl sm:text-4xl md:text-5xl font-light text-white/90 px-4 flex items-center justify-center gap-2 flex-wrap">
        <span>{getGreeting()},</span>
        {isEditing ? (
          <input
            ref={inputRef}
            type="text"
            value={localName}
            onChange={(e) => setLocalName(e.target.value)}
            onBlur={handleSave}
            onKeyDown={handleKeyDown}
            className="bg-white/10 border-b-2 border-white/40 px-2 py-1 outline-none min-w-[100px] w-[200px] text-center rounded-lg"
          />
        ) : (
          <span 
            onDoubleClick={() => setIsEditing(true)}
            onClick={() => setIsEditing(true)}
            className="cursor-pointer hover:bg-white/10 px-2 py-1 rounded-lg transition-colors border-b-2 border-transparent hover:border-white/20"
            title="Click to edit name"
          >
            {userName}
          </span>
        )}
      </h1>
    </motion.div>
  );
}
