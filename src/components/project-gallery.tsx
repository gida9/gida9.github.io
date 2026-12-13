import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import type { ProjectImage } from "@/lib/projects";

export const screenshotUrl = (file: string) => `${import.meta.env.BASE_URL}project-screenshots/${file}`;

type Props = { images: ProjectImage[]; accent: string; modules?: string[] };

export function ProjectGallery({ images, accent, modules }: Props) {
  const [module, setModule] = useState<string>("All");
  const list = module === "All" ? images : images.filter((img) => img.module === module);
  const [index, setIndex] = useState(0);
  const thumbs = useRef<HTMLDivElement>(null);

  useEffect(() => setIndex(0), [module, images]);

  useEffect(() => {
    const el = thumbs.current?.children[index] as HTMLElement | undefined;
    el?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
  }, [index]);

  if (!list.length) return null;
  const current = list[Math.min(index, list.length - 1)];
  const go = (step: number) => setIndex((i) => (i + step + list.length) % list.length);
  const moduleTabs = modules?.filter((m) => images.some((img) => img.module === m)) ?? [];

  return (
    <div
      className="mt-6"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/45">
          Screenshots <span className="text-white/30">· {images.length}</span>
        </p>
        {moduleTabs.length > 1 && (
          <div className="flex flex-wrap gap-1.5">
            {["All", ...moduleTabs].map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setModule(m)}
                className={`rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-widest transition ${
                  module === m
                    ? "bg-white text-black"
                    : "border border-white/15 bg-white/5 text-white/60 hover:text-white"
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="group/gallery relative mt-3 overflow-hidden rounded-2xl border border-white/10 bg-[#0d0d16]">
        <a href={screenshotUrl(current.file)} target="_blank" rel="noreferrer" aria-label="Open full-size screenshot">
          <img
            key={current.file}
            src={screenshotUrl(current.file)}
            alt={current.caption}
            className="aspect-[2/1] w-full object-contain"
            loading="lazy"
            decoding="async"
          />
        </a>
        <span className="pointer-events-none absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-black/60 px-2.5 py-1 font-mono text-[9px] uppercase tracking-widest text-white/80 opacity-0 transition group-hover/gallery:opacity-100">
          <Maximize2 className="h-3 w-3" /> Full size
        </span>
        {list.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous screenshot"
              className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur transition hover:bg-black/80"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next screenshot"
              className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur transition hover:bg-black/80"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </>
        )}
      </div>

      <div className="mt-2 flex items-start justify-between gap-3 text-sm">
        <p className="text-white/80">
          {current.module && <span className={`mr-2 font-mono text-[10px] uppercase tracking-widest ${accent}`}>{current.module}</span>}
          {current.caption}
        </p>
        <span className="shrink-0 font-mono text-[11px] text-white/40">
          {Math.min(index, list.length - 1) + 1} / {list.length}
        </span>
      </div>

      {list.length > 1 && (
        <div ref={thumbs} className="mt-3 flex gap-2 overflow-x-auto pb-2">
          {list.map((img, i) => (
            <button
              key={img.file}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={img.caption}
              className={`shrink-0 overflow-hidden rounded-lg border bg-black/40 transition ${
                i === index ? "border-fuchsia-400 opacity-100" : "border-white/10 opacity-50 hover:opacity-90"
              }`}
            >
              <img src={screenshotUrl(img.file)} alt="" className="h-12 w-24 object-cover object-top" loading="lazy" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
