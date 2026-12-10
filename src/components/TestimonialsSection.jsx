import { useEffect, useRef, useState } from 'react';
import { TESTIMONIAL_VIDEOS } from '../data/stoneNilData';

const LOOP_VIDEOS = [
  ...TESTIMONIAL_VIDEOS.map((v) => ({ ...v, loopKey: `a-${v.id}` })),
  ...TESTIMONIAL_VIDEOS.map((v) => ({ ...v, loopKey: `b-${v.id}` })),
  ...TESTIMONIAL_VIDEOS.map((v) => ({ ...v, loopKey: `c-${v.id}` })),
];

function VideoCard({ video, isPlaying, onPlay }) {
  return (
    <article className="w-[74vw] max-w-[270px] shrink-0 overflow-hidden rounded-2xl border border-orange-200/90 bg-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-orange-400 hover:shadow-lg hover:shadow-orange-900/10 sm:w-[270px] lg:w-[290px]">
      <div className="relative aspect-[9/16] w-full bg-neutral-900">
        {isPlaying ? (
          <iframe
            src={video.embedUrl}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="h-full w-full border-0"
          />
        ) : (
          <button
            type="button"
            onClick={onPlay}
            aria-label={`${video.title} चलाएँ`}
            className="group relative block h-full w-full cursor-pointer overflow-hidden text-left"
          >
            <img
              src={video.thumbnail}
              width="480"
              height="360"
              alt={video.title}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-black/20 transition-opacity group-hover:from-black/45"
            />
            <span
              aria-hidden="true"
              className="absolute inset-0 flex items-center justify-center"
            >
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#2f7227]/95 text-white shadow-[0_12px_28px_rgba(0,0,0,0.45)] ring-4 ring-amber-200/80 transition-transform duration-200 group-hover:scale-110 group-hover:bg-[#255b1e]">
                <svg
                  className="ml-1 h-7 w-7 fill-current"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M8 5.14v14l11-7-11-7z" />
                </svg>
              </span>
            </span>
          </button>
        )}
      </div>

      <div className="border-t border-orange-100 bg-white px-4 py-3 text-left">
        <p className="font-display text-base font-bold text-orange-950">
          {video.title}
        </p>
        <p className="mt-0.5 text-xs font-medium text-[#5c361c]">
          YouTube Shorts
        </p>
      </div>
    </article>
  );
}

export default function TestimonialsSection() {
  const trackRef = useRef(null);
  const posRef = useRef(0);
  const pausedRef = useRef(false);
  const [playingKey, setPlayingKey] = useState(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;
    let lastTime = performance.now();
    const speedPxPerSec = 42;

    const step = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const setWidth = track.scrollWidth / 3;
      if (!pausedRef.current && playingKey === null && setWidth > 0) {
        posRef.current += speedPxPerSec * dt;
        if (posRef.current >= setWidth) {
          posRef.current -= setWidth;
        }
        track.scrollLeft = posRef.current;
      }

      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [playingKey]);

  const handlePause = () => {
    pausedRef.current = true;
  };

  const handleResume = () => {
    const track = trackRef.current;
    if (track) {
      const setWidth = track.scrollWidth / 3;
      posRef.current = setWidth > 0 ? track.scrollLeft % setWidth : track.scrollLeft;
    }
    pausedRef.current = false;
  };

  return (
    <section
      id="testimonials"
      className="border-b border-orange-200/70 bg-gradient-to-b from-[#fff5ea] to-[#fffaf4] py-12 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto mb-8 max-w-2xl text-center">
          <span className="inline-block rounded-full bg-orange-100 px-4 py-1 text-sm font-semibold text-[#9e4508] ring-1 ring-orange-200">
            ग्राहक अनुभव
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold text-orange-900">
            हमारे ग्राहकों के वास्तविक अनुभव
          </h2>
          <p className="mt-2 text-base sm:text-lg text-[#5c361c]">
            ग्राहक अनुभव वीडियो और साझा की गई रिपोर्ट देखें
          </p>
        </div>

        <div
          ref={trackRef}
          onMouseEnter={handlePause}
          onMouseLeave={handleResume}
          onTouchStart={handlePause}
          onTouchEnd={handleResume}
          className="no-scrollbar flex gap-4 overflow-x-auto pb-2 sm:gap-5 lg:gap-6"
        >
          {LOOP_VIDEOS.map((video) => (
            <VideoCard
              key={video.loopKey}
              video={video}
              isPlaying={playingKey === video.loopKey}
              onPlay={() => setPlayingKey(video.loopKey)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
