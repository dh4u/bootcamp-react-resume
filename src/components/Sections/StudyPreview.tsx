import {ArrowsPointingOutIcon, ChevronLeftIcon, ChevronRightIcon, XMarkIcon} from '@heroicons/react/24/outline';
import Image from 'next/image';
import {memo, useRef, useState} from 'react';

import {PaidProject, Project} from '../../data/dataDef';

export const ProjectGallery = memo(function ProjectGallery({projects}: {projects: (PaidProject | Project)[]}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const [index, setIndex] = useState(0);
  const current = projects[index];
  const move = (delta: number) => setIndex(i => (i + delta + projects.length) % projects.length);
  const control =
    'grid h-11 w-11 place-items-center rounded-full border border-neutral-600 text-orange-200 hover:bg-neutral-700';
  return (
    <>
      <p className="flex items-center gap-2 text-sm text-neutral-300">
        <ArrowsPointingOutIcon aria-hidden="true" className="h-4 w-4 shrink-0 text-orange-300" />
        Select a screenshot to enlarge it.
      </p>
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-5">
        {projects.map((project, i) => (
          <button
            aria-haspopup="dialog"
            aria-label={'Enlarge ' + project.title}
            className="group flex flex-col overflow-hidden rounded-lg border border-neutral-600 bg-neutral-900 text-left hover:border-orange-300 focus-visible:ring-2 focus-visible:ring-orange-300"
            key={project.title}
            onClick={event => {
              trigger.current = event.currentTarget;
              setIndex(i);
              dialog.current?.showModal();
            }}
            type="button">
            <Image alt="" className="aspect-square w-full" height={500} src={project.image} unoptimized width={500} />
            <span className="flex w-full items-start justify-between gap-1 p-2 text-sm font-medium leading-snug text-white [overflow-wrap:anywhere]">
              {project.title}
            </span>
          </button>
        ))}
      </div>
      <dialog
        aria-label="The Eye application screenshots"
        className="m-auto max-h-[95dvh] w-[34rem] max-w-[95vw] overflow-y-auto overscroll-contain rounded-xl border border-neutral-600 bg-neutral-900 text-white shadow-2xl backdrop:bg-black/80"
        onClick={e => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
        onClose={() => trigger.current?.focus({preventScroll: true})}
        onKeyDown={e => {
          if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
            e.preventDefault();
            move(e.key === 'ArrowLeft' ? -1 : 1);
          }
        }}
        ref={dialog}>
        <div className="px-3 pb-4 sm:px-5">
          <div className="sticky top-0 flex items-center gap-2 bg-neutral-900 py-2">
            <button
              aria-label="Close gallery"
              className={control + ' order-last ml-auto'}
              onClick={() => dialog.current?.close()}
              type="button">
              <XMarkIcon className="h-5 w-5" />
            </button>
            <button aria-label="Previous screenshot" className={control} onClick={() => move(-1)} type="button">
              <ChevronLeftIcon className="h-5 w-5" />
            </button>
            <span className="px-1 text-sm tabular-nums">
              {index + 1} / {projects.length}
            </span>
            <button aria-label="Next screenshot" className={control} onClick={() => move(1)} type="button">
              <ChevronRightIcon className="h-5 w-5" />
            </button>
          </div>
          <figure aria-atomic="true" aria-live="polite">
            <Image
              alt={current.title + ' screenshot detail'}
              className="mx-auto h-auto w-full max-w-[500px] rounded"
              height={500}
              loading="eager"
              src={current.image}
              unoptimized
              width={500}
            />
            <figcaption className="mt-3 text-sm leading-relaxed text-neutral-300">
              <strong className="mb-1 block text-lg text-white">{current.title}</strong>
              {'description' in current ? current.description : current.overlayText}
            </figcaption>
          </figure>
        </div>
      </dialog>
    </>
  );
});

export const ReportFlow = memo(function ReportFlow() {
  return (
    <figure className="rounded-xl border border-neutral-600 bg-neutral-900 p-4 sm:p-5">
      <figcaption className="mb-4 text-base font-semibold text-white">How a report gets its numbers</figcaption>
      {[false, true].map(after => (
        <div className={after ? 'mt-5 border-t border-neutral-700 pt-4' : ''} key={String(after)}>
          <p
            className={
              'mb-2 text-xs font-semibold uppercase tracking-widest ' + (after ? 'text-teal-200' : 'text-orange-300')
            }>
            {after ? 'After' : 'Before'}
          </p>
          <div className="flex flex-col items-center gap-2 text-center text-sm lg:flex-row">
            <span className="font-medium text-neutral-300">Data</span>
            <span aria-hidden="true" className="rotate-90 text-neutral-400 lg:rotate-0">
              →
            </span>
            {after && (
              <>
                <div className="relative w-full flex-1 rounded-md border border-teal-700 bg-teal-950 p-3 text-teal-50">
                  <strong className="block text-base text-teal-200">Tested tools</strong>Calculate the figures
                  <div className="mt-3 border-t border-teal-700 pt-2 text-sm">
                    I check key totals with independent SQL queries.
                  </div>
                </div>
                <span aria-hidden="true" className="rotate-90 text-teal-200 lg:rotate-0">
                  →
                </span>
              </>
            )}
            <div className="w-full flex-1 rounded-md border border-neutral-600 bg-neutral-800 p-3">
              <strong className="block text-base text-orange-200">Language model</strong>
              {after ? 'Explains the results' : 'Calculates the figures and explains the results'}
            </div>
            <span aria-hidden="true" className="rotate-90 text-neutral-400 lg:rotate-0">
              →
            </span>
            <span className="font-medium text-neutral-300">Report</span>
          </div>
        </div>
      ))}
    </figure>
  );
});
