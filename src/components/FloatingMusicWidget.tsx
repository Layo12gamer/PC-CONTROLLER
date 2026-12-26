import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Play,
  Pause,
  SkipForward,
  SkipBack,
  Volume2,
  Shuffle,
  Repeat,
  Heart,
  X,
  Music,
  Maximize2,
  Minimize2
} from 'lucide-react';

export function FloatingMusicWidget() {
  const {
    currentTrack,
    isPlaying,
    togglePlay,
    nextTrack,
    prevTrack,
    volume,
    setVolume,
    currentTime,
    seekTrack,
    isFloatingMusicOpen,
    setFloatingMusicOpen,
    theme
  } = useApp();

  const [isExpanded, setIsExpanded] = useState(true);

  if (!isFloatingMusicOpen) return null;

  return (
    <div className="fixed bottom-20 right-8 z-40 w-80 bg-slate-950/85 border border-slate-800/80 backdrop-blur-2xl rounded-2xl shadow-2xl overflow-hidden animate-slide-up select-none">
      {/* Widget Header */}
      <div className="px-4 py-3 border-b border-slate-800/60 flex items-center justify-between bg-slate-900/50">
        <div className="flex items-center gap-2">
          <Music className="w-4 h-4 text-emerald-400" />
          <span className="font-semibold text-xs text-white">Spotify Music Center</span>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
          >
            {isExpanded ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
          </button>
          <button
            onClick={() => setFloatingMusicOpen(false)}
            className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Widget Body */}
      <div className="p-4">
        {/* Cover & Title */}
        <div className="flex items-center gap-3.5 mb-4">
          <img
            src={currentTrack.coverUrl}
            alt={currentTrack.title}
            className="w-14 h-14 rounded-xl object-cover shadow-lg"
          />
          <div className="flex-1 min-w-0">
            <h4 className="font-bold text-sm text-white truncate">{currentTrack.title}</h4>
            <p className="text-xs text-slate-400 truncate">{currentTrack.artist}</p>
            <p className="text-[10px] text-slate-500 truncate mt-0.5">{currentTrack.album}</p>
          </div>
          <button className="text-slate-400 hover:text-emerald-400 transition-colors">
            <Heart className={`w-4 h-4 ${currentTrack.isLiked ? 'fill-emerald-400 text-emerald-400' : ''}`} />
          </button>
        </div>

        {isExpanded && (
          <>
            {/* Progress Bar */}
            <div className="space-y-1 mb-4">
              <input
                type="range"
                min="0"
                max={currentTrack.duration}
                value={currentTime}
                onChange={e => seekTrack(Number(e.target.value))}
                className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
              />
              <div className="flex justify-between text-[10px] text-slate-500">
                <span>{Math.floor(currentTime / 60)}:{String(Math.floor(currentTime % 60)).padStart(2, '0')}</span>
                <span>{Math.floor(currentTrack.duration / 60)}:{String(Math.floor(currentTrack.duration % 60)).padStart(2, '0')}</span>
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center justify-between mb-4">
              <button className="text-slate-400 hover:text-white transition-colors">
                <Shuffle className="w-4 h-4" />
              </button>
              <button onClick={prevTrack} className="text-slate-300 hover:text-white transition-colors">
                <SkipBack className="w-5 h-5" />
              </button>
              <button
                onClick={togglePlay}
                className="w-11 h-11 rounded-full bg-emerald-500 flex items-center justify-center text-slate-950 hover:scale-105 transition-transform shadow-lg shadow-emerald-500/25"
              >
                {isPlaying ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current translate-x-0.5" />}
              </button>
              <button onClick={nextTrack} className="text-slate-300 hover:text-white transition-colors">
                <SkipForward className="w-5 h-5" />
              </button>
              <button className="text-slate-400 hover:text-white transition-colors">
                <Repeat className="w-4 h-4" />
              </button>
            </div>

            {/* Volume */}
            <div className="flex items-center gap-2 pt-2 border-t border-slate-800/60">
              <Volume2 className="w-4 h-4 text-slate-400" />
              <input
                type="range"
                min="0"
                max="100"
                value={volume}
                onChange={e => setVolume(Number(e.target.value))}
                className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
              />
              <span className="text-[10px] font-mono text-slate-400 w-7 text-right">{volume}%</span>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
