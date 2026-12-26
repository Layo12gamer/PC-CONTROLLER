import React from 'react';
import { useApp } from '../context/AppContext';
import {
  Music,
  Play,
  Pause,
  SkipForward,
  SkipBack,
  Volume2,
  Shuffle,
  Repeat,
  Heart,
  ExternalLink,
  Sparkles
} from 'lucide-react';

export function MusicCenterModule() {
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
    queue,
    isSpotifyConnected,
    connectSpotify,
    disconnectSpotify
  } = useApp();

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 glass-panel p-6 rounded-2xl">
        <div>
          <h2 className="text-xl font-bold text-white mb-1">Music Center & Spotify Pro</h2>
          <p className="text-xs text-slate-400">Official Spotify Web API integration with high fidelity media playback controls</p>
        </div>
        <div>
          {isSpotifyConnected ? (
            <button
              onClick={disconnectSpotify}
              className="px-4 py-2 rounded-xl bg-rose-950/60 border border-rose-500/30 text-rose-300 hover:bg-rose-900/60 text-xs font-medium transition-colors"
            >
              Disconnect Spotify
            </button>
          ) : (
            <button
              onClick={connectSpotify}
              className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-medium text-xs transition-all shadow-lg shadow-emerald-500/25 flex items-center gap-2"
            >
              <Music className="w-4 h-4" />
              <span>Connect Spotify</span>
            </button>
          )}
        </div>
      </div>

      {/* Main Player Card */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass-panel rounded-2xl p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-6 mb-8">
              <img
                src={currentTrack.coverUrl}
                alt={currentTrack.title}
                className="w-36 h-36 rounded-2xl object-cover shadow-2xl shadow-emerald-500/10"
              />
              <div>
                <span className="text-xs font-semibold text-emerald-400 bg-emerald-950/60 px-3 py-1 rounded-full border border-emerald-800/50">
                  Now Playing
                </span>
                <h3 className="text-2xl font-black text-white mt-3 mb-1">{currentTrack.title}</h3>
                <p className="text-sm font-medium text-slate-300">{currentTrack.artist}</p>
                <p className="text-xs text-slate-500 mt-1">{currentTrack.album}</p>
              </div>
            </div>

            {/* Progress */}
            <div className="space-y-2 mb-8">
              <input
                type="range"
                min="0"
                max={currentTrack.duration}
                value={currentTime}
                onChange={e => seekTrack(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
              />
              <div className="flex justify-between text-xs text-slate-500 font-mono">
                <span>{Math.floor(currentTime / 60)}:{String(Math.floor(currentTime % 60)).padStart(2, '0')}</span>
                <span>{Math.floor(currentTrack.duration / 60)}:{String(Math.floor(currentTrack.duration % 60)).padStart(2, '0')}</span>
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center justify-center gap-6">
              <button className="text-slate-400 hover:text-white transition-colors">
                <Shuffle className="w-5 h-5" />
              </button>
              <button onClick={prevTrack} className="text-slate-200 hover:text-white transition-colors">
                <SkipBack className="w-6 h-6" />
              </button>
              <button
                onClick={togglePlay}
                className="w-16 h-16 rounded-full bg-emerald-500 flex items-center justify-center text-slate-950 hover:scale-105 transition-transform shadow-xl shadow-emerald-500/30"
              >
                {isPlaying ? <Pause className="w-7 h-7 fill-current" /> : <Play className="w-7 h-7 fill-current translate-x-0.5" />}
              </button>
              <button onClick={nextTrack} className="text-slate-200 hover:text-white transition-colors">
                <SkipForward className="w-6 h-6" />
              </button>
              <button className="text-slate-400 hover:text-white transition-colors">
                <Repeat className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Queue & Volume */}
        <div className="glass-panel rounded-2xl p-6 flex flex-col justify-between">
          <div>
            <h4 className="text-base font-bold text-white mb-4">Playback Queue</h4>
            <div className="space-y-3">
              {queue.map((track, idx) => (
                <div key={track.id} className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-950/60 border border-white/5">
                  <img src={track.coverUrl} alt={track.title} className="w-10 h-10 rounded-lg object-cover" />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-white truncate">{track.title}</p>
                    <p className="text-[10px] text-slate-400 truncate">{track.artist}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-white/5 mt-6">
            <div className="flex items-center gap-3">
              <Volume2 className="w-4 h-4 text-slate-400" />
              <input
                type="range"
                min="0"
                max="100"
                value={volume}
                onChange={e => setVolume(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
              />
              <span className="text-xs font-mono text-slate-300 w-8 text-right">{volume}%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
