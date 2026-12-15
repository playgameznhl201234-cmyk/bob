"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { siteConfig } from "@/lib/config";

/**
 * The hero's focal frame. Until the ~60 s intro is filmed (`siteConfig.introVideo.src`)
 * it shows Diana's photo with no play button. Once `src` is set it becomes a
 * click-to-play captioned video (never autoplay: no surprise sound or download).
 */
export default function IntroVideo() {
  const intro = siteConfig.introVideo;
  const photo = { src: "/images/diana.jpg", alt: "Diana Kovalenko, personal trainer, in her studio" };
  const videoRef = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  function play() {
    setStarted(true);
    requestAnimationFrame(() => videoRef.current?.play());
  }

  return (
    <div className="relative mx-auto w-full max-w-md sm:max-w-[21rem]">
      <div
        aria-hidden="true"
        className="absolute -inset-6 rounded-[3rem] bg-teal/30 blur-3xl"
      />
      <div
        className="relative aspect-[4/3] overflow-hidden sm:aspect-[4/5] rounded-[2rem] border-[6px] border-white/90 bg-night shadow-float ring-1 ring-white/20"
      >
        {intro.src ? (
          <>
            <video
              ref={videoRef}
              src={intro.src}
              poster={intro.poster}
              controls={started}
              playsInline
              preload="none"
              aria-label="Meet Diana: how she coaches and what your free session is like"
              controlsList="nodownload noplaybackrate noremoteplayback"
              disablePictureInPicture
              onContextMenu={(e) => e.preventDefault()}
              className="h-full w-full object-cover"
              onPlay={() => setStarted(true)}
            >
              <track kind="captions" src={intro.captions} srcLang="en" label="English" default />
            </video>
            <AnimatePresence>
              {!started && (
                <motion.button
                  type="button"
                  onClick={play}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  aria-label="Play video: Meet Diana"
                  className="absolute inset-0 flex cursor-pointer flex-col items-center justify-end gap-3 bg-gradient-to-t from-night/80 via-transparent to-transparent pb-7 focus-visible:outline-2 focus-visible:outline-offset-[-6px] focus-visible:outline-white"
                >
                  <span className="flex h-[4.5rem] w-[4.5rem] items-center justify-center rounded-full bg-coral-deep text-white shadow-float">
                    <svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="ml-1">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </span>
                  <span className="rounded-full bg-night/70 px-4 py-1.5 text-sm font-semibold text-white backdrop-blur">
                    Meet Diana · 60 sec
                  </span>
                </motion.button>
              )}
            </AnimatePresence>
          </>
        ) : (
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            priority
            sizes="(min-width: 1024px) 336px, 304px"
            className="object-cover"
          />
        )}
      </div>

      <div
        aria-hidden="true"
        className="absolute -right-3 bottom-16 hidden rounded-2xl bg-teal px-4 py-3 text-sm font-bold text-night shadow-float sm:block lg:-right-14"
      >
        Adults &amp;
        <br />
        youth athletes
      </div>
    </div>
  );
}
