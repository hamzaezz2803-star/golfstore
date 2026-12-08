"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { TEXTES } from "@/contenu/fr";
import { cn } from "@/lib/utils";

interface Source {
  src: string;
  /** Requête média : la première source qui correspond est jouée. */
  media?: string;
}

interface VideoFondProps {
  sources: Source[];
  affiche: string;
  className?: string;
  classeBouton?: string;
}

/** Peut-on lancer la vidéo seule ? Non si le visiteur réduit les animations ou économise ses données. */
function lectureAutoAutorisee() {
  const reduire = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const connexion = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  return !reduire && !connexion?.saveData;
}

/** Vidéo d'ambiance muette, en boucle, avec un bouton lecture / pause toujours accessible. */
export function VideoFond({ sources, affiche, className, classeBouton }: VideoFondProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [estEnLecture, setEstEnLecture] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !lectureAutoAutorisee()) return;
    video.play().then(
      () => setEstEnLecture(true),
      () => setEstEnLecture(false),
    );
  }, []);

  const basculer = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().then(() => setEstEnLecture(true), () => setEstEnLecture(false));
    } else {
      video.pause();
      setEstEnLecture(false);
    }
  };

  return (
    <>
      <video
        ref={videoRef}
        className={cn("size-full object-cover", className)}
        poster={affiche}
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
      >
        {sources.map((source) => (
          <source key={source.src} src={source.src} media={source.media} type="video/mp4" />
        ))}
      </video>
      <button
        type="button"
        onClick={basculer}
        aria-label={estEnLecture ? TEXTES.hero.pauseVideo : TEXTES.hero.lireVideo}
        className={cn(
          "absolute z-10 inline-flex size-11 items-center justify-center rounded-md border border-craie/40 bg-pin/40 text-craie backdrop-blur-sm transition-colors hover:bg-pin/70",
          classeBouton,
        )}
      >
        {estEnLecture ? <Pause aria-hidden="true" className="size-4" /> : <Play aria-hidden="true" className="size-4" />}
      </button>
    </>
  );
}
