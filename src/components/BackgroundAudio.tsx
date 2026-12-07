import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { BACKGROUND_AUDIO_URL } from '../data/goclickData';

const TARGET_VOLUME = 0.2;

export const BackgroundAudio: React.FC = () => {
  const [isMutedByUser, setIsMutedByUser] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isUnlocked, setIsUnlocked] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const fadeRafRef = useRef<number | null>(null);

  const unlockedRef = useRef(false);
  const userMutedRef = useRef(false);
  const videosVisibleRef = useRef(false);

  const cancelFade = useCallback(() => {
    if (fadeRafRef.current !== null) {
      window.cancelAnimationFrame(fadeRafRef.current);
      fadeRafRef.current = null;
    }
  }, []);

  const fadeVolumeTo = useCallback(
    (target: number, durationMs: number, onComplete?: () => void) => {
      const audio = audioRef.current;
      if (!audio) return;

      cancelFade();
      const startVol = audio.volume;
      const startTime = performance.now();

      const tick = (now: number) => {
        const elapsed = now - startTime;
        const progress = durationMs <= 0 ? 1 : Math.min(1, elapsed / durationMs);
        const eased = 1 - Math.pow(1 - progress, 2);
        const nextVol = startVol + (target - startVol) * eased;

        audio.volume = Math.max(0, Math.min(1, nextVol));

        if (progress < 1) {
          fadeRafRef.current = window.requestAnimationFrame(tick);
        } else {
          fadeRafRef.current = null;
          onComplete?.();
        }
      };

      fadeRafRef.current = window.requestAnimationFrame(tick);
    },
    [cancelFade]
  );

  const hasPlayingVideo = useCallback(() => {
    const videos = document.querySelectorAll('video');
    for (let i = 0; i < videos.length; i += 1) {
      const video = videos[i];
      if (!video.paused && !video.ended) {
        return true;
      }
    }
    return false;
  }, []);

  const syncPlayback = useCallback(
    (fadeOutDuration = 600) => {
      const audio = audioRef.current;
      if (!audio) return;

      const shouldPlay =
        unlockedRef.current &&
        !userMutedRef.current &&
        !videosVisibleRef.current &&
        !hasPlayingVideo();

      if (shouldPlay) {
        if (audio.paused) {
          audio.volume = 0;
          const playPromise = audio.play();
          if (playPromise !== undefined) {
            playPromise
              .then(() => {
                if (
                  unlockedRef.current &&
                  !userMutedRef.current &&
                  !videosVisibleRef.current &&
                  !hasPlayingVideo()
                ) {
                  setIsPlaying(true);
                  fadeVolumeTo(TARGET_VOLUME, 700);
                } else {
                  audio.pause();
                  setIsPlaying(false);
                }
              })
              .catch(() => {
                setIsPlaying(false);
              });
          }
        } else {
          setIsPlaying(true);
          fadeVolumeTo(TARGET_VOLUME, 500);
        }
      } else if (!audio.paused) {
        setIsPlaying(false);
        fadeVolumeTo(0, fadeOutDuration, () => {
          const stillShouldPause =
            !unlockedRef.current ||
            userMutedRef.current ||
            videosVisibleRef.current ||
            hasPlayingVideo();
          if (stillShouldPause && audioRef.current) {
            audioRef.current.pause();
          }
        });
      } else {
        setIsPlaying(false);
      }
    },
    [fadeVolumeTo, hasPlayingVideo]
  );

  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.volume = TARGET_VOLUME;
    }

    // Unlock audio on the user's first click on the page
    const handleFirstClick = (event: MouseEvent) => {
      if (unlockedRef.current) return;
      if (buttonRef.current && buttonRef.current.contains(event.target as Node)) {
        return;
      }

      unlockedRef.current = true;
      setIsUnlocked(true);

      const audioEl = audioRef.current;
      const shouldStartNow =
        !userMutedRef.current && !videosVisibleRef.current && !hasPlayingVideo();

      if (audioEl && !shouldStartNow) {
        // Bless the audio element within the first user gesture while keeping it silent/paused
        audioEl.volume = 0;
        const p = audioEl.play();
        if (p !== undefined) {
          p.then(() => {
            if (videosVisibleRef.current || hasPlayingVideo() || userMutedRef.current) {
              audioEl.pause();
            } else {
              setIsPlaying(true);
              fadeVolumeTo(TARGET_VOLUME, 700);
            }
          }).catch(() => {});
        }
      } else {
        syncPlayback();
      }
    };

    document.addEventListener('click', handleFirstClick, { capture: true });

    // Observe #videos section visibility
    const videosSection = document.getElementById('videos');
    let observer: IntersectionObserver | null = null;
    if (videosSection) {
      observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          videosVisibleRef.current = Boolean(entry?.isIntersecting);
          syncPlayback(600);
        },
        { threshold: 0.12 }
      );
      observer.observe(videosSection);
    }

    // Listen globally to play/pause/ended events on any <video> element
    const handleVideoPlay = (event: Event) => {
      if (event.target instanceof HTMLVideoElement) {
        syncPlayback(550);
      }
    };

    const handleVideoStop = (event: Event) => {
      if (event.target instanceof HTMLVideoElement) {
        window.setTimeout(() => {
          syncPlayback(600);
        }, 40);
      }
    };

    document.addEventListener('play', handleVideoPlay, true);
    document.addEventListener('pause', handleVideoStop, true);
    document.addEventListener('ended', handleVideoStop, true);

    return () => {
      cancelFade();
      document.removeEventListener('click', handleFirstClick, { capture: true });
      observer?.disconnect();
      document.removeEventListener('play', handleVideoPlay, true);
      document.removeEventListener('pause', handleVideoStop, true);
      document.removeEventListener('ended', handleVideoStop, true);
    };
  }, [cancelFade, fadeVolumeTo, hasPlayingVideo, syncPlayback]);

  const handleToggleMute = () => {
    if (!unlockedRef.current) {
      unlockedRef.current = true;
      setIsUnlocked(true);
      userMutedRef.current = false;
      setIsMutedByUser(false);
      syncPlayback();
      return;
    }

    const nextMuted = !userMutedRef.current;
    userMutedRef.current = nextMuted;
    setIsMutedByUser(nextMuted);
    syncPlayback(220);
  };

  const soundActive = isUnlocked && !isMutedByUser && isPlaying;
  const label = isMutedByUser || !isUnlocked ? 'Ligar música de fundo' : 'Silenciar música de fundo';

  return (
    <>
      <audio ref={audioRef} src={BACKGROUND_AUDIO_URL} loop preload="auto" />

      <button
        ref={buttonRef}
        type="button"
        onClick={handleToggleMute}
        aria-label={label}
        aria-pressed={!isMutedByUser && isUnlocked}
        title={label}
        className={`fixed left-5 bottom-5 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full border shadow-sm backdrop-blur-md transition-all duration-200 hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F0F0F] focus-visible:ring-offset-2 ${
          soundActive
            ? 'border-[#0F0F0F]/15 bg-white/92 text-[#0F0F0F]'
            : 'border-[#E5E7EB] bg-white/85 text-[#6B7280] hover:text-[#0F0F0F]'
        }`}
      >
        {isMutedByUser || !isUnlocked ? (
          <VolumeX className="h-4 w-4" />
        ) : (
          <Volume2 className="h-4 w-4 text-[#0F0F0F]" />
        )}
      </button>
    </>
  );
};
