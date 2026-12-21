import React, { useEffect, useRef, useState } from "react";

interface TurntableProps {
  soundEnabled?: boolean;
  waitForEntry?: boolean;
}

export function Turntable({ soundEnabled = true, waitForEntry = false }: TurntableProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const platterRef = useRef<HTMLDivElement>(null);
  const tonearmGroupRef = useRef<SVGGElement>(null);
  const startStopRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const pitchHandleRef = useRef<HTMLDivElement>(null);
  const pitchTrackRef = useRef<HTMLDivElement>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);
  const soundEnabledRef = useRef(soundEnabled);
  const playingRef = useRef(false);
  const autoplayBlockedRef = useRef(false);

  useEffect(() => {
    soundEnabledRef.current = soundEnabled;
    const track = audioRef.current;
    if (!track) return;
    if (!soundEnabled) {
      track.pause();
    } else if (playingRef.current) {
      track.play().then(() => {
        autoplayBlockedRef.current = false;
        setAutoplayBlocked(false);
      }).catch(() => {});
    }
  }, [soundEnabled]);

  useEffect(() => {
    const platter = platterRef.current;
    const tonearmGroup = tonearmGroupRef.current;
    const startStop = startStopRef.current;
    const track = audioRef.current;
    const pitchTrack = pitchTrackRef.current;
    const pitchHandle = pitchHandleRef.current;

    if (!platter || !tonearmGroup || !startStop || !track || !pitchTrack || !pitchHandle) return;

    let playing = false;
    let needleDown = false;
    let dragging = false;
    let lastAngle = 0;
    let currentRotation = 0;
    let pitchDragging = false;

    // Web Audio Synthesizer
    let ctx: AudioContext | null = null;
    let hoverNodes: {
      master: GainNode;
      kickOsc: OscillatorNode;
      noise: AudioBufferSourceNode;
      padOsc: OscillatorNode;
      lfo: OscillatorNode;
      interval: ReturnType<typeof setInterval>;
    } | null = null;

    function getCtx() {
      if (!ctx) {
        const AudioContextConst =
          window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        ctx = new AudioContextConst();
      }
      if (ctx.state === "suspended") {
        ctx.resume();
      }
      return ctx;
    }

    function startHoverLoop() {
      if (!soundEnabledRef.current) return;
      try {
        const c = getCtx();
        if (hoverNodes) return;

        const master = c.createGain();
        master.gain.value = 0;
        master.connect(c.destination);
        master.gain.linearRampToValueAtTime(0.12, c.currentTime + 0.4);

        const kickOsc = c.createOscillator();
        kickOsc.type = "sine";
        const kickGain = c.createGain();
        kickGain.gain.value = 0;
        kickOsc.connect(kickGain).connect(master);
        kickOsc.frequency.setValueAtTime(120, c.currentTime);
        kickOsc.start();

        const bufferSize = 2 * c.sampleRate;
        const noiseBuffer = c.createBuffer(1, bufferSize, c.sampleRate);
        const output = noiseBuffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) output[i] = Math.random() * 2 - 1;
        const noise = c.createBufferSource();
        noise.buffer = noiseBuffer;
        noise.loop = true;
        const noiseFilter = c.createBiquadFilter();
        noiseFilter.type = "bandpass";
        noiseFilter.frequency.value = 1200;
        noiseFilter.Q.value = 0.8;
        const noiseGain = c.createGain();
        noiseGain.gain.value = 0.04;
        noise.connect(noiseFilter).connect(noiseGain).connect(master);
        noise.start();

        const padOsc = c.createOscillator();
        padOsc.type = "sawtooth";
        padOsc.frequency.value = 220;
        const padFilter = c.createBiquadFilter();
        padFilter.type = "lowpass";
        padFilter.frequency.value = 500;
        const padGain = c.createGain();
        padGain.gain.value = 0.04;
        padOsc.connect(padFilter).connect(padGain).connect(master);
        padOsc.start();

        const lfo = c.createOscillator();
        lfo.frequency.value = 0.5;
        const lfoGain = c.createGain();
        lfoGain.gain.value = 300;
        lfo.connect(lfoGain).connect(padFilter.frequency);
        lfo.start();

        const interval = setInterval(() => {
          const t = c.currentTime;
          kickGain.gain.cancelScheduledValues(t);
          kickGain.gain.setValueAtTime(0.4, t);
          kickGain.gain.exponentialRampToValueAtTime(0.001, t + 0.28);
          kickOsc.frequency.setValueAtTime(140, t);
          kickOsc.frequency.exponentialRampToValueAtTime(45, t + 0.28);
        }, 450);

        hoverNodes = { master, kickOsc, noise, padOsc, lfo, interval };
      } catch {
        // Audio context fallback
      }
    }

    function stopHoverLoop() {
      if (!hoverNodes) return;
      try {
        const c = getCtx();
        const { master, kickOsc, noise, padOsc, lfo, interval } = hoverNodes;
        clearInterval(interval);
        master.gain.cancelScheduledValues(c.currentTime);
        master.gain.setValueAtTime(master.gain.value, c.currentTime);
        master.gain.linearRampToValueAtTime(0, c.currentTime + 0.3);
        setTimeout(() => {
          try {
            kickOsc.stop();
            noise.stop();
            padOsc.stop();
            lfo.stop();
          } catch {
            // ignore
          }
        }, 350);
      } catch {
        // ignore
      }
      hoverNodes = null;
    }

    function scratchBlip(rate: number) {
      if (!soundEnabledRef.current) return;
      try {
        const c = getCtx();
        const osc = c.createOscillator();
        osc.type = "sawtooth";
        const g = c.createGain();
        g.gain.value = 0.001;
        osc.connect(g).connect(c.destination);
        const t = c.currentTime;
        const freq = 200 + Math.min(Math.abs(rate) * 40, 800);
        osc.frequency.setValueAtTime(freq, t);
        g.gain.setValueAtTime(0.001, t);
        g.gain.linearRampToValueAtTime(0.1, t + 0.02);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.12);
        osc.start(t);
        osc.stop(t + 0.13);
      } catch {
        // ignore
      }
    }

    function angleFromEvent(e: MouseEvent | TouchEvent) {
      if (!platter) return 0;
      const rect = platter.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const clientX = "touches" in e && e.touches[0] ? e.touches[0].clientX : (e as MouseEvent).clientX;
      const clientY = "touches" in e && e.touches[0] ? e.touches[0].clientY : (e as MouseEvent).clientY;
      const x = clientX - cx;
      const y = clientY - cy;
      return (Math.atan2(y, x) * 180) / Math.PI;
    }

    function onDown(e: MouseEvent | TouchEvent) {
      dragging = true;
      platter?.classList.remove("spin");
      platter?.classList.add("dragging");
      lastAngle = angleFromEvent(e);
      if (needleDown && !track?.paused) track?.pause();
      if (e.cancelable) e.preventDefault();
    }

    function onMove(e: MouseEvent | TouchEvent) {
      if (!dragging || !platter) return;
      const angle = angleFromEvent(e);
      let delta = angle - lastAngle;
      if (delta > 180) delta -= 360;
      if (delta < -180) delta += 360;
      currentRotation += delta;
      platter.style.transform = `rotate(${currentRotation}deg)`;
      lastAngle = angle;
      if (Math.abs(delta) > 0.5) {
        scratchBlip(delta);
      }
    }

    function onUp() {
      if (!dragging) return;
      dragging = false;
      platter?.classList.remove("dragging");
      if (needleDown) {
        platter?.classList.add("spin");
        if (playing && soundEnabledRef.current) tryPlayTrack();
      }
    }

    function clearUnlockListeners() {
      window.removeEventListener("pointerdown", unlockAudio, true);
      window.removeEventListener("click", unlockAudio, true);
      window.removeEventListener("touchend", unlockAudio, true);
      window.removeEventListener("keydown", unlockAudio, true);
    }

    function tryPlayTrack() {
      if (!track || !soundEnabledRef.current) return;
      if (!track.paused) {
        autoplayBlockedRef.current = false;
        setAutoplayBlocked(false);
        clearUnlockListeners();
        return;
      }
      window.dispatchEvent(new CustomEvent("googly:audio-play", { detail: "turntable" }));
      track.play()
        .then(() => {
          autoplayBlockedRef.current = false;
          setAutoplayBlocked(false);
          clearUnlockListeners();
        })
        .catch(() => {
          if (playing && soundEnabledRef.current) {
            autoplayBlockedRef.current = true;
            setAutoplayBlocked(true);
            window.addEventListener("pointerdown", unlockAudio, { capture: true });
            window.addEventListener("click", unlockAudio, { capture: true });
            window.addEventListener("touchend", unlockAudio, { capture: true });
            window.addEventListener("keydown", unlockAudio, { capture: true });
          }
        });
    }

    function unlockAudio(e: Event) {
      if (!playing || !soundEnabledRef.current) {
        clearUnlockListeners();
        return;
      }
      const target = e.target as Element | null;
      if (
        target &&
        (startStop?.contains(target) ||
          tonearmGroup?.contains(target) ||
          target.closest(".googly-fm-btn, #jukebox"))
      ) {
        return;
      }
      tryPlayTrack();
    }

    function togglePlay() {
      if (playing && autoplayBlockedRef.current && soundEnabledRef.current) {
        tryPlayTrack();
        return;
      }

      playing = !playing;
      playingRef.current = playing;
      setIsPlaying(playing);
      startStop?.classList.toggle("on", playing);
      tonearmGroup?.classList.toggle("playing", playing);

      if (playing) {
        needleDown = false;
      } else {
        needleDown = false;
        autoplayBlockedRef.current = false;
        setAutoplayBlocked(false);
        clearUnlockListeners();
        platter?.classList.remove("spin");
        track?.pause();
      }
    }

    const onTransitionEnd = (e: TransitionEvent) => {
      if (e.propertyName !== "transform") return;
      if (playing) {
        needleDown = true;
        if (!dragging) {
          platter?.classList.add("spin");
          if (soundEnabledRef.current) tryPlayTrack();
        }
      }
    };

    const onOtherPlayerStart = (e: Event) => {
      const detail = (e as CustomEvent<string>).detail;
      if (detail && detail !== "turntable" && playing) {
        playing = false;
        playingRef.current = false;
        needleDown = false;
        autoplayBlockedRef.current = false;
        setIsPlaying(false);
        setAutoplayBlocked(false);
        clearUnlockListeners();
        startStop.classList.remove("on");
        tonearmGroup.classList.remove("playing");
        platter.classList.remove("spin");
        track.pause();
      }
    };
    window.addEventListener("googly:audio-play", onOtherPlayerStart);

    let armRaf = 0;
    const engageAndPlay = () => {
      playing = true;
      playingRef.current = true;
      needleDown = true;
      setIsPlaying(true);
      startStop.classList.add("on");
      platter.classList.add("spin");
      armRaf = requestAnimationFrame(() => {
        tonearmGroup.classList.add("playing");
      });
      if (soundEnabledRef.current) {
        tryPlayTrack();
      }
    };

    const onEnterStudio = () => {
      soundEnabledRef.current = true;
      engageAndPlay();
    };
    window.addEventListener("googly:enter-studio", onEnterStudio);

    if (!waitForEntry) {
      engageAndPlay();
    }

    // Attach listeners
    platter.addEventListener("mousedown", onDown);
    const handleWindowMouseMove = (e: MouseEvent) => onMove(e);
    const handleWindowMouseUp = () => onUp();
    window.addEventListener("mousemove", handleWindowMouseMove);
    window.addEventListener("mouseup", handleWindowMouseUp);

    platter.addEventListener("touchstart", onDown, { passive: false });
    const handleWindowTouchMove = (e: TouchEvent) => onMove(e);
    const handleWindowTouchEnd = () => onUp();
    window.addEventListener("touchmove", handleWindowTouchMove, { passive: false });
    window.addEventListener("touchend", handleWindowTouchEnd);

    startStop.addEventListener("click", togglePlay);
    tonearmGroup.addEventListener("click", togglePlay);
    tonearmGroup.addEventListener("transitionend", onTransitionEnd);

    platter.addEventListener("mouseenter", startHoverLoop);
    platter.addEventListener("mouseleave", stopHoverLoop);
    platter.addEventListener("touchstart", startHoverLoop, { passive: true });

    // Pitch handle logic
    const BASE_SPIN_DURATION = 2.6;
    const onPitchMouseDown = (e: MouseEvent | TouchEvent) => {
      pitchDragging = true;
      if (e.cancelable) e.preventDefault();
    };
    const onPitchMouseUp = () => {
      pitchDragging = false;
    };
    const onPitchMouseMove = (e: MouseEvent | TouchEvent) => {
      if (!pitchDragging || !pitchTrack || !pitchHandle || !track || !platter) return;
      const rect = pitchTrack.getBoundingClientRect();
      const clientY = "touches" in e && e.touches[0] ? e.touches[0].clientY : (e as MouseEvent).clientY;
      let pct = (clientY - rect.top) / rect.height;
      pct = Math.min(Math.max(pct, 0), 1);
      pitchHandle.style.top = pct * 91 + "%";
      const rate = 1.33 - pct * (1.33 - 0.55);
      track.playbackRate = rate;
      platter.style.animationDuration = BASE_SPIN_DURATION / rate + "s";
    };

    const handlePitchMouseMove = (e: MouseEvent) => onPitchMouseMove(e);
    const handlePitchTouchMove = (e: TouchEvent) => onPitchMouseMove(e);

    pitchHandle.addEventListener("mousedown", onPitchMouseDown);
    pitchHandle.addEventListener("touchstart", onPitchMouseDown, { passive: false });
    window.addEventListener("mouseup", onPitchMouseUp);
    window.addEventListener("touchend", onPitchMouseUp);
    window.addEventListener("mousemove", handlePitchMouseMove);
    window.addEventListener("touchmove", handlePitchTouchMove, { passive: false });

    return () => {
      window.removeEventListener("googly:enter-studio", onEnterStudio);
      window.removeEventListener("googly:audio-play", onOtherPlayerStart);
      cancelAnimationFrame(armRaf);
      clearUnlockListeners();
      track.pause();
      platter.removeEventListener("mousedown", onDown);
      window.removeEventListener("mousemove", handleWindowMouseMove);
      window.removeEventListener("mouseup", handleWindowMouseUp);

      platter.removeEventListener("touchstart", onDown);
      window.removeEventListener("touchmove", handleWindowTouchMove);
      window.removeEventListener("touchend", handleWindowTouchEnd);

      startStop.removeEventListener("click", togglePlay);
      tonearmGroup.removeEventListener("click", togglePlay);
      tonearmGroup.removeEventListener("transitionend", onTransitionEnd);

      platter.removeEventListener("mouseenter", startHoverLoop);
      platter.removeEventListener("mouseleave", stopHoverLoop);
      platter.removeEventListener("touchstart", startHoverLoop);

      pitchHandle.removeEventListener("mousedown", onPitchMouseDown);
      pitchHandle.removeEventListener("touchstart", onPitchMouseDown);
      window.removeEventListener("mouseup", onPitchMouseUp);
      window.removeEventListener("touchend", onPitchMouseUp);
      window.removeEventListener("mousemove", handlePitchMouseMove);
      window.removeEventListener("touchmove", handlePitchTouchMove);

      stopHoverLoop();
    };
  }, []);

  return (
    <div ref={containerRef} className="turntable-wrapper w-full max-w-[340px] my-auto self-center">
      <style>{`
        .tt-stage {
          position: relative;
          width: 100%;
          aspect-ratio: 528 / 415;
          filter: drop-shadow(0 16px 36px rgba(0,0,0,.6));
        }
        .tt-deck {
          position: absolute;
          inset: 0;
          border-radius: 12px;
          background: linear-gradient(155deg, rgba(182,246,74,0.08) 0%, var(--surface-2, #242422) 32%, var(--ground, #111110) 100%);
          box-shadow:
            inset 0 0 0 1px rgba(182,246,74,.25),
            inset 0 20px 50px rgba(255,255,255,.04),
            inset 0 -20px 50px rgba(0,0,0,.8);
          overflow: hidden;
        }

        .tt-pulley {
          position: absolute;
          left: 3.5%; top: 3.5%;
          width: 7%;
          aspect-ratio: 1/1;
          border-radius: 50%;
          background:
            repeating-conic-gradient(rgba(0,0,0,.45) 0deg 4deg, rgba(255,255,255,.1) 4deg 8deg),
            radial-gradient(circle at 40% 35%, var(--acid, #B6F64A), var(--surface-2, #242422) 60%, var(--ground, #111110) 100%);
          box-shadow: inset 0 0 0 1.5px rgba(0,0,0,.6), inset 0 2px 3px rgba(255,255,255,.2), 0 2px 4px rgba(0,0,0,.5);
        }
        .tt-pulley::after {
          content: "";
          position: absolute; left: 50%; top: 50%;
          width: 24%; height: 24%;
          background: radial-gradient(circle at 35% 30%, #444, #000);
          border-radius: 50%;
          transform: translate(-50%, -50%);
          box-shadow: 0 0 0 1px rgba(255,255,255,.2);
        }

        .tt-platter-wrap {
          position: absolute;
          left: 4%; top: 8%;
          height: 78%;
          aspect-ratio: 1/1;
        }
        .tt-platter-ring {
          position: absolute; inset: 0;
          border-radius: 50%;
          background:
            repeating-conic-gradient(from 0deg, rgba(0,0,0,.35) 0deg 1deg, rgba(182,246,74,.2) 1deg 2.4deg, transparent 2.4deg 3.2deg),
            radial-gradient(circle at 38% 28%, rgba(182,246,74,0.25), var(--surface-2, #242422) 55%, var(--ground, #111110) 100%);
          box-shadow:
            inset 0 0 0 2px rgba(182,246,74,.3),
            inset 0 0 20px rgba(0,0,0,.6),
            0 0 0 3px rgba(0,0,0,.3);
        }
        .tt-platter {
          position: absolute;
          left: 6.5%; top: 6.5%; width: 87%; height: 87%;
          border-radius: 50%;
          background: radial-gradient(circle at 45% 40%, #1c1c1a 0%, #0d0d0c 60%, #050505 100%);
          box-shadow:
            inset 0 0 30px rgba(0,0,0,.9),
            inset 0 0 4px rgba(255,255,255,.1);
          cursor: grab;
          transition: transform .05s linear;
          user-select: none;
        }
        .tt-platter:active { cursor: grabbing; }
        .tt-platter.spin { animation: tt-spin 2.6s linear infinite; }
        .tt-platter.dragging { animation: none; }
        @keyframes tt-spin { to { transform: rotate(360deg); } }

        .tt-grooves {
          position: absolute; inset: 0; border-radius: 50%;
          background:
            repeating-radial-gradient(circle at 50% 50%,
              rgba(255,255,255,.06) 0px, rgba(255,255,255,.06) 1px,
              transparent 1px, transparent 4px);
          pointer-events: none;
        }

        .tt-label {
          position: absolute;
          left: 50%; top: 50%;
          width: 44%; height: 44%;
          transform: translate(-50%, -50%);
          border-radius: 50%;
          background: transparent;
          display: flex; align-items: center; justify-content: center;
          pointer-events: none;
        }
        .tt-label svg { width: 100%; height: 100%; }
        .tt-label-text {
          font-family: 'DM Mono', monospace, sans-serif;
          font-weight: 700;
          letter-spacing: 2px;
        }
        .tt-txt-white { fill: var(--ink, #f5ede4); }
        .tt-txt-acid { fill: var(--acid, #B6F64A); }

        .tt-spindle {
          position: absolute; left: 50%; top: 50%;
          width: 2.8%; height: 2.8%;
          background: radial-gradient(circle at 35% 30%, #fff, #888 60%, #333);
          border-radius: 50%;
          transform: translate(-50%, -50%);
          box-shadow: 0 0 5px rgba(0,0,0,.7);
          pointer-events: none;
        }

        .tt-startstop {
          position: absolute; left: 3%; bottom: 5.5%;
          width: 12%; aspect-ratio: 1/1;
          background: linear-gradient(160deg, var(--surface-2, #2a2a26), var(--ground, #141412));
          border-radius: 6px;
          border: 1px solid rgba(182, 246, 74, 0.25);
          box-shadow: inset 0 0 0 1px rgba(255,255,255,.08), 0 4px 8px rgba(0,0,0,.6);
          cursor: pointer;
          display: flex; align-items: center; justify-content: center;
          color: var(--ink, #f5ede4); font-family: 'DM Mono', monospace; font-size: .52em; font-weight: 700; letter-spacing: 0.5px;
          user-select: none;
          transition: transform .1s, border-color .2s;
          text-align: center;
          line-height: 1.15;
          z-index: 6;
        }
        .tt-startstop:hover { border-color: var(--acid, #B6F64A); filter: brightness(1.2); }
        .tt-startstop:active { transform: scale(.94); }
        .tt-startstop .tt-led {
          position: absolute; top: 8%; left: 50%; transform: translateX(-50%);
          width: 10%; height: 10%; border-radius: 50%;
          background: #333; box-shadow: 0 0 3px rgba(0,0,0,.6);
          transition: background .2s, box-shadow .2s;
        }
        .tt-startstop.on .tt-led {
          background: var(--acid, #B6F64A); box-shadow: 0 0 8px var(--acid, #B6F64A), 0 0 14px var(--acid, #B6F64A);
        }

        .tt-light-strip {
          position: absolute; left: 16.5%; bottom: 9%;
          width: 10%; height: 2.2%;
          border-radius: 2px;
          background: linear-gradient(90deg, #141412, #2a2a26);
          border: 1px solid rgba(182, 246, 74, 0.2);
          overflow: hidden;
        }
        .tt-light-strip::after {
          content: "";
          position: absolute; inset: 0;
          background: linear-gradient(90deg, transparent, rgba(182, 246, 74, 0.6), transparent);
          width: 40%;
          animation: tt-shimmer 2.4s linear infinite;
        }
        @keyframes tt-shimmer {
          0% { transform: translateX(-120%); }
          100% { transform: translateX(340%); }
        }

        .tt-h-strip {
          position: absolute; right: 6%; bottom: 5%;
          width: 16%; height: 2.6%;
          border-radius: 3px;
          background: linear-gradient(180deg, var(--surface-2, #333), var(--ground, #111));
          border: 1px solid rgba(255,255,255,.1);
          box-shadow: inset 0 0 0 1px rgba(0,0,0,.5), 0 2px 3px rgba(0,0,0,.5);
        }

        .tt-pitch-block {
          position: absolute; right: 5.5%; top: 28%; bottom: 22%;
          width: 11%;
          display: flex; flex-direction: column; align-items: center;
        }
        .tt-pitch-readout {
          flex: 0 0 auto;
          color: var(--muted, #888);
          font-family: 'DM Mono', monospace;
          font-size: .42em;
          letter-spacing: .5px;
          display: flex; justify-content: space-between; width: 80%;
          margin-bottom: 4px;
        }
        .tt-pitch-label {
          flex: 0 0 auto;
          color: var(--acid, #B6F64A);
          font-family: 'DM Mono', monospace;
          font-size: .42em;
          letter-spacing: 1px;
          text-align: center;
          margin-bottom: 4px;
          font-weight: 700;
        }
        .tt-pitch {
          position: relative;
          flex: 1 1 auto;
          width: 24%;
          min-height: 0;
          background: linear-gradient(90deg, rgba(0,0,0,.6), rgba(0,0,0,.2));
          border-radius: 4px;
          border: 1px solid rgba(255,255,255,.08);
          box-shadow: inset 0 0 6px rgba(0,0,0,.8);
        }
        .tt-pitch-handle {
          position: absolute; left: 50%; top: 40%;
          width: 180%; height: 9%;
          transform: translateX(-50%);
          background: linear-gradient(180deg, var(--surface-2, #444), var(--ground, #111));
          border: 1px solid var(--acid, #B6F64A);
          border-radius: 3px;
          box-shadow: 0 2px 4px rgba(0,0,0,.6);
          cursor: grab;
        }

        .tt-tonearm-svg {
          position: absolute; inset: 0;
          width: 100%; height: 100%;
          pointer-events: none;
          z-index: 5;
        }
        .tt-tonearm-group {
          transform-origin: 400px 45px;
          transform: rotate(-38deg);
          transition: transform .6s cubic-bezier(.2,.8,.2,1);
          cursor: pointer;
          pointer-events: auto;
        }
        .tt-tonearm-group.playing {
          transform: rotate(0deg);
        }
        .tt-headshell { pointer-events: auto; }
        .tt-cable { pointer-events: auto; }
        .tt-pivot-outer { fill: url(#ttPivotGrad); stroke: rgba(0,0,0,.5); stroke-width: 2; }
        .tt-pivot-inner { fill: var(--acid, #B6F64A); }
        .tt-pivot-hit { fill: transparent; pointer-events: auto; cursor: pointer; }
        .tt-cable {
          fill: none;
          stroke: var(--acid, #B6F64A);
          stroke-width: 10;
          stroke-linecap: round;
          filter: drop-shadow(0 3px 6px rgba(182,246,74,.4));
          pointer-events: none;
        }
        .tt-cable-hit {
          fill: none;
          stroke: transparent;
          stroke-width: 44;
          stroke-linecap: round;
          pointer-events: auto;
          cursor: pointer;
        }
        .tt-headshell {
          fill: url(#ttShellGrad);
          stroke: rgba(182,246,74,.4);
          stroke-width: 1.5;
        }

        .tt-brand {
          position: absolute; left: 12%; top: 3.5%;
          color: var(--muted, #888);
          font-family: 'DM Mono', monospace;
          font-size: .42em;
          letter-spacing: 2.5px;
          font-weight: 700;
        }
      `}</style>

      <div className="tt-stage">
        <div className="tt-deck">
          <div className="tt-pulley" />
          <div className="tt-brand">GOOGLY<sup>®</sup> AUDIO DECK</div>

          <div className="tt-platter-wrap">
            <div className="tt-platter-ring" />
            <div className="tt-platter" ref={platterRef}>
              <div className="tt-grooves" />
              <div className="tt-label">
                <svg viewBox="0 0 200 200">
                  <defs>
                    <path id="circlePath" d="M 100,100 m -68,0 a 68,68 0 1,1 136,0 a 68,68 0 1,1 -136,0" />
                  </defs>
                  <text className="tt-label-text" fontSize="16">
                    <textPath href="#circlePath" startOffset="2%">
                      <tspan className="tt-txt-white">GOOGLY </tspan>
                      <tspan className="tt-txt-acid">STUDIO</tspan>
                      <tspan className="tt-txt-white"> &#8226; AUDIO </tspan>
                      <tspan className="tt-txt-acid">ENGINEERING</tspan>
                      <tspan className="tt-txt-white"> &#8226; </tspan>
                    </textPath>
                  </text>
                </svg>
              </div>
              <div className="tt-spindle" />
            </div>
          </div>

          <svg className="tt-tonearm-svg" viewBox="0 0 528 415" preserveAspectRatio="none">
            <defs>
              <radialGradient id="ttPivotGrad" cx="35%" cy="30%" r="75%">
                <stop offset="0%" stopColor="#888" />
                <stop offset="60%" stopColor="#333" />
                <stop offset="100%" stopColor="#111" />
              </radialGradient>
              <linearGradient id="ttShellGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#B6F64A" />
                <stop offset="100%" stopColor="#222" />
              </linearGradient>
            </defs>
            <g className="tt-tonearm-group" ref={tonearmGroupRef}>
              <path className="tt-cable-hit" d="M 400,55 C 378,105 398,165 358,210 C 328,244 288,264 250,282" />
              <path className="tt-cable" d="M 400,55 C 378,105 398,165 358,210 C 328,244 288,264 250,282" />
              <rect className="tt-headshell" x="216" y="275" width="50" height="19" rx="3" transform="rotate(28 241 285)" />
              <circle className="tt-pivot-hit" cx="400" cy="45" r="40" />
              <circle className="tt-pivot-outer" cx="400" cy="45" r="24" />
              <circle className="tt-pivot-inner" cx="400" cy="45" r="8" />
            </g>
          </svg>

          <div className="tt-pitch-block">
            <div className="tt-pitch-label">TEMPO</div>
            <div className="tt-pitch-readout">
              <span>+33%</span>
              <span>&#8722;45%</span>
            </div>
            <div className="tt-pitch" ref={pitchTrackRef}>
              <div className="tt-pitch-handle" ref={pitchHandleRef} />
            </div>
          </div>

          <div className="tt-startstop" ref={startStopRef}>
            <div className="tt-led" />
            START<br />STOP
          </div>
          <div className="tt-light-strip" />
          <div className="tt-h-strip" />
        </div>
        <audio ref={audioRef} src="/back-in-black.m4a" preload="auto" loop />
      </div>
      <div className="text-center font-mono text-[10px] tracking-[0.2em] uppercase text-[var(--muted)] mt-2">
        {isPlaying
          ? autoplayBlocked
            ? "CLICK ANYWHERE TO ENABLE SOUNDTRACK"
            : "PLAYING / BACK IN BLACK"
          : "CLICK ARM OR START BUTTON TO PLAY SOUNDTRACK"}
      </div>
    </div>
  );
}
