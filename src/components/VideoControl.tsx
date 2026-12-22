import { useEffect, useState, type RefObject } from "react";
import { Pause, Play } from "lucide-react";
import { useReducedMotion } from "framer-motion";

interface VideoControlProps {
  videoRef: RefObject<HTMLVideoElement>;
  label: string;
  className?: string;
}

export function VideoControl({
  videoRef,
  label,
  className,
}: VideoControlProps) {
  const reduceMotion = useReducedMotion();
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const updateState = () => {
      setIsPlaying(!video.paused && !video.ended);
    };

    updateState();
    video.addEventListener("play", updateState);
    video.addEventListener("pause", updateState);
    video.addEventListener("ended", updateState);

    return () => {
      video.removeEventListener("play", updateState);
      video.removeEventListener("pause", updateState);
      video.removeEventListener("ended", updateState);
    };
  }, [videoRef]);

  useEffect(() => {
    if (reduceMotion) videoRef.current?.pause();
  }, [reduceMotion, videoRef]);

  const togglePlayback = async () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      try {
        await video.play();
      } catch {
        setIsPlaying(false);
      }
    } else {
      video.pause();
    }
  };

  return (
    <button
      type="button"
      onClick={togglePlayback}
      aria-label={`${isPlaying ? "Pause" : "Play"} ${label}`}
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-primary/30 bg-black/80 px-3 py-2 text-xs text-primary backdrop-blur-sm transition-colors hover:bg-primary hover:text-black focus-visible:bg-primary focus-visible:text-black ${className ?? ""}`}
    >
      {isPlaying ? (
        <Pause aria-hidden="true" className="h-3.5 w-3.5" />
      ) : (
        <Play aria-hidden="true" className="h-3.5 w-3.5" />
      )}
      <span>{isPlaying ? "Pause" : "Play"}</span>
    </button>
  );
}

export default VideoControl;
