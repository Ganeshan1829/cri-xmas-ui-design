import { useEffect, useRef, useState } from "react";
import { ASSETS } from "../data/homeData";
import "../styles/ChristmasIntro.css";

const FLAKE_COUNT = 12;

function shouldShow() {
  if (typeof window === "undefined") return false;
  return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export default function ChristmasIntro() {
  const [show] = useState(shouldShow);
  const [started, setStarted] = useState(false);
  const [usePoster, setUsePoster] = useState(false);
  const [logoSrc, setLogoSrc] = useState(ASSETS.logoOnLight);
  const videoRef = useRef(null);

  useEffect(() => {
    if (!show) return undefined;
    const html = document.documentElement;
    const body = document.body;
    const prevHtmlOverflow = html.style.overflow;
    const prevBodyOverflow = body.style.overflow;

    html.classList.add("xi-scroll-lock");
    html.style.overflow = "hidden";
    body.style.overflow = "hidden";

    return () => {
      html.classList.remove("xi-scroll-lock");
      html.style.overflow = prevHtmlOverflow;
      body.style.overflow = prevBodyOverflow;
    };
  }, [show]);

  useEffect(() => {
    const video = videoRef.current;
    if (!show || !video) return undefined;
    video.muted = true;
    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {});
    }
    return undefined;
  }, [show]);

  useEffect(() => {
    if (!show || started) return undefined;
    const fallbackTimer = setTimeout(() => {
      setStarted(true);
    }, 1500);
    return () => clearTimeout(fallbackTimer);
  }, [show, started]);

  if (!show) return null;

  return (
    <div className={`xi${started ? " is-active" : ""}`} aria-hidden="true">
      {/* Subtle soft snow dots (<= 12) */}
      <div className="xi-snowflakes">
        {Array.from({ length: FLAKE_COUNT }, (_, i) => (
          <i
            key={i}
            className="xi-flake"
            style={{
              left: `${(i * 43 + 8) % 94}%`,
              animationDuration: `${7 + (i % 4) * 1.4}s`,
              animationDelay: `${-(i % 6) * 1.1}s`,
            }}
          />
        ))}
      </div>

      {/* Centred single-column layout: logo, sleigh video, heading, subtitle */}
      <div className="xi-logo-wrap">
        <img
          className="xi-logo"
          src={logoSrc}
          alt="Chennai Rice Industries"
          onError={() => {
            if (logoSrc !== ASSETS.logo) setLogoSrc(ASSETS.logo);
          }}
        />
      </div>

      {/* Moving wrapper: mix-blend-mode: multiply directly over .xi gradient */}
      <div className="xi-stage">
        <div className="xi-float">
          <div className="xi-crop">
            {usePoster ? (
              <img className="xi-media" src="/santa-poster.webp" alt="" />
            ) : (
              <video
                ref={videoRef}
                className="xi-media"
                src="/santa.mp4"
                muted
                autoPlay
                loop
                playsInline
                preload="auto"
                onPlay={() => setStarted(true)}
                onPlaying={() => setStarted(true)}
                onError={() => {
                  setUsePoster(true);
                  setStarted(true);
                }}
              />
            )}
          </div>
        </div>
      </div>

      <div className="xi-text">
        <h2>MERRY CHRISTMAS</h2>
        <p>Wishing You Joy, Peace &amp; Happiness</p>
      </div>
    </div>
  );
}
