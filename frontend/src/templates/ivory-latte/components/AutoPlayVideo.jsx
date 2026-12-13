import { useEffect, useRef } from 'react';

/**
 * Muted looping background video with reliable cross-browser autoplay:
 * sets `defaultMuted` & `muted` directly on the DOM node before play,
 * retries on `loadedmetadata`/`canplay`, and falls back to first gesture if needed.
 */
export function AutoPlayVideo({
  src,
  className = '',
  style,
  playTrigger = true,
  resumeSignal,
}) {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !src) return undefined;

    // Ensure muted attributes/properties are set synchronously before attempting playback
    video.defaultMuted = true;
    video.muted = true;
    video.playsInline = true;
    video.setAttribute('muted', '');
    video.setAttribute('playsinline', '');
    video.setAttribute('webkit-playsinline', '');

    let cancelled = false;

    const tryPlay = () => {
      if (cancelled || !video || !playTrigger) return;
      video.muted = true;
      if (!video.paused) return;
      const promise = video.play();
      if (promise && typeof promise.catch === 'function') {
        promise.catch(() => {
          // Will retry on canplay / gesture
        });
      }
    };

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        tryPlay();
      }
    };

    let removeGestureListeners = () => {};

    const handleGesture = () => {
      tryPlay();
      if (!video.paused) {
        removeGestureListeners();
      }
    };

    removeGestureListeners = () => {
      window.removeEventListener('click', handleGesture, true);
      window.removeEventListener('touchend', handleGesture, true);
      window.removeEventListener('pointerup', handleGesture, true);
    };

    const handlePlaying = () => {
      removeGestureListeners();
    };

    video.addEventListener('loadedmetadata', tryPlay);
    video.addEventListener('loadeddata', tryPlay);
    video.addEventListener('canplay', tryPlay);
    video.addEventListener('playing', handlePlaying);
    document.addEventListener('visibilitychange', handleVisibility);
    window.addEventListener('click', handleGesture, true);
    window.addEventListener('touchend', handleGesture, true);
    window.addEventListener('pointerup', handleGesture, true);

    if (video.readyState === 0) {
      try {
        video.load();
      } catch {
        // ignore load errors
      }
    }
    tryPlay();

    return () => {
      cancelled = true;
      video.removeEventListener('loadedmetadata', tryPlay);
      video.removeEventListener('loadeddata', tryPlay);
      video.removeEventListener('canplay', tryPlay);
      video.removeEventListener('playing', handlePlaying);
      document.removeEventListener('visibilitychange', handleVisibility);
      removeGestureListeners();
    };
  }, [src, playTrigger, resumeSignal]);

  return (
    <video
      ref={videoRef}
      src={src}
      autoPlay
      loop
      muted
      playsInline
      preload="auto"
      style={style}
      className={className}
    />
  );
}
