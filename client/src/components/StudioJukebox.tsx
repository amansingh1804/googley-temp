import React, { useEffect, useRef, useState } from "react";
import { Pause, Play, SkipBack, SkipForward, Volume2, VolumeX } from "lucide-react";
import DiscCascadeCarousel, { type DiscCascadeItem } from "@/components/ui/disc-cascade-carousel";

interface TrackItem extends DiscCascadeItem {
  artist: string;
  audioUrl: string;
}

const tracks: TrackItem[] = [
  {
    title: "Immigrant Song",
    artist: "Led Zeppelin",
    audioUrl:
      "https://ik.imagekit.io/7nsyhy1fv/vidssave.com%20Thor%20%20Ragnarok%20,%20Led%20Zeppelin%20-%20Immigrant%20Song,%204K%20IMAX%20&%20HQ%20Sound%20128KBPS.mp3",
    pattern: "sunburst",
    palette: ["#1b1d1f", "#d84b3c", "#f0c94c"],
    labelStyle: "block",
    credits: [
      { label: "Artist", value: "Led Zeppelin" },
      { label: "Side A", value: "01" },
      { label: "Vibe", value: "Thunder / IMAX HQ" },
    ],
    reviews: [
      { source: "Studio Deck", quote: "Pure kinetic opening energy" },
      { source: "Session Mix", quote: "Built for deep focus sprints" },
    ],
  },
  {
    title: "All The Stars",
    artist: "Kendrick Lamar",
    audioUrl:
      "https://ik.imagekit.io/7nsyhy1fv/Kendrick%20Lamar%20-%20All%20The%20Stars%20(From%20%C3%AF%C2%BC_Black%20Panther%C3%AF%C2%BC_%20The%20Album%C3%AF%C2%BC_).mp3",
    pattern: "eclipse",
    palette: ["#141414", "#e9e4da", "#c8a24a"],
    credits: [
      { label: "Artist", value: "Kendrick Lamar" },
      { label: "Side A", value: "02" },
      { label: "Vibe", value: "Widescreen Synth" },
    ],
    reviews: [
      { source: "Studio Deck", quote: "Luminous late-night groove" },
      { source: "Session Mix", quote: "Crisp drums and golden hooks" },
    ],
  },
  {
    title: "Sweet Dreams",
    artist: "Eurythmics",
    audioUrl:
      "https://ik.imagekit.io/7nsyhy1fv/Eurythmics,%20Annie%20Lennox,%20Dave%20Stewart%20-%20Sweet%20Dreams%20(Are%20Made%20Of%20This)%20(Official%20Video).m4a",
    pattern: "rings",
    palette: ["#1a1b26", "#B6F64A", "#e9e6df"],
    labelStyle: "block",
    credits: [
      { label: "Artist", value: ["Eurythmics", "Annie Lennox & Dave Stewart"] },
      { label: "Side B", value: "03" },
      { label: "Vibe", value: "Analog Synth Pulse" },
    ],
    reviews: [
      { source: "Studio Deck", quote: "Hypnotic synth bassline" },
      { source: "Session Mix", quote: "Classic electronic precision" },
    ],
  },
  {
    title: "Come & Get Your Love",
    artist: "Redbone",
    audioUrl:
      "https://ik.imagekit.io/7nsyhy1fv/Redbone%20-%20Come%20and%20Get%20Your%20Love%20(Single%20Edit%20-%20Audio).m4a",
    pattern: "horizon",
    palette: ["#2d3f7a", "#f08a5d", "#f4efe6"],
    credits: [
      { label: "Artist", value: "Redbone" },
      { label: "Side B", value: "04" },
      { label: "Vibe", value: "Warm Funk Rock" },
    ],
    reviews: [
      { source: "Studio Deck", quote: "Effortless sunlit groove" },
      { source: "Session Mix", quote: "Instant mood calibration" },
    ],
  },
  {
    title: "Bye Bye Bye",
    artist: "*NSYNC",
    audioUrl:
      "https://ik.imagekit.io/7nsyhy1fv/NSYNC%20-%20Bye%20Bye%20Bye.mp3",
    pattern: "stripes",
    palette: ["#16443f", "#d9e3df", "#f08a5d"],
    labelStyle: "block",
    credits: [
      { label: "Artist", value: "*NSYNC" },
      { label: "Side B", value: "05" },
      { label: "Vibe", value: "Y2K Pop Momentum" },
    ],
    reviews: [
      { source: "Studio Deck", quote: "High-tempo pop closer" },
      { source: "Session Mix", quote: "Zero friction, pure rhythm" },
    ],
  },
];

