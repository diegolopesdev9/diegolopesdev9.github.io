"use client";

import { useEffect, useRef } from "react";

/** Vídeo de demonstração em loop e sem som: só baixa e toca quando está na tela.
 *  Com movimento reduzido, fica a imagem de capa. */
export default function DemoVideo({ src, poster, className }: { src: string; poster: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    v.muted = true; // o React não escreve o atributo; sem ele o navegador bloqueia o início automático
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {});
      else v.pause();
    }, { threshold: 0.25 });
    io.observe(v);
    return () => io.disconnect();
  }, []);

  return <video ref={ref} className={className} src={src} poster={poster} muted loop playsInline preload="none" tabIndex={-1} />;
}
