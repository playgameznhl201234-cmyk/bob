"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "motion/react";
import { siteConfig } from "@/lib/config";

/**
 * The hero's focal video: a large portrait card, click to play (never autoplay,
 * so nobody is surprised by sound or a 5 MB download on mobile data).
 *
 * Once the ~60 s intro is filmed, set `siteConfig.introVideo.src` and it plays
 * here, captioned. Until then the frame shows one of Diana's real coaching
 * clips (`siteConfig.heroClip`) and says so, so a visitor is never told they are
 * watching an introduction they are not.
 */
export default function IntroVideo() {
  const intro = siteConfig.introVideo;
  const clip = intro.src
    ? { src: intro.src, poster: intro.poster, label: "Meet Diana: how she coaches and what your free assessment is like" }
    : siteConfig.heroClip;
  const videoRef = useRef<HTMLVideoElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);

  // The card drifts up slightly slower than the page, so it feels like it floats.
  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [24, -24]);

  function play() {
    setStarted(true);
    requestAnimationFrame(() => videoRef.current?.play());
  }

  return (
    <div className="relative mx-auto w-full max-w-[19rem] sm:max-w-[21rem]" ref={frameRef}>
      {/* soft glow behind the frame */}
      <div
        aria-hidden="true"
        className="drift absolute -inset-6 rounded-[3rem] bg-teal/30 blur-3xl"
      />
      <motion.div
        style={{ y }}
        className="relative aspect-[9/16] overflow-hidden rounded-[2rem] border-[6px] border-white/90 bg-night shadow-float ring-1 ring-white/20"
      >
        <video
          ref={videoRef}
          src={clip.src}
          poster={clip.poster}
          controls={started}
          playsInline
          preload="none"
          aria-label={clip.label}
          controlsList="nodownload noplaybackrate noremoteplayback"
          disablePictureInPicture
          onContextMenu={(e) => e.preventDefault()}
          className="h-full w-full object-contain"
          onPlay={() => setStarted(true)}
        >
          {intro.src && (
            <track kind="captions" src={intro.captions} srcLang="en" label="English" default />
          )}
        </video>

        <AnimatePresence>
          {!started && (
            <motion.button
              type="button"
              onClick={play}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              aria-label={`Play video: ${clip.label}`}
              className="absolute inset-0 flex cursor-pointer flex-col items-center justify-end gap-3 bg-gradient-to-t from-night/80 via-transparent to-transparent pb-7 focus-visible:outline-2 focus-visible:outline-offset-[-6px] focus-visible:outline-white"
            >
              <motion.span
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 400, damping: 22 }}
                className="pulse-ring flex h-[4.5rem] w-[4.5rem] items-center justify-center rounded-full bg-coral-deep text-white shadow-float"
              >
                <svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="ml-1">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </motion.span>
              <span className="rounded-full bg-night/70 px-4 py-1.5 text-sm font-semibold text-white backdrop-blur">
                {intro.src ? "Meet Diana · 60 sec" : "Watch Diana coach"}
              </span>
            </motion.button>
          )}
        </AnimatePresence>
      </motion.div>

      {/* floating proof chips */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 1 }}
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -left-3 top-10 hidden rounded-2xl bg-white px-4 py-3 text-sm font-bold text-brand shadow-float sm:block lg:-left-14"
      >
        Real clients,
        <br />
        real footage
      </motion.div>
      <motion.div
        aria-hidden="true"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -right-3 bottom-24 hidden rounded-2xl bg-teal px-4 py-3 text-sm font-bold text-night shadow-float sm:block lg:-right-14"
      >
        Adults &amp;
        <br />
        youth athletes
      </motion.div>
    </div>
  );
}
