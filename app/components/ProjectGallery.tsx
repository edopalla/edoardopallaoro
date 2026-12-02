"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { type Photo, padCount, site } from "../lib/content";
import type { Placement } from "../lib/scatter";

type ProjectGalleryProps = {
  title: string;
  photos: Photo[];
  placements: Placement[];
};

const swipeDistance = 40;

export function ProjectGallery({ title, photos, placements }: ProjectGalleryProps) {
  const viewer = useRef<HTMLDialogElement>(null);
  const swipeStart = useRef<number | null>(null);
  const [current, setCurrent] = useState(0);
  const total = photos.length;
  const photo = photos[current];
  const describe = (index: number) => `${title}, photograph ${index + 1} of ${total} by ${site.name}`;

  const open = (index: number) => {
    setCurrent(index);
    viewer.current?.showModal();
  };

  const close = () => viewer.current?.close();

  const step = (offset: number) => setCurrent((index) => (index + offset + total) % total);

  const handleKey = (event: React.KeyboardEvent<HTMLDialogElement>) => {
    if (event.key === "ArrowRight") step(1);
    if (event.key === "ArrowLeft") step(-1);
  };

  const endSwipe = (event: React.PointerEvent<HTMLDivElement>) => {
    if (swipeStart.current === null) return;
    const distance = event.clientX - swipeStart.current;
    swipeStart.current = null;
    if (Math.abs(distance) > swipeDistance) step(distance < 0 ? 1 : -1);
  };

  return (
    <>
      <ol className="mx-auto flex max-w-[110rem] flex-col px-4 lg:px-[5vw]">
        {photos.map((item, index) => {
          const placement = placements[index];
          return (
            <li
              key={item.src}
              style={
                {
                  "--width": `${placement.width}%`,
                  "--left": `${placement.left}%`,
                  "--top": `${placement.top}%`,
                  "--mobile-width": `${placement.mobileWidth}%`,
                  "--mobile-left": `${placement.mobileLeft}%`,
                } as React.CSSProperties
              }
              className="mt-[14%] ml-(--mobile-left) w-(--mobile-width) first:mt-0 lg:mt-(--top) lg:ml-(--left) lg:w-(--width)"
            >
              <button
                type="button"
                onClick={() => open(index)}
                aria-label={`Enlarge photograph ${index + 1}`}
                className="block w-full cursor-zoom-in"
              >
                <Image
                  src={item.src}
                  width={item.width}
                  height={item.height}
                  alt={describe(index)}
                  sizes="(max-width: 1024px) 92vw, 45vw"
                  loading={index === 0 ? "eager" : "lazy"}
                  fetchPriority={index === 0 ? "high" : "auto"}
                  className="h-auto w-full"
                />
              </button>
            </li>
          );
        })}
      </ol>

      <dialog
        ref={viewer}
        aria-label={`${title}, enlarged photographs`}
        onKeyDown={handleKey}
        className="viewer fixed inset-0 m-0 h-svh max-h-none w-screen max-w-none bg-transparent p-0 text-ink backdrop:bg-white/55 backdrop:backdrop-blur-2xl"
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between px-4 pt-[max(1rem,env(safe-area-inset-top))] lg:px-5">
            <p className="label tabular-nums">
              {padCount(current + 1)} / {padCount(total)}
            </p>
            <button type="button" onClick={close} className="text-[15px] underline-offset-2 hover:underline">
              ( Close )
            </button>
          </div>

          <div
            onPointerDown={(event) => (swipeStart.current = event.clientX)}
            onPointerUp={endSwipe}
            onPointerCancel={() => (swipeStart.current = null)}
            onClick={(event) => event.target === event.currentTarget && close()}
            className="relative flex min-h-0 flex-1 touch-pan-y items-center justify-center px-4 py-4 lg:px-24"
          >
            <Image
              key={photo.src}
              src={photo.src}
              width={photo.width}
              height={photo.height}
              alt={describe(current)}
              sizes="100vw"
              draggable={false}
              className="animate-reveal max-h-full w-auto max-w-full object-contain select-none"
            />
          </div>

          <div className="flex items-center justify-between px-4 pb-[max(1rem,env(safe-area-inset-bottom))] lg:px-5">
            <button type="button" onClick={() => step(-1)} className="label py-2 underline-offset-2 hover:underline">
              Previous
            </button>
            <p className="hidden text-[13px] lg:block">{title}</p>
            <button type="button" onClick={() => step(1)} className="label py-2 underline-offset-2 hover:underline">
              Next
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
