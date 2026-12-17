import {ArrowTopRightOnSquareIcon, ChevronDownIcon} from '@heroicons/react/24/outline';
import classNames from 'classnames';
import Image from 'next/image';
import {FC, memo, ReactNode, useId, useRef, useState} from 'react';

import {caseStudies, SectionId, typedPortfolioItems} from '../../data/data';
import {PaidProject, Project} from '../../data/dataDef';
import useDetectOutsideClick from '../../hooks/useDetectOutsideClick';
import everest from '../../images/everest.jpg';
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
              <summary className="flex cursor-pointer items-center gap-4 rounded-lg p-5 focus-visible:ring-2 focus-visible:ring-orange-400 sm:p-6 [&::-webkit-details-marker]:hidden">
                <span className="flex-1">
                  <span className="block text-xs font-semibold uppercase tracking-widest text-orange-300">
                    {study.category}
                  </span>
                  <span className="mt-2 block text-[26px] font-bold leading-tight text-white [text-wrap:balance]">{study.title}</span>
                  <span className="mt-2 block text-base leading-relaxed text-neutral-300">{study.summary}</span>
                </span>
                <ChevronDownIcon
                  aria-hidden="true"
                  className="h-5 w-5 shrink-0 text-orange-300 group-open/study:rotate-180"
                />
              </summary>
              <div
                className={classNames(
                  'mx-5 space-y-5 pb-6 sm:mx-6',
                  !study.highlights && 'border-t border-neutral-600 pt-6',
                )}>
                {study.highlights && (
                  <ul className="grid gap-6 text-center sm:pb-1 md:grid-cols-3">
                    {study.highlights.map(({title, caption}) => (
                      <li className="border-l-4 border-orange-500 bg-white p-5 text-neutral-900" key={title}>
                        <h3 className="text-[22px] font-bold leading-tight text-orange-700 [text-wrap:balance]">{title}</h3>
                        {caption && <p className="mt-2 text-sm leading-relaxed [text-wrap:balance]">{caption}</p>}
                      </li>
                    ))}
                  </ul>
                )}
                {(study.sections ?? (
                  [
                    ['The challenge', study.challenge],
                    ...(study.detail ? [[study.detail.label, study.detail.text]] : []),
                    [
                      'My approach',
                      study.approach,
                      study.gallery && (
                        <div className="space-y-4" key="gallery">
                          <h3 className="font-semibold text-white">Application screenshots</h3>
                          <ProjectGallery projects={typedPortfolioItems[study.gallery]} />
                        </div>
                      ),
                    ],
                    ['The result', study.result],
                    ['What I learned', study.lesson],
                  ] as [string, ReactNode, ReactNode?][]
                )).map(([label, text, illustration]) => (
                  <div className="grid gap-2 md:grid-cols-[12rem_1fr]" key={label}>
                    <h3 className="text-lg font-semibold text-white">{label}</h3>
                    <p className="max-w-prose leading-relaxed">{text}</p>
                    {illustration && <div className={classNames('mt-2', study.gallery ? 'md:col-span-2' : 'md:col-start-2')}>
                      {illustration}
                    </div>}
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
  <div className="-mx-2 flex flex-wrap justify-center gap-y-4">
    {projects.map(project => (
      <div className="w-1/2 px-2 md:w-1/3 lg:w-1/4" key={project.title}>
        <ProjectThumbnail project={project} />
      </div>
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
        <h3 className="flex-1">{project.title}</h3>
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
