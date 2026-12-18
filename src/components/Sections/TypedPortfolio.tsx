import {ArrowTopRightOnSquareIcon, ChevronDownIcon} from '@heroicons/react/24/outline';
import classNames from 'classnames';
import Image from 'next/image';
import {FC, memo, ReactNode, useId, useRef, useState} from 'react';

import {caseStudies, SectionId, typedPortfolioItems} from '../../data/data';
import {PaidProject, Project} from '../../data/dataDef';
import useDetectOutsideClick from '../../hooks/useDetectOutsideClick';
import everest from '../../images/everest.webp';
import GithubIcon from '../Icon/GithubIcon';
import Section from '../Layout/Section';

// ─── Main component ──────────────────────────────────────────────────────────

const TypedPortfolio: FC = memo(() => {
  return (
    <Section className="scroll-mt-14 bg-neutral-900" noPadding sectionId={SectionId.Portfolio}>
      <div className="relative flex min-h-[clamp(14rem,24vw,22rem)] items-end justify-center px-4 pb-8 sm:pb-10">
        <Image alt="" className="object-cover object-[50%_48%] 2xl:object-[50%_42%]" fill sizes="100vw" src={everest} />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-neutral-900" />
        <h2 className="relative text-center text-4xl font-bold text-white drop-shadow-md [text-wrap:balance] sm:text-5xl">
          Engineering Case Studies
        </h2>
      </div>
      <div className="px-4 pb-16 pt-4 md:pb-24 lg:px-8">
        <div className="mx-auto max-w-screen-lg space-y-4">
          {caseStudies.map(study => (
            <details className="group/study rounded-lg bg-neutral-800 text-neutral-200" key={study.title}>
              <summary className="cursor-pointer list-none rounded-lg focus-visible:ring-2 focus-visible:ring-orange-400 [&::-webkit-details-marker]:hidden">
                <h3 aria-label={study.title} className="flex items-center gap-3 p-5 sm:p-6">
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs font-semibold uppercase tracking-widest text-orange-300">
                      {study.category}
                    </span>
                    <span className="mt-2 block text-2xl font-bold leading-tight text-white [text-wrap:balance] sm:text-[26px]">
                      {study.title}
                    </span>
                    <span className="mt-2 block text-base leading-relaxed text-neutral-300 [text-wrap:pretty]">
                      {study.summary}
                    </span>
                  </span>
                  <ChevronDownIcon
                    aria-hidden="true"
                    className="h-5 w-5 shrink-0 text-orange-300 group-open/study:rotate-180"
                  />
                </h3>
              </summary>
              <div
                className={classNames(
                  'mx-5 space-y-5 pb-6 sm:mx-6',
                  !study.highlights && 'border-t border-neutral-600 pt-6',
                )}>
                {study.highlights && (
                  <ul className="grid gap-4 text-center sm:pb-1 md:grid-cols-3 lg:gap-6">
                    {study.highlights.map(({title, caption}) => (
                      <li
                        className="border-l-4 border-orange-500 bg-white px-3 py-5 text-neutral-900 lg:px-5"
                        key={title}>
                        <p className="text-xl font-bold leading-tight text-orange-700 [text-wrap:balance] lg:text-[22px]">
                          {title}
                        </p>
                        {caption && <p className="mt-2 text-sm leading-relaxed [text-wrap:balance]">{caption}</p>}
                      </li>
                    ))}
                  </ul>
                )}
                {(
                  study.sections ??
                  ([
                    ['The challenge', study.challenge],
                    ...(study.detail ? [[study.detail.label, study.detail.text]] : []),
                    ['My approach', study.approach, <Workflow category={study.category} key="workflow" />],
                    ...(study.gallery
                      ? [
                          [
                            'Application screenshots',
                            null,
                            <ProjectGallery key="gallery" projects={typedPortfolioItems[study.gallery]} />,
                          ],
                        ]
                      : []),
                    ['The result', study.result],
                    ['What I learned', study.lesson],
                  ] as [string, ReactNode, ReactNode?][])
                ).map(([label, text, illustration]) => (
                  <div className="grid gap-2 md:grid-cols-[12rem_1fr]" key={label}>
                    <h4 className="text-lg font-semibold text-white">{label}</h4>
                    <div className="min-w-0 space-y-4">
                      {text && <p className="max-w-prose leading-relaxed [text-wrap:pretty]">{text}</p>}
                      {illustration}
                    </div>
                  </div>
                ))}
                <p className="border-t border-neutral-600 pt-3 text-sm text-neutral-300">{study.technology}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
});

TypedPortfolio.displayName = 'TypedPortfolio';
export default TypedPortfolio;

type GalleryProject = PaidProject | Project;

const ProjectGallery: FC<{projects: GalleryProject[]}> = memo(({projects}) => (
  <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
    {projects.map(project => (
      <ProjectThumbnail key={project.title} project={project} />
    ))}
  </div>
));

const ProjectThumbnail: FC<{project: GalleryProject}> = memo(({project}) => {
  const descriptionId = useId();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useDetectOutsideClick(ref, () => setOpen(false));

  return (
    <div ref={ref}>
      <button
        aria-describedby={descriptionId}
        aria-expanded={open}
        aria-label={project.title}
        className="group relative block aspect-square w-full overflow-hidden rounded focus-visible:ring-2 focus-visible:ring-orange-400"
        onBlur={() => setOpen(false)}
        onClick={() => setOpen(!open)}
        type="button">
        <Image
          alt={project.title}
          className="h-full w-full object-cover object-top"
          height={250}
          src={project.image}
          unoptimized
          width={250}
        />
        <span
          className={classNames(
            'absolute inset-0 flex flex-col items-center justify-center bg-neutral-900/95 p-2 text-xs text-neutral-300 transition-opacity',
            open ? 'opacity-100' : 'opacity-0 [@media(hover:hover)]:group-hover:opacity-100',
          )}
          id={descriptionId}>
          {'description' in project ? project.description : project.overlayText}{' '}
          {project.technology && (
            <span className="sr-only text-orange-300 sm:not-sr-only sm:mt-2 sm:block">{project.technology}</span>
          )}
        </span>
      </button>
      <div className="mt-1 flex items-start gap-2 px-1 text-xs font-semibold text-neutral-300">
        <p className="flex-1">{project.title}</p>
        {project.GitHub && (
          <a
            aria-label={project.title + ' GitHub'}
            className="hover:text-orange-300"
            href={project.GitHub}
            rel="noopener noreferrer"
            target="_blank">
            <GithubIcon className="h-4 w-4" />
          </a>
        )}
        {project.demo && (
          <a
            aria-label={project.title + ' demo'}
            className="hover:text-orange-300"
            href={project.demo}
            rel="noopener noreferrer"
            target="_blank">
            <ArrowTopRightOnSquareIcon className="h-4 w-4" />
          </a>
        )}
      </div>
    </div>
  );
});

ProjectGallery.displayName = 'ProjectGallery';
ProjectThumbnail.displayName = 'ProjectThumbnail';

const Workflow = memo(function Workflow({category}: {category: string}) {
  if (category === 'Developer productivity') {
    return (
      <figure className="rounded-lg border border-neutral-600 bg-neutral-950 p-4">
        <figcaption className="mb-3 text-sm text-neutral-300">Fictional example · Tuesday’s work</figcaption>
        <div className="space-y-2 font-mono text-sm leading-relaxed">
          <p className="text-orange-300">$ /standup Wednesday</p>
          <p>Shipped · Fixed the date filter in the demo calendar.</p>
          <p>Reviewed by · Bender</p>
          <p className="text-teal-200">DEMO-12 → Done · PR #42</p>
        </div>
      </figure>
    );
  }
  const reporting = category === 'AI engineering';
  if (!reporting && category !== 'Systems modernization') return null;
  const steps = reporting
    ? [
        ['Tools', 'Query the data and calculate totals'],
        ['Model', 'Explain the results'],
      ]
    : [
        ['Capture', 'Record the existing behavior'],
        ['Migrate', 'Update a module to Vue 3'],
        ['Compare', 'Check screens and role access'],
      ];
  return (
    <figure className="rounded-lg border border-neutral-600 bg-neutral-900 p-4">
      <figcaption className="mb-4 text-sm font-semibold text-neutral-300">
        {reporting ? 'Report generation' : 'Migration workflow'} · Simplified view
      </figcaption>
      <ol className="flex flex-col gap-2 lg:flex-row">
        {steps.map(([title, action], index) => (
          <li className="flex flex-1 flex-col items-center gap-2 lg:flex-row" key={title}>
            {index > 0 && (
              <span aria-hidden="true" className="rotate-90 text-xl text-orange-300 lg:rotate-0">
                →
              </span>
            )}
            <div className="w-full flex-1 self-stretch rounded bg-neutral-800 p-3 text-sm">
              <strong className="mb-1 block text-base text-orange-300">{title}</strong>
              {action}
            </div>
          </li>
        ))}
      </ol>
      <p className="mt-3 border-l-2 border-teal-300 pl-3 text-sm leading-relaxed text-teal-100">
        {reporting
          ? 'Independent check · Compare key totals with separate SQL queries.'
          : 'Feedback loop · Add each issue, fix, and check to the skill for the next migration.'}
      </p>
    </figure>
  );
});
