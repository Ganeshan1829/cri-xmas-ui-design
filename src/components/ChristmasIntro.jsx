import { useEffect, useState } from "react";
import "../styles/ChristmasIntro.css";

const FLAKE_COUNT = 25;

function shouldShow() {
  if (typeof window === "undefined") return false;
  return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export default function ChristmasIntro() {
  const [show] = useState(shouldShow);
  const [started, setStarted] = useState(false);
  const [usePoster, setUsePoster] = useState(false);

  useEffect(() => {
    if (!show || started) return undefined;
    const fallbackTimer = setTimeout(() => {
      setUsePoster(true);
      setStarted(true);
    }, 1500);
    return () => clearTimeout(fallbackTimer);
  }, [show, started]);

  if (!show) return null;

  return (
    <div className={`xi${started ? " is-active" : ""}`} aria-hidden="true">
      {/* ~25 small gold snowflakes falling slowly behind the video */}
      <div className="xi-snowflakes">
        {Array.from({ length: FLAKE_COUNT }, (_, i) => (
          <i
            key={i}
            className="xi-flake"
            style={{
              left: `${(i * 41 + 7) % 98}%`,
              width: `${4 + (i % 3) * 1.5}px`,
              height: `${4 + (i % 3) * 1.5}px`,
              animationDuration: `${6 + (i % 5) * 1.4}s`,
              animationDelay: `${-(i % 7) * 1.1}s`,
            }}
          />
        ))}
      </div>

      {/* Soft snowy hill along the bottom */}
      <svg
        className="xi-hill"
        viewBox="0 0 1440 180"
        preserveAspectRatio="none"
      >
        <path
          d="M0,115 C320,35 640,140 980,75 C1190,36 1340,70 1440,95 L1440,180 L0,180 Z"
          fill="#ffffff"
          opacity="0.72"
        />
        <path
          d="M0,138 C360,92 740,158 1120,104 C1280,82 1380,106 1440,122 L1440,180 L0,180 Z"
          fill="#fffdf7"
        />
      </svg>

      {/* Moving wrapper with mix-blend-mode: multiply directly on .xi */}
      <div className="xi-stage">
        <div className="xi-float">
          {usePoster ? (
            <img className="xi-media" src="/santa-poster.webp" alt="" />
          ) : (
            <video
              className="xi-media"
              src="/santa.mp4"
              muted
              autoPlay
              loop
              playsInline
              preload="auto"
              onPlaying={() => setStarted(true)}
              onError={() => {
                setUsePoster(true);
                setStarted(true);
              }}
            />
          )}
        </div>
      </div>

      <div className="xi-text">
        <h2>MERRY CHRISTMAS</h2>
        <p>Wishing You Joy, Peace &amp; Happiness</p>
      </div>
    </div>
  );
}
