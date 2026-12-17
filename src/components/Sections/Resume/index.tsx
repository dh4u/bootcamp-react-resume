import {FC, memo} from 'react';

import {education, experience, SectionId, skills} from '../../../data/data';
import Section from '../../Layout/Section';
import ResumeSection from './ResumeSection';
import TimelineItem from './TimelineItem';

const Resume: FC = memo(() => {
  return (
    <Section className="bg-neutral-100" sectionId={SectionId.Resume}>
      <div className="flex flex-col divide-y-2 divide-neutral-300">
        <ResumeSection id={SectionId.Experience} title="Experience">
          {experience.map((item, index) => (
            <TimelineItem item={item} key={`${item.title}-${index}`} />
          ))}
        </ResumeSection>
        <ResumeSection id={SectionId.Skills} title="Skills">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {skills.map(({name, description}) => (
              <div className="border-l-2 border-orange-500 pl-4" key={name}>
                <h3 className="font-bold">{name}</h3>
                <p className="mt-1 text-sm leading-relaxed text-neutral-700">{description}</p>
              </div>
            ))}
          </div>
        </ResumeSection>
        <ResumeSection id={SectionId.Education} title="Education & Certifications">
          {education.map((item, index) => (
            <TimelineItem compact item={item} key={`${item.title}-${index}`} />
          ))}
        </ResumeSection>
      </div>
    </Section>
  );
});

Resume.displayName = 'Resume';
export default Resume;
