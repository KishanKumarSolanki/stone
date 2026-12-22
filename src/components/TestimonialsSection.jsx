import { useState } from 'react';
import { TESTIMONIAL_VIDEOS } from '../data/heroData';

const LOOP_VIDEOS = [
  ...TESTIMONIAL_VIDEOS.map((v) => ({ ...v, loopKey: `a-${v.id}` })),
  ...TESTIMONIAL_VIDEOS.map((v) => ({ ...v, loopKey: `b-${v.id}` })),
];

function VideoCard({ video, isPlaying, onPlay }) {
  return (
    <article className="w-[74vw] max-w-[270px] shrink-0 overflow-hidden rounded-2xl border border-orange-200/90 bg-white shadow-sm transition-transform duration-200 hover:-translate-y-0.5 hover:border-orange-400 hover:shadow-lg hover:shadow-orange-900/10 sm:w-[270px] lg:w-[290px]">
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
              width="360"
              height="480"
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
  const [playingKey, setPlayingKey] = useState(null);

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

        <div className="overflow-hidden pb-2">
          <div
            className={`testimonials-marquee flex w-max gap-4 pr-4 sm:gap-5 sm:pr-5 lg:gap-6 lg:pr-6 ${
              playingKey !== null ? 'is-paused' : ''
            }`}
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
      </div>
    </section>
  );
}
