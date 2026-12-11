import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, ArrowRight, Play, Pause } from 'lucide-react';

interface PreloaderProps {
  onComplete: () => void;
}

// Procedural Web Audio Synth for futuristic cyber sound effects
class CyberAudioSynth {
  private ctx: AudioContext | null = null;
  public enabled: boolean = true;

  private initCtx() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtxClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtxClass) {
        this.ctx = new AudioCtxClass();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public playBlip(freq = 880, duration = 0.04) {
    if (!this.enabled) return;
    try {
      this.initCtx();
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.5, this.ctx.currentTime + duration);

      gain.gain.setValueAtTime(0.06, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + duration);
    } catch {
      // Audio fallback
    }
  }

  public playWarp() {
    if (!this.enabled) return;
    try {
      this.initCtx();
      if (!this.ctx) return;
      const t = this.ctx.currentTime;
      // High synth sweep
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(95, t);
      osc.frequency.exponentialRampToValueAtTime(880, t + 0.55);
      gain.gain.setValueAtTime(0.12, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.65);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(t);
      osc.stop(t + 0.65);

      // Deep sub-bass pulse
      const sub = this.ctx.createOscillator();
      const subGain = this.ctx.createGain();
      sub.type = 'sine';
      sub.frequency.setValueAtTime(50, t);
      sub.frequency.exponentialRampToValueAtTime(160, t + 0.65);
      subGain.gain.setValueAtTime(0.16, t);
      subGain.gain.exponentialRampToValueAtTime(0.001, t + 0.7);
      sub.connect(subGain);
      subGain.connect(this.ctx.destination);
      sub.start(t);
      sub.stop(t + 0.7);
    } catch {
      // Audio fallback
    }
  }
}

