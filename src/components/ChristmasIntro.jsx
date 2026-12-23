import { useEffect, useRef, useState } from "react";
import { ASSETS } from "../data/homeData";
import "../styles/ChristmasIntro.css";

const FAR_SNOW_COUNT = 12;
const NEAR_SNOW_COUNT = 10;
const GOLD_PARTICLE_COUNT = 12;
const STAR_POSITIONS = [
  { top: "14%", left: "12%", delay: "0s", scale: 1 },
  { top: "22%", right: "14%", delay: "0.7s", scale: 0.85 },
  { bottom: "22%", left: "10%", delay: "1.2s", scale: 0.9 },
  { bottom: "18%", right: "11%", delay: "0.4s", scale: 1.05 },
  { top: "48%", left: "6%", delay: "1.6s", scale: 0.75 },
  { top: "44%", right: "7%", delay: "1.0s", scale: 0.8 },
];

function shouldShow() {
  if (typeof window === "undefined") return false;
  return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export default function ChristmasIntro({ durationMs = 3800 }) {
  const [show, setShow] = useState(shouldShow);
  const [started, setStarted] = useState(false);
  const [minElapsed, setMinElapsed] = useState(false);
  const [pageReady, setPageReady] = useState(
    () => typeof document !== "undefined" && document.readyState === "complete"
  );
  const [exiting, setExiting] = useState(false);
  const [usePoster, setUsePoster] = useState(false);
  const [logoSrc, setLogoSrc] = useState(ASSETS.logoOnLight);
  const videoRef = useRef(null);

  // Lock page scrolling & hide scrollbar while intro is visible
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

  // Respect actual page loading state
  useEffect(() => {
    if (!show || pageReady) return undefined;
    const onLoad = () => setPageReady(true);
    window.addEventListener("load", onLoad, { once: true });
    return () => window.removeEventListener("load", onLoad);
  }, [show, pageReady]);

  // Trigger muted autoplay cleanly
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

  // Fallback if video takes > 1.5s to fire play
  useEffect(() => {
    if (!show || started) return undefined;
    const fallbackTimer = setTimeout(() => {
      setStarted(true);
    }, 1500);
    return () => clearTimeout(fallbackTimer);
  }, [show, started]);

  // Configurable short intro duration (3-5s)
  useEffect(() => {
    if (!show || !started) return undefined;
    const timer = setTimeout(() => {
      setMinElapsed(true);
    }, durationMs);
    return () => clearTimeout(timer);
  }, [show, started, durationMs]);

  // Transition smoothly to homepage once both intro duration and page load complete
  useEffect(() => {
    if (!show || !minElapsed || !pageReady) return undefined;
    setExiting(true);
    const root = document.getElementById("root");
    root?.classList.add("xi-site-reveal");

    const unmountTimer = setTimeout(() => {
      root?.classList.remove("xi-site-reveal");
      setShow(false);
    }, 550);

    return () => {
      clearTimeout(unmountTimer);
      root?.classList.remove("xi-site-reveal");
    };
  }, [show, minElapsed, pageReady]);

  if (!show) return null;

  return (
    <div
      className={`xi${started ? " is-active" : ""}${exiting ? " is-exiting" : ""}`}
      aria-hidden="true"
    >
      {/* Ambient lighting & subtle corner framing */}
      <div className="xi-ambient" />
      <div className="xi-frame" />

      {/* Subtle glowing 4-point stars */}
      <div className="xi-stars">
        {STAR_POSITIONS.map((pos, idx) => (
          <span
            key={idx}
            className="xi-star"
            style={{
              top: pos.top,
              bottom: pos.bottom,
              left: pos.left,
              right: pos.right,
              animationDelay: pos.delay,
              transform: `scale(${pos.scale})`,
            }}
          />
        ))}
      </div>

      {/* Floating golden particles */}
      <div className="xi-particles">
        {Array.from({ length: GOLD_PARTICLE_COUNT }, (_, i) => (
          <i
            key={i}
            className="xi-particle"
            style={{
              left: `${(i * 31 + 9) % 92}%`,
              top: `${(i * 23 + 12) % 80}%`,
              animationDuration: `${4.5 + (i % 4) * 1.1}s`,
              animationDelay: `${-(i % 5) * 0.8}s`,
            }}
          />
        ))}
      </div>

      {/* Two-layer gentle snowfall */}
      <div className="xi-snowflakes">
        {Array.from({ length: FAR_SNOW_COUNT }, (_, i) => (
          <i
            key={`far-${i}`}
            className="xi-flake is-far"
            style={{
              left: `${(i * 41 + 6) % 96}%`,
              animationDuration: `${8 + (i % 4) * 1.4}s`,
              animationDelay: `${-(i % 6) * 1.2}s`,
            }}
          />
        ))}
        {Array.from({ length: NEAR_SNOW_COUNT }, (_, i) => (
          <i
            key={`near-${i}`}
            className="xi-flake is-near"
            style={{
              left: `${(i * 53 + 11) % 94}%`,
              animationDuration: `${5.2 + (i % 4) * 1.1}s`,
              animationDelay: `${-(i % 5) * 0.9}s`,
            }}
          />
        ))}
      </div>

      {/* Centred single-column layout directly on .xi so mix-blend-mode: multiply blends with .xi */}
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

        {/* Moving wrapper: mix-blend-mode: multiply directly over .xi backdrop */}
        <div className="xi-stage">
          <div className="xi-trail">
            <span className="xi-trail-dot is-1" />
            <span className="xi-trail-dot is-2" />
            <span className="xi-trail-dot is-3" />
            <span className="xi-trail-dot is-4" />
            <span className="xi-trail-dot is-5" />
          </div>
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
          <h2>
            <span>MERRY</span>
            <span>CHRISTMAS</span>
          </h2>
          <span className="xi-divider" />
          <p>Wishing You Joy, Peace &amp; Happiness</p>
        </div>
    </div>
  );
}
