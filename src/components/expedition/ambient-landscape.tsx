import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/button";

const expeditionImage = `${import.meta.env.BASE_URL}low-island-expedition.jpg`;
export function AmbientLandscape({ videoUrl }: { videoUrl: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      setEnabled(!preference.matches);
    };
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);
  useEffect(() => {
    const element = video.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      (entries) => setVisible(entries.some((entry) => entry.isIntersecting)),
      { threshold: 0.1 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    const element = video.current;
    if (!element) return;
    if (enabled && visible && !failed) {
      element.play().catch(() => {
        setPlaying(false);
      });
    } else {
      element.pause();
    }
  }, [enabled, visible, failed]);
  function toggle() {
    if (playing) {
      setEnabled(false);
      video.current?.pause();
    } else {
      setEnabled(true);
      video.current?.play().catch(() => setPlaying(false));
    }
  }
  return (
    <>
      <img
        className="landscape-poster"
        src={expeditionImage}
        alt="Estação de pesquisa em uma ilha polar entre montanhas nevadas"
        width={1904}
        height={816}
        fetchPriority="high"
      />
      <video
        ref={video}
        className="landscape-video"
        data-testid="ambient-landscape"
        aria-hidden="true"
        tabIndex={-1}
        src={enabled || playing ? videoUrl : undefined}
        poster={expeditionImage}
        muted
        loop
        playsInline
        autoPlay={enabled}
        preload={enabled ? "auto" : "none"}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => {
          setFailed(true);
          setPlaying(false);
        }}
        style={{ opacity: failed ? 0 : 1 }}
      />
      {!failed && (
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="landscape-control"
          onClick={toggle}
          aria-label={playing ? "Pausar paisagem" : "Reproduzir paisagem"}
        >
          {playing ? <Pause size={12} /> : <Play size={12} />}
          <span>{playing ? "Pausar paisagem" : "Reproduzir paisagem"}</span>
        </Button>
      )}
    </>
  );
}
