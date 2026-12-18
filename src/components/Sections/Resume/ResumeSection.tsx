import {FC, memo, PropsWithChildren} from 'react';

const ResumeSection: FC<PropsWithChildren<{id: string; title: string}>> = memo(({id, title, children}) => {
  return (
    <section
      className="grid scroll-mt-16 grid-cols-1 gap-y-4 py-8 first:pt-0 first:scroll-mt-24 last:pb-0 md:grid-cols-4"
      id={id} tabIndex={-1}>
      <div className="col-span-1 flex justify-start">
        <div className="relative h-max md:sticky md:top-20 md:mr-4 md:w-min">
          <h2 className="text-xl font-bold uppercase text-neutral-800 sm:text-lg lg:text-xl">{title}</h2>
          <span className="absolute inset-x-0 -bottom-1 border-b-2 border-orange-500" />
        </div>
      </div>
      <div className="col-span-1 flex flex-col md:col-span-3">{children}</div>
    </section>
  );
});

ResumeSection.displayName = 'ResumeSection';
export default ResumeSection;
