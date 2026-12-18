import {ChevronDownIcon, ChevronUpIcon} from '@heroicons/react/24/outline';
import classNames from 'classnames';
import Image from 'next/image';
import {FC, memo, ReactNode} from 'react';

import {caseStudies, SectionId, typedPortfolioItems} from '../../data/data';
import everest from '../../images/everest.webp';
import Section from '../Layout/Section';
import {ProjectGallery, ReportFlow} from './StudyPreview';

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
              <summary className="scroll-mt-16 cursor-pointer list-none rounded-lg focus-visible:ring-2 focus-visible:ring-orange-400 [&::-webkit-details-marker]:hidden">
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
                <button
                  aria-label={`Collapse case study: ${study.title}`}
                  className="ml-auto flex min-h-11 items-center gap-2 rounded px-2 text-sm font-semibold text-orange-300 hover:text-orange-200 hover:underline"
                  onClick={event => {
                    const card = event.currentTarget.closest('details');
                    const summary = card?.querySelector('summary');
                    if (!card || !summary) return;
                    card.open = false;
                    summary.focus({preventScroll: true});
                    summary.scrollIntoView({block: 'start', behavior: 'instant'});
                  }}
                  type="button">
                  <ChevronUpIcon aria-hidden="true" className="h-5 w-5" />
                  Collapse case study
                </button>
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

const Workflow = memo(function Workflow({category}: {category: string}) {
  if (category === 'Developer productivity') {
    return (
      <figure className="rounded-lg border border-neutral-600 bg-neutral-950 p-4">
        <figcaption className="mb-3 text-sm text-neutral-300">Fictional example · Wednesday’s work</figcaption>
        <div className="space-y-2 font-mono text-sm leading-relaxed">
          <p className="text-orange-300">$ /standup Wednesday</p>
          <p>Shipped · Fixed the date filter in the demo calendar.</p>
          <p>Reviewed by · Bender</p>
          <p className="text-teal-200">DEMO-12 → Done · PR #42</p>
        </div>
      </figure>
    );
  }
  if (category === 'AI engineering') return <ReportFlow />;
  if (category !== 'Systems modernization') return null;
  const steps = [
    ['Capture', 'Record the existing behavior'],
    ['Migrate', 'Update a module to Vue 3'],
    ['Compare', 'Check screens and role access'],
  ];
  return (
    <figure className="rounded-lg border border-neutral-600 bg-neutral-900 p-4">
      <figcaption className="mb-4 text-sm font-semibold text-neutral-300">
        Migration workflow · Simplified view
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
        Feedback loop · Add each issue, fix, and check to the skill for the next migration.
      </p>
    </figure>
  );
});