const audioSynth = new CyberAudioSynth();

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [videoSrc, setVideoSrc] = useState<string>('/futuristic_neon_intro.mp4');
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [isMuted, setIsMuted] = useState<boolean>(true);
  const [progress, setProgress] = useState<number>(0);
  const [isEnding, setIsEnding] = useState<boolean>(false);
  const [videoError, setVideoError] = useState<boolean>(false);

  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const isTransitioningRef = useRef<boolean>(false);

  // Trigger smooth automatic turn-on of the website without any glitch or popups
  const turnWebsiteOn = (source: 'auto_completed' | 'skip') => {
    if (isTransitioningRef.current) return;
    isTransitioningRef.current = true;
    setIsEnding(true);

    // Freeze video on current frame to prevent HTML5 black flash
    if (videoRef.current) {
      try {
        videoRef.current.pause();
      } catch {
        // ignore
      }
    }

    if (source === 'auto_completed') {
      audioSynth.playWarp();
    } else {
      audioSynth.playBlip(720, 0.05);
    }

    // Smooth 600ms opacity transition into the main website
    setTimeout(() => {
      onComplete();
    }, 600);
  };

  // Attempt auto play
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.currentTime = 0;
    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          setIsPlaying(true);
        })
        .catch(() => {
          // Browser policy requires muted playback
          video.muted = true;
          setIsMuted(true);
          video.play().catch(() => {
            setIsPlaying(false);
          });
        });
    }
  }, [videoSrc]);

  // Handle keyboard shortcut (Escape or Space to skip intro)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === ' ') {
        turnWebsiteOn('skip');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Time update handler
  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video || isTransitioningRef.current) return;

    const cur = video.currentTime;
    const dur = video.duration || 5;
    const pct = Math.min((cur / dur) * 100, 100);
    setProgress(pct);

    // When near end (within 0.08s), seamlessly transition without waiting for black flash
    if (dur > 0 && cur >= dur - 0.08) {
      turnWebsiteOn('auto_completed');
    }
  };

  // Video ended handler - immediate fallback trigger
  const handleVideoEnded = () => {
    turnWebsiteOn('auto_completed');
  };

  // Video error fallback
  const handleVideoError = () => {
    if (videoSrc !== '/intro.mp4') {
      setVideoSrc('/intro.mp4');
    } else {
      setVideoError(true);
    }
  };

  // Unmute audio toggle
  const toggleSound = () => {
    const video = videoRef.current;
    if (!video) return;

    const nextMuted = !isMuted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
    if (!nextMuted) {
      audioSynth.playBlip(750, 0.05);
    }
  };

  // Play/Pause toggle
  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      video.play();
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
    audioSynth.playBlip(600, 0.03);
  };

  return (
    <div
      ref={containerRef}
      className={`fixed inset-0 z-[100] bg-[#050907] flex flex-col justify-between select-none overflow-hidden transition-opacity duration-600 ease-out will-change-opacity ${
        isEnding
          ? 'opacity-0 pointer-events-none'
          : 'opacity-100'
      }`}
    >
      {/* Background Ambience in Deep Black Space */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#050907_92%)] pointer-events-none z-10" />

      {/* Subtle Scanline Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(199,230,96,0.015)_1px,transparent_1px)] bg-[size:100%_4px] pointer-events-none z-10 opacity-30" />

      {/* Minimal Top Controls Bar */}
      <div className="relative z-20 flex items-center justify-between p-4 sm:p-6">
        {/* Subtle Brand Pill */}
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#101612]/70 border border-[#1F2C23] backdrop-blur-md">
          <span className="w-1.5 h-1.5 rounded-full bg-[#C7E660] animate-pulse" />
          <span className="text-[11px] font-mono font-semibold tracking-wider text-[#A3A3A3] uppercase">
            Priyanshu Singh
          </span>
        </div>

        {/* Action Controls: Sound & Skip */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Sound Toggle */}
          <button
            onClick={toggleSound}
            title={isMuted ? 'Enable Audio' : 'Mute Audio'}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#1F2C23] bg-[#101612]/70 backdrop-blur-md text-[#A3A3A3] hover:text-[#C7E660] hover:border-[#A3CB20]/40 transition-all cursor-pointer"
          >
            {isMuted ? <VolumeX size={13} className="text-[#EF4444]" /> : <Volume2 size={13} className="text-[#C7E660]" />}
            <span className="text-[11px] font-mono hidden sm:inline">{isMuted ? 'Sound Muted' : 'Sound On'}</span>
          </button>

          {/* Skip Button */}
          <button
            onClick={() => turnWebsiteOn('skip')}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-[#A3CB20]/30 bg-[#101612]/80 backdrop-blur-md text-[#FAFAFA] hover:text-[#050907] hover:bg-[#C7E660] transition-all text-xs font-semibold cursor-pointer shadow-[0_0_15px_rgba(163,203,32,0.15)]"
          >
            <span>Skip Intro</span>
            <ArrowRight size={13} />
          </button>
        </div>
      </div>

      {/* Main Video Viewport */}
      <div className="relative z-0 flex-1 flex items-center justify-center p-2 sm:p-6 my-auto">
        <div className="relative w-full max-w-5xl aspect-video rounded-2xl overflow-hidden border border-[#1F2C23]/80 bg-black shadow-[0_0_60px_rgba(163,203,32,0.12)] group">
          {/* Neon Corner Cyber Accents */}
          <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-[#C7E660] z-20 pointer-events-none" />
          <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-[#C7E660] z-20 pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-[#C7E660] z-20 pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-[#C7E660] z-20 pointer-events-none" />

          {/* Actual Video Element */}
          {!videoError ? (
            <video
              ref={videoRef}
              src={videoSrc}
              autoPlay
              playsInline
              muted={isMuted}
              onTimeUpdate={handleTimeUpdate}
              onEnded={handleVideoEnded}
              onError={handleVideoError}
              className="w-full h-full object-cover cursor-pointer"
              onClick={togglePlay}
            />
          ) : (
            /* Fallback */
            <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center space-y-4 bg-[#050907]">
              <div className="text-3xl font-mono font-bold text-[#C7E660]">[ PS ]</div>
              <button
                onClick={() => turnWebsiteOn('skip')}
                className="px-6 py-2 rounded-full bg-[#C7E660] text-[#050907] font-semibold text-xs cursor-pointer"
              >
                Enter Portfolio
              </button>
            </div>
          )}

          {/* Play / Pause Overlay on hover */}
          <div
            onClick={togglePlay}
            className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
          >
            <div className="w-12 h-12 rounded-full bg-[#101612]/80 border border-[#A3CB20] flex items-center justify-center text-[#C7E660] shadow-[0_0_20px_rgba(163,203,32,0.3)]">
              {isPlaying ? <Pause size={20} /> : <Play size={20} className="ml-0.5" />}
            </div>
          </div>
        </div>
      </div>

      {/* Minimal Bottom Progress Line */}
      <div className="relative z-20 w-full px-4 sm:px-8 pb-6">
        <div className="max-w-5xl mx-auto">
          <div
            className="h-1 w-full bg-[#101612] border border-[#1F2C23]/60 rounded-full overflow-hidden cursor-pointer"
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const clickPos = (e.clientX - rect.left) / rect.width;
              if (videoRef.current) {
                videoRef.current.currentTime = clickPos * (videoRef.current.duration || 5);
              }
            }}
          >
            <div
              className="h-full bg-gradient-to-r from-[#A3CB20] via-[#C7E660] to-[#E2FE74] transition-all duration-100 ease-linear shadow-[0_0_10px_#C7E660]"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
