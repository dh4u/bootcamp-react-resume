import {Dialog, Transition} from '@headlessui/react';
import {Bars3BottomRightIcon, XMarkIcon} from '@heroicons/react/24/outline';
import classNames from 'classnames';
import {FC, Fragment, memo, useCallback, useEffect, useMemo, useRef, useState} from 'react';

import {SectionId} from '../../data/data';
import {useNavObserver} from '../../hooks/useNavObserver';

export const headerID = 'headerNav';

const Header: FC = memo(() => {
  const [currentSection, setCurrentSection] = useState<SectionId | null>(null);
  const navSections = useMemo(
    () => [
      SectionId.About,
      SectionId.Portfolio,
      SectionId.Experience,
      SectionId.Skills,
      SectionId.Education,
      SectionId.Contact,
    ],
    [],
  );

  useNavObserver(navSections.map(section => `#${section}`).join(','), setCurrentSection);

  return (
    <>
      <MobileNav currentSection={currentSection} navSections={navSections} />
      <DesktopNav currentSection={currentSection} navSections={navSections} />
    </>
  );
});

const DesktopNav: FC<{navSections: SectionId[]; currentSection: SectionId | null}> = memo(
  ({navSections, currentSection}) => {
    const baseClass =
      '-m-1.5 p-1.5 rounded-md font-bold first-letter:uppercase motion-safe:hover:transition-colors motion-safe:hover:duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 sm:hover:text-orange-200';
    const activeClass = classNames(baseClass, 'text-orange-300 underline underline-offset-4');
    const inactiveClass = classNames(baseClass, 'text-neutral-100');
    return (
      <header className="fixed top-0 z-50 hidden w-full bg-neutral-900/85 p-4 backdrop-blur sm:block" id={headerID}>
        <nav className="flex justify-center gap-x-5 md:gap-x-8">
          {navSections.map(section => (
            <NavItem
              activeClass={activeClass}
              current={section === currentSection}
              inactiveClass={inactiveClass}
              key={section}
              section={section}
            />
          ))}
        </nav>
      </header>
    );
  },
);

const MobileNav: FC<{navSections: SectionId[]; currentSection: SectionId | null}> = memo(
  ({navSections, currentSection}) => {
    const [isOpen, setIsOpen] = useState<boolean>(false);

    const destination = useRef<string | null>(null);
    useEffect(() => {
      if (!isOpen) return;
      const desktop = window.matchMedia('(min-width: 640px)');
      const closeOnResize = () => {
        if (desktop.matches) setIsOpen(false);
      };
      desktop.addEventListener('change', closeOnResize);
      return () => desktop.removeEventListener('change', closeOnResize);
    }, [isOpen]);

    const selectSection = useCallback((section: string) => {
      destination.current = section;
      setIsOpen(false);
    }, []);
    const focusDestination = () => {
      const id = destination.current;
      destination.current = null;
      // Let the dialog finish restoring focus to its trigger before moving to the chosen section.
      if (id)
        requestAnimationFrame(() =>
          requestAnimationFrame(() => document.getElementById(id)?.focus({preventScroll: true})),
        );
    };

    const baseClass =
      'px-3 py-2.5 rounded-md first-letter:uppercase motion-safe:transition-colors motion-safe:duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-500';
    const activeClass = classNames(baseClass, 'bg-neutral-900 text-white font-bold');
    const inactiveClass = classNames(baseClass, 'text-neutral-200 font-medium');
    return (
      <>
        <button
          aria-expanded={isOpen}
          aria-haspopup="dialog"
          aria-label="Open navigation menu"
          className="fixed right-2 top-2 z-40 rounded-md bg-orange-500 p-2 ring-offset-gray-800/60 hover:bg-orange-400 focus:outline-none focus:ring-0 focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 sm:hidden"
          onClick={() => setIsOpen(true)}
          type="button">
          <Bars3BottomRightIcon aria-hidden="true" className="h-8 w-8 text-neutral-900" />
        </button>
        <Transition.Root afterLeave={focusDestination} as={Fragment} show={isOpen}>
          <Dialog aria-label="Site navigation" as="div" className="fixed inset-0 z-[60] flex" onClose={setIsOpen}>
            <Transition.Child
              as={Fragment}
              enter="motion-safe:transition-opacity motion-safe:duration-300"
              enterFrom="motion-safe:opacity-0"
              enterTo="opacity-100"
              leave="motion-safe:transition-opacity motion-safe:duration-300"
              leaveFrom="opacity-100"
              leaveTo="motion-safe:opacity-0">
              <Dialog.Overlay className="fixed inset-0 bg-stone-900 bg-opacity-75" />
            </Transition.Child>
            <Transition.Child
              as={Fragment}
              enter="motion-safe:transition-transform motion-safe:ease-in-out motion-safe:duration-300"
              enterFrom="motion-safe:-translate-x-full"
              enterTo="translate-x-0"
              leave="motion-safe:transition-transform motion-safe:ease-in-out motion-safe:duration-300"
              leaveFrom="translate-x-0"
              leaveTo="motion-safe:-translate-x-full">
              <div className="relative w-4/5 max-w-sm overflow-y-auto overscroll-contain bg-stone-800 px-3 pb-6">
                <div className="flex items-center justify-between px-2 py-2 text-white">
                  <span className="font-semibold">Menu</span>
                  <button
                    aria-label="Close navigation menu"
                    className="rounded-md p-2.5 hover:bg-stone-700"
                    onClick={() => setIsOpen(false)}
                    type="button">
                    <XMarkIcon aria-hidden="true" className="h-6 w-6" />
                  </button>
                </div>
                <nav className="flex flex-col gap-y-1">
                  {navSections.map(section => (
                    <NavItem
                      activeClass={activeClass}
                      current={section === currentSection}
                      inactiveClass={inactiveClass}
                      key={section}
                      onClick={selectSection}
                      section={section}
                    />
                  ))}
                </nav>
              </div>
            </Transition.Child>
          </Dialog>
        </Transition.Root>
      </>
    );
  },
);

const NavItem: FC<{
  section: string;
  current: boolean;
  activeClass: string;
  inactiveClass: string;
  onClick?: (section: string) => void;
}> = memo(({section, current, inactiveClass, activeClass, onClick}) => {
  return (
    <a
      aria-current={current ? 'location' : undefined}
      className={classNames(current ? activeClass : inactiveClass)}
      href={`#${section}`}
      key={section}
      onClick={onClick ? () => onClick(section) : undefined}>
      {section === SectionId.Portfolio ? 'Case Studies' : section}
    </a>
  );
});

Header.displayName = 'Header';
export default Header;
