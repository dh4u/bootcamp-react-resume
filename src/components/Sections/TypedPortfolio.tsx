import {ArrowTopRightOnSquareIcon} from '@heroicons/react/24/outline';
import classNames from 'classnames';
import Image from 'next/image';
import {FC, memo, useRef, useState} from 'react';

import {SectionId, typedPortfolioItems} from '../../data/data';
import {PaidProject, Project} from '../../data/dataDef';
import useDetectOutsideClick from '../../hooks/useDetectOutsideClick';
import GithubIcon from '../Icon/GithubIcon';
import Section from '../Layout/Section';

// ─── Main component ──────────────────────────────────────────────────────────

const TypedPortfolio: FC = memo(() => {
  const {featuredProjects, paidProjects, bootcampProjects} = typedPortfolioItems;

  return (
    <Section className="bg-neutral-900" sectionId={SectionId.Portfolio}>
      <div className="flex flex-col gap-y-12">
        <div>
          <h2 className="mb-8 text-center text-3xl font-bold text-white">Selected engineering projects</h2>
          <div className="grid gap-5 md:grid-cols-2">
            {featuredProjects.map(project => (
              <article className="flex flex-col rounded-lg bg-neutral-800 p-6" key={project.title}>
                <p className="text-xs font-semibold uppercase tracking-widest text-orange-300">{project.category}</p>
                <h3 className="mt-2 text-xl font-bold text-white">{project.title}</h3>
                <p className="mb-5 mt-3 flex-1 leading-relaxed text-neutral-200">{project.description}</p>
                <p className="border-t border-neutral-600 pt-3 text-sm text-neutral-300">{project.technology}</p>
              </article>
            ))}
          </div>
        </div>

        {/* ── CLR / Paid Work ───────────────────────────────────────────── */}
        {paidProjects.length > 0 && (
          <div className="flex flex-col gap-y-6">
            <div className="self-center text-center">
              <h2 className="text-xl font-bold text-white">The Eye — Council for Logistics Research</h2>
              <p className="mt-2 max-w-2xl text-sm text-neutral-400">
                Over 11 years, built and maintained an enterprise intranet from the ground up serving CLR and US Air
                Force clients. Stack: ColdFusion, JavaScript, HTML, CSS, MS SQL Server.
              </p>
            </div>
            <ProjectGallery projects={paidProjects} />
          </div>
        )}
        <details className="border-t border-neutral-700 pt-6">
          <summary className="cursor-pointer text-center text-xl font-bold text-white hover:text-orange-300">
            Bootcamp projects — HyperionDev, 2020
          </summary>
          <p className="mb-6 mt-2 text-center text-sm text-neutral-400">
            I built these {bootcampProjects.length} projects while studying full-stack web development.
          </p>
          <ProjectGallery projects={bootcampProjects} />
        </details>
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
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useDetectOutsideClick(ref, () => setOpen(false));

  return (
    <div ref={ref}>
      <button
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
          )}>
          {'description' in project ? project.description : project.overlayText}
          {project.technology && <span className="mt-2 hidden text-orange-300 sm:block">{project.technology}</span>}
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
