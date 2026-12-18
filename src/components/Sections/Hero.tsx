import {ChevronDownIcon} from '@heroicons/react/24/outline';
import classNames from 'classnames';
import Image from 'next/image';
import {FC, memo} from 'react';

import {heroData, SectionId} from '../../data/data';
import Section from '../Layout/Section';
import Socials from '../Socials';
import styles from './Hero.module.css';

const Hero: FC = memo(() => {
  const {imageSrc, name, description, actions} = heroData;

  return (
    <Section noPadding sectionId={SectionId.Hero}>
      <div className={styles.hero}>
        <Image alt="" className={styles.photo} placeholder="blur" priority src={imageSrc} />
        <div className="z-10 max-w-screen-lg px-4 lg:px-0">
          <div
            className={classNames(
              styles.intro,
              'flex flex-col items-center gap-y-6 px-1 py-6 text-center [@media(max-height:740px)]:gap-y-3.5 lg:px-6',
            )}>
            <h1 className="text-4xl font-bold text-white sm:text-5xl lg:text-7xl">{name}</h1>
            {description}
            <div className={styles.actions}>
              <div className="flex gap-x-4 text-neutral-100">
                <Socials />
              </div>
              <div className="flex w-full flex-wrap justify-center gap-3">
                {actions.map(({href, text, primary, Icon}) => (
                  <a
                    className={classNames(
                      'flex items-center gap-x-2 whitespace-nowrap rounded-full border-2 bg-none px-4 py-2 text-sm font-medium text-white ring-offset-gray-700/80 hover:bg-gray-700/80 focus:outline-none focus:ring-2 focus:ring-offset-2 sm:text-base',
                      primary ? 'border-orange-500 ring-orange-500' : 'border-white ring-white',
                    )}
                    href={href}
                    key={text}>
                    {text}
                    {Icon && <Icon className="h-5 w-5 text-white sm:h-6 sm:w-6" />}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className={classNames(styles.arrow, 'absolute inset-x-0 bottom-6 z-10 flex justify-center')}>
          <a
            aria-label="Scroll to About Me"
            className="rounded-full bg-white p-1 ring-white ring-offset-2 ring-offset-gray-700/80 focus:outline-none focus:ring-2 sm:p-2"
            href={`/#${SectionId.About}`}>
            <ChevronDownIcon className="h-5 w-5 bg-transparent sm:h-6 sm:w-6" />
          </a>
        </div>
      </div>
    </Section>
  );
});

Hero.displayName = 'Hero';
export default Hero;
