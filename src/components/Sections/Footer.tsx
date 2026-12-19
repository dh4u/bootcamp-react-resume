import {ChevronUpIcon} from '@heroicons/react/24/solid';
import {FC, memo} from 'react';

import {SectionId} from '../../data/data';
import Socials from '../Socials';

const currentYear = new Date().getFullYear();

const Footer: FC = memo(() => (
  <footer className="relative bg-neutral-900 px-4 pb-6 pt-12 sm:px-8 sm:pb-8 sm:pt-14">
    <div className="absolute inset-x-0 -top-4 flex justify-center sm:-top-6">
      <a
        aria-label="Back to top"
        className="rounded-full bg-neutral-100 p-1 ring-white ring-offset-2 ring-offset-gray-700/80 focus:outline-none focus:ring-2 sm:p-2"
        href={`/#${SectionId.Hero}`}>
        <ChevronUpIcon className="h-6 w-6 bg-transparent sm:h-8 sm:w-8" />
      </a>
    </div>
    <div className="flex flex-col items-center gap-y-6">
      <div className="flex gap-x-4 text-neutral-500">
        <Socials />
      </div>

      <div className="space-y-1 text-center text-sm leading-relaxed text-neutral-300 [text-wrap:balance]">
        <p>I built this site with Next.js, React, TypeScript, and Tailwind CSS.</p>
        <p>AWS Amplify hosts the site. The contact form uses API Gateway, Lambda, and Amazon SES.</p>
      </div>

      <div className="space-y-2 text-center text-sm text-neutral-400">
        <p>© {currentYear} Scott Harvey · Photography via Pixabay</p>
        <p className="flex flex-wrap justify-center gap-x-5 gap-y-1">
          <span>
            Metro by{' '}
            <a
              className="link hover:text-white"
              href="https://pixabay.com/photos/train-metro-transit-lines-dc-7694919/">
              Sam Jotham Sutharson
            </a>
          </span>
          <span>
            Everest by{' '}
            <a
              className="link hover:text-white"
              href="https://pixabay.com/photos/mountain-panorama-snow-landscape-3297562/">
              Peter Anta
            </a>
          </span>
        </p>
      </div>
    </div>
  </footer>
));

Footer.displayName = 'Footer';
export default Footer;
