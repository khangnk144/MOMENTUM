import { useState } from 'react';
import { motion } from 'framer-motion';
import { Music, Link2, X } from 'lucide-react';

export function MusicPlayer() {
  const [youtubeUrl, setYoutubeUrl] = useState('');
  const [videoId, setVideoId] = useState<string | null>(null);
  const [isEditing, setIsEditing] = useState(false);

  // Extract video ID from youtube URL
  const extractVideoId = (url: string) => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? match[2] : null;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const id = extractVideoId(youtubeUrl);
    if (id) {
      setVideoId(id);
      setIsEditing(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.9, duration: 0.6 }}
      className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-5 w-full sm:w-80 hover:bg-white/15 transition-all duration-300"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Music className="w-4 h-4 text-white/80" />
          <h3 className="text-white/90 font-medium text-sm">Music Player</h3>
        </div>
        <button 
          onClick={() => setIsEditing(!isEditing)}
          className="text-white/60 hover:text-white transition-colors p-1"
        >
          {isEditing ? <X className="w-4 h-4" /> : <Link2 className="w-4 h-4" />}
        </button>
      </div>

      {isEditing && (
        <form onSubmit={handleSubmit} className="mb-4">
          <input
            type="text"
            value={youtubeUrl}
            onChange={(e) => setYoutubeUrl(e.target.value)}
            placeholder="Paste YouTube Link..."
            className="w-full bg-black/20 border border-white/10 rounded-xl px-3 py-2 text-sm text-white placeholder-white/40 focus:outline-none focus:border-white/30"
          />
        </form>
      )}

      {videoId ? (
        <div className="rounded-2xl overflow-hidden aspect-video bg-black/40">
          <iframe
            width="100%"
            height="100%"
            src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=0&controls=1&rel=0&modestbranding=1&enablejsapi=1`}
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          ></iframe>
        </div>
      ) : (
        <div 
          onClick={() => setIsEditing(true)}
          className="h-24 rounded-2xl border border-dashed border-white/20 flex flex-col items-center justify-center text-white/50 cursor-pointer hover:bg-white/5 hover:border-white/40 transition-all"
        >
          <Music className="w-6 h-6 mb-2 opacity-50" />
          <span className="text-xs text-center px-4">Click to add YouTube Link<br/>(Lofi/Chill streams work best)</span>
        </div>
      )}
    </motion.div>
  );
}
