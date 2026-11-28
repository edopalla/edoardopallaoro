"use client";

import { site } from "../lib/content";

type InfoDialogProps = {
  ref: React.Ref<HTMLDialogElement>;
  onClose: () => void;
};

export function InfoDialog({ ref, onClose }: InfoDialogProps) {
  return (
    <dialog
      ref={ref}
      aria-label={`About ${site.name}`}
      onClick={(event) => event.target === event.currentTarget && onClose()}
      className="info-dialog fixed top-[max(1rem,env(safe-area-inset-top))] left-4 m-0 max-h-[calc(100svh-2rem)] w-[min(34rem,calc(100vw-2rem))] overflow-y-auto bg-paper p-0 text-ink backdrop:bg-white/30 backdrop:backdrop-blur-xl backdrop:backdrop-grayscale lg:left-5"
    >
      <div className="flex flex-col gap-6 p-6 lg:p-8">
        <dl className="flex flex-col gap-1 text-[17px] leading-snug lg:text-[19px]">
          <dt className="sr-only">Practice</dt>
          <dd>{site.discipline}</dd>
          {site.location && (
            <div className="flex items-baseline gap-2">
              <dt className="small-caps">based</dt>
              <dd>{site.location}</dd>
            </div>
          )}
          <div className="flex items-baseline gap-2">
            <dt className="small-caps">e.</dt>
            <dd>
              <a href={`mailto:${site.email}`} className="underline-offset-2 hover:underline">
                {site.email}
              </a>
            </dd>
          </div>
          <div className="flex items-baseline gap-2">
            <dt className="small-caps">ig.</dt>
            <dd>
              <a
                href={`https://www.instagram.com/${site.instagram}/`}
                target="_blank"
                rel="noreferrer"
                className="underline-offset-2 hover:underline"
              >
                @{site.instagram}
              </a>
            </dd>
          </div>
        </dl>

        {site.bio && <p className="max-w-[30rem] text-[17px] leading-snug lg:text-[19px]">{site.bio}</p>}

        <button type="button" onClick={onClose} autoFocus className="self-start text-[17px] lg:text-[19px]">
          ( Close )
        </button>
      </div>
    </dialog>
  );
}