function formatTime(sec: number) {
  if (!Number.isFinite(sec) || sec < 0) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s < 10 ? "0" : ""}${s}`;
}

interface StudioJukeboxProps {
  soundEnabled?: boolean;
  isLight?: boolean;
}

const DEFAULT_TRACK_INDEX = 4; // *NSYNC - Bye Bye Bye
const DEFAULT_TRACK_START_SEC = 8;

export function StudioJukebox({ soundEnabled = true, isLight = false }: StudioJukeboxProps) {
  const [activeIndex, setActiveIndex] = useState(DEFAULT_TRACK_INDEX);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(DEFAULT_TRACK_START_SEC);
  const [duration, setDuration] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);
  const resumeOnTrackChangeRef = useRef(false);
  const soundEnabledRef = useRef(soundEnabled);
  const didMountTrackRef = useRef(false);
  const pendingSeekRef = useRef<number | null>(DEFAULT_TRACK_START_SEC);

  const activeTrack = tracks[activeIndex];

  const applyStartOffset = (audio: HTMLAudioElement, offsetSec: number) => {
    if (offsetSec <= 0) {
      pendingSeekRef.current = null;
      return;
    }
    if (audio.readyState >= 1) {
      const clamped = audio.duration ? Math.min(offsetSec, Math.max(0, audio.duration - 0.5)) : offsetSec;
      audio.currentTime = clamped;
      setCurrentTime(clamped);
      pendingSeekRef.current = null;
    } else {
      pendingSeekRef.current = offsetSec;
      setCurrentTime(offsetSec);
    }
  };

  useEffect(() => {
    const onOtherPlayerStart = (e: Event) => {
      const detail = (e as CustomEvent<string>).detail;
      if (detail && detail !== "jukebox") {
        audioRef.current?.pause();
        setIsPlaying(false);
      }
    };
    const onOpenJukebox = () => {
      const audio = audioRef.current;
      if (!audio) return;
      const targetTrack = tracks[DEFAULT_TRACK_INDEX];
      setActiveIndex(DEFAULT_TRACK_INDEX);
      if (audio.src !== targetTrack.audioUrl) {
        audio.src = targetTrack.audioUrl;
        audio.load();
      }
      applyStartOffset(audio, DEFAULT_TRACK_START_SEC);
      audio.muted = isMuted;
      window.dispatchEvent(new CustomEvent("googly:audio-play", { detail: "jukebox" }));
      audio.play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    };
    window.addEventListener("googly:audio-play", onOtherPlayerStart);
    window.addEventListener("googly:open-jukebox", onOpenJukebox);
    return () => {
      window.removeEventListener("googly:audio-play", onOtherPlayerStart);
      window.removeEventListener("googly:open-jukebox", onOpenJukebox);
    };
  }, [isMuted]);

  useEffect(() => {
    soundEnabledRef.current = soundEnabled;
    const audio = audioRef.current;
    if (!audio) return;
    if (!soundEnabled) {
      audio.pause();
      setIsPlaying(false);
    }
  }, [soundEnabled]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = isMuted || !soundEnabled;
  }, [isMuted, soundEnabled]);

  const playCurrent = () => {
    const audio = audioRef.current;
    if (!audio || !soundEnabledRef.current) return;
    if (activeIndex === DEFAULT_TRACK_INDEX && audio.currentTime < DEFAULT_TRACK_START_SEC) {
      applyStartOffset(audio, DEFAULT_TRACK_START_SEC);
    }
    window.dispatchEvent(new CustomEvent("googly:audio-play", { detail: "jukebox" }));
    audio.play()
      .then(() => setIsPlaying(true))
      .catch(() => setIsPlaying(false));
  };

  useEffect(() => {
    if (!didMountTrackRef.current) {
      didMountTrackRef.current = true;
      return;
    }
    const audio = audioRef.current;
    if (!audio) return;
    const nextUrl = tracks[activeIndex].audioUrl;
    const startOffset = activeIndex === DEFAULT_TRACK_INDEX ? DEFAULT_TRACK_START_SEC : 0;
    if (audio.src !== nextUrl) {
      audio.src = nextUrl;
      audio.load();
    }
    applyStartOffset(audio, startOffset);
    if (resumeOnTrackChangeRef.current && soundEnabledRef.current) {
      resumeOnTrackChangeRef.current = false;
      window.dispatchEvent(new CustomEvent("googly:audio-play", { detail: "jukebox" }));
      audio.play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  }, [activeIndex]);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      playCurrent();
    }
  };

  const handleIndexChange = (nextIndex: number) => {
    if (nextIndex === activeIndex) return;
    resumeOnTrackChangeRef.current = isPlaying;
    setActiveIndex(nextIndex);
    setCurrentTime(0);
    setDuration(0);
  };

  const stepTrack = (delta: number) => {
    const next = (activeIndex + delta + tracks.length) % tracks.length;
    handleIndexChange(next);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const audio = audioRef.current;
    if (!audio) return;
    const nextTime = Number(e.target.value);
    audio.currentTime = nextTime;
    setCurrentTime(nextTime);
  };

  return (
    <section id="jukebox" className="border-t border-[var(--line)] bg-[var(--surface)]">
      <div className="section-grid py-10 md:py-14 border-b border-[var(--line)]">
        <div className="mono section-index">007 / STUDIO JUKEBOX</div>
        <div className="col-span-1 md:col-span-2 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl md:text-5xl font-medium tracking-tight leading-[0.98]">
              After-Hours <em>Rotation.</em>
            </h2>
            <p className="text-sm text-[var(--muted)] mt-2 max-w-xl">
              Drag the discs, press any record to play or pause, and dial in the soundtrack while you explore.
            </p>
          </div>
          <div className="mono text-[10px] uppercase tracking-[0.18em] text-[var(--acid)]">
            [{isPlaying ? `NOW PLAYING: ${activeTrack.title.toUpperCase()}` : "READY / CLICK DISC OR PLAY"}]
          </div>
        </div>
      </div>

      <DiscCascadeCarousel
        items={tracks}
        height="clamp(500px, 72svh, 680px)"
        discSize="clamp(165px, min(42vmin, 32vw), 360px)"
        brand="googly/fm"
        nav={[{ label: "Rotation" }, { label: "05 Tracks" }]}
        indexLabel="Tracklist"
        index={activeIndex}
        defaultIndex={DEFAULT_TRACK_INDEX}
        loop
        spin={isPlaying ? 10 : 28}
        background={
          isLight
            ? "radial-gradient(120% 90% at 50% 40%, #f5f2eb, #e8e3d9)"
            : "radial-gradient(120% 90% at 50% 40%, #1b1c1f, #0d0d0e)"
        }
        color={isLight ? "#141413" : "#ecebe7"}
        fontHref="https://fonts.googleapis.com/css2?family=Instrument+Serif&family=Inter:wght@400;600;800&family=Oswald:wght@600;700&display=swap"
        hint="Drag · Click disc to play · ← →"
        ariaLabel="Googly Studio Music Player"
        onIndexChange={handleIndexChange}
        onSelect={togglePlay}
      />

      {/* Audio transport bar */}
      <div className="border-t border-[var(--line)] bg-[var(--ground)] px-4 sm:px-8 py-4">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-start">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => stepTrack(-1)}
                aria-label="Previous track"
                className="w-8 h-8 grid place-items-center border border-[var(--line)] hover:border-[var(--acid)] hover:text-[var(--acid)] transition-colors cursor-pointer"
              >
                <SkipBack size={14} />
              </button>
              <button
                type="button"
                onClick={togglePlay}
                aria-label={isPlaying ? "Pause track" : "Play track"}
                className="w-9 h-9 grid place-items-center bg-[var(--acid)] text-black font-bold hover:brightness-110 transition cursor-pointer"
              >
                {isPlaying ? <Pause size={15} /> : <Play size={15} className="ml-0.5" />}
              </button>
              <button
                type="button"
                onClick={() => stepTrack(1)}
                aria-label="Next track"
                className="w-8 h-8 grid place-items-center border border-[var(--line)] hover:border-[var(--acid)] hover:text-[var(--acid)] transition-colors cursor-pointer"
              >
                <SkipForward size={14} />
              </button>
            </div>
            <div className="min-w-0">
              <div className="text-sm font-medium text-[var(--ink)] truncate">{activeTrack.title}</div>
              <div className="mono text-[10px] text-[var(--muted)] uppercase tracking-wider truncate">
                {activeTrack.artist}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full sm:flex-1 sm:max-w-md">
            <span className="mono text-[10px] text-[var(--muted)] tabular-nums w-9 text-right">
              {formatTime(currentTime)}
            </span>
            <input
              type="range"
              min={0}
              max={duration || 100}
              value={Math.min(currentTime, duration || 100)}
              onChange={handleSeek}
              aria-label="Seek audio position"
              className="w-full accent-[var(--acid)] cursor-pointer h-1"
            />
            <span className="mono text-[10px] text-[var(--muted)] tabular-nums w-9">
              {formatTime(duration)}
            </span>
            <button
              type="button"
              onClick={() => setIsMuted((m) => !m)}
              aria-label={isMuted ? "Unmute jukebox" : "Mute jukebox"}
              className="w-8 h-8 grid place-items-center border border-[var(--line)] hover:border-[var(--acid)] text-[var(--muted)] hover:text-[var(--ink)] transition-colors cursor-pointer shrink-0"
            >
              {isMuted || !soundEnabled ? <VolumeX size={14} /> : <Volume2 size={14} />}
            </button>
          </div>
        </div>
      </div>

      <audio
        ref={audioRef}
        src={activeTrack.audioUrl}
        preload="auto"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => {
          const audio = e.currentTarget;
          setDuration(audio.duration);
          if (pendingSeekRef.current !== null && pendingSeekRef.current > 0) {
            const target = Math.min(pendingSeekRef.current, Math.max(0, audio.duration - 0.5));
            audio.currentTime = target;
            setCurrentTime(target);
            pendingSeekRef.current = null;
          }
        }}
        onEnded={() => {
          resumeOnTrackChangeRef.current = true;
          setActiveIndex((prev) => (prev + 1) % tracks.length);
          setCurrentTime(0);
        }}
      />
    </section>
  );
}
