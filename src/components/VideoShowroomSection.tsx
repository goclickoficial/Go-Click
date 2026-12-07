import React, { useEffect, useRef, useState } from 'react';
import { Maximize2, Volume2, VolumeX, X } from 'lucide-react';
import { SHOWROOM_WHATSAPP_URL, VIDEO_REELS, VideoReelItem } from '../data/goclickData';
import { WhatsAppIcon } from './WhatsAppIcon';

export const VideoShowroomSection: React.FC = () => {
  const [mutedMap, setMutedMap] = useState<Record<string, boolean>>({});
  const [expandedReel, setExpandedReel] = useState<VideoReelItem | null>(null);
  const [isSectionVisible, setIsSectionVisible] = useState(false);

  const sectionRef = useRef<HTMLElement | null>(null);
  const cardVideoRefs = useRef<Record<string, HTMLVideoElement | null>>({});
  const modalVideoRef = useRef<HTMLVideoElement | null>(null);

  const isReelMuted = (reelId: string) => mutedMap[reelId] ?? true;

  const toggleMute = (reelId: string) => {
    setMutedMap((prev) => ({
      ...prev,
      [reelId]: !(prev[reelId] ?? true),
    }));
  };

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        setIsSectionVisible(Boolean(entries[0]?.isIntersecting));
      },
      { threshold: 0.12 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    VIDEO_REELS.forEach((reel) => {
      const video = cardVideoRefs.current[reel.id];
      if (!video) return;

      if (isSectionVisible && !expandedReel) {
        video.play().catch(() => {});
      } else if (!video.paused) {
        video.pause();
      }
    });
  }, [isSectionVisible, expandedReel]);

  const closeModal = () => {
    if (modalVideoRef.current && !modalVideoRef.current.paused) {
      modalVideoRef.current.pause();
    }
    setExpandedReel(null);
  };

  return (
    <section
      ref={sectionRef}
      id="videos"
      aria-labelledby="videos-titulo"
      className="border-y border-[#E5E7EB] bg-[#F7F8FA] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-[#6B7280]">
              Showroom
            </p>
            <h2
              id="videos-titulo"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0F0F0F] sm:text-4xl text-balance"
            >
              A GoClick em ação nos eventos
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#4B5563]">
            Veja o Totem Retrô de Madeira iluminado à noite, a impressão instantânea em 10×15 cm e a energia dos convidados durante a festa.
          </p>
        </div>

        {/* 3 Vertical 9:16 Reels Cards */}
        <div className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-6 sm:grid-cols-3">
          {VIDEO_REELS.map((reel, index) => {
            const muted = isReelMuted(reel.id);

            return (
              <article
                key={reel.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-sm"
              >
                {/* 9:16 Vertical Media Frame */}
                <div className="relative aspect-[9/16] overflow-hidden bg-[#0F0F0F]">
                  <video
                    ref={(el) => {
                      cardVideoRefs.current[reel.id] = el;
                    }}
                    src={reel.videoUrl}
                    poster={reel.posterImage}
                    loop
                    muted={muted}
                    playsInline
                    preload="metadata"
                    className="h-full w-full object-cover"
                  />

                  {/* Measured Contrast Scrim */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-black/45"
                  />

                  {/* Top Reel Bar */}
                  <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-medium text-white/95 bg-black/55 backdrop-blur-sm rounded-lg px-2.5 py-1">
                      0{index + 1} · {reel.tag}
                    </span>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => toggleMute(reel.id)}
                        aria-label={muted ? 'Ativar som do vídeo' : 'Silenciar vídeo'}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-black/55 text-white backdrop-blur-sm transition-colors hover:bg-black/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                      >
                        {muted ? (
                          <VolumeX className="h-4 w-4" />
                        ) : (
                          <Volume2 className="h-4 w-4" />
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => setExpandedReel(reel)}
                        aria-label={`Expandir ${reel.tag}`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-black/55 text-white backdrop-blur-sm transition-colors hover:bg-black/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                      >
                        <Maximize2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Bottom Caption Overlay */}
                  <div className="absolute inset-x-3.5 bottom-3.5 text-white">
                    <p className="font-display text-sm font-semibold leading-snug">
                      {reel.caption}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Showroom Conversion CTA */}
        <div className="mt-10 flex flex-col items-center justify-center gap-3 text-center">
          <a
            href={SHOWROOM_WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl bg-[#0F0F0F] px-7 py-3.5 text-sm font-semibold text-white transition-all duration-150 hover:bg-[#262626] active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F0F0F] focus-visible:ring-offset-2"
          >
            <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
            <span>Quero essa experiência no meu evento</span>
          </a>
        </div>
      </div>

      {/* Fullscreen Reel Modal */}
      {expandedReel && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={expandedReel.tag}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={closeModal}
        >
          <div
            className="relative w-full max-w-sm overflow-hidden rounded-2xl border border-white/15 bg-[#0F0F0F]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeModal}
              aria-label="Fechar visualização"
              className="absolute top-3 right-3 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/65 text-white backdrop-blur-sm transition-colors hover:bg-black"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative aspect-[9/16] bg-black">
              <video
                ref={modalVideoRef}
                src={expandedReel.videoUrl}
                poster={expandedReel.posterImage}
                autoPlay
                loop
                controls
                playsInline
                className="h-full w-full object-cover"
              />

              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent p-5 text-white">
                <p className="font-mono text-xs text-[#C89D6C]">{expandedReel.tag}</p>
                <p className="mt-1 font-display text-base font-semibold">
                  {expandedReel.caption}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
