import classNames from 'classnames';
import Image from 'next/image';
import {FC, memo} from 'react';

import {aboutData, SectionId} from '../../data/data';
import Section from '../Layout/Section';

const About: FC = memo(() => {
  const {profileImage0Src: profileImage0Src, profileImage1Src: profileImage1Src, description, aboutItems} = aboutData;
  return (
    <Section className="bg-neutral-800" sectionId={SectionId.About}>
      <div
        className={classNames('grid grid-cols-1 gap-y-4', {
          'sm:grid-cols-12': !!profileImage0Src || !!profileImage1Src,
        })}>
        <div className="flex justify-center gap-6 sm:col-span-3 sm:flex-col sm:justify-start">
          {!!profileImage0Src && (
            <div className="flex justify-center">
              <div className="relative h-28 w-28 overflow-hidden rounded-xl md:h-36 md:w-36">
                <Image alt="Scott in Nepal" className="h-full w-full object-cover" src={profileImage0Src} />
              </div>
            </div>
          )}
          {!!profileImage1Src && (
            <div className="flex justify-center">
              <div className="relative h-28 w-28 overflow-hidden rounded-xl md:h-36 md:w-36">
                <Image alt="Scott Harvey" className="h-full w-full object-cover" src={profileImage1Src} />
              </div>
            </div>
          )}
        </div>
        <div className="flex flex-col gap-y-6 sm:col-span-9">
          <div className="flex flex-col gap-y-2">
            <h2 className="text-2xl font-bold text-white">About Me</h2>
            <div
              className="prose prose-sm text-gray-300 sm:prose-base"
              dangerouslySetInnerHTML={{__html: description}}></div>
          </div>
          <ul className="grid grid-cols-1 gap-x-5 gap-y-3 [@media(min-width:960px)]:grid-cols-2">
            {aboutItems.map(({label, text, Icon, href}) => (
              <li className="col-span-1 flex items-start gap-x-2" key={label}>
                {Icon && <Icon className="h-5 w-5 shrink-0 text-white" />}
                <span className="text-sm font-bold text-white">{label}:</span>
                {href ? (
                  <a className="link text-sm text-gray-300" href={href} rel="noopener noreferrer" target="_blank">
                    {text}
                  </a>
                ) : (
                  <span className="text-sm text-gray-300">{text}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
});

About.displayName = 'About';
export default About;
