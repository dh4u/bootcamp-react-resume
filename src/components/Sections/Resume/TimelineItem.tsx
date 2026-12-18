import {FC, memo} from 'react';

import {TimelineItem} from '../../../data/dataDef';

const locationClass = 'min-w-0 text-sm font-medium italic';

const TimelineItem: FC<{item: TimelineItem; compact?: boolean}> = memo(({item, compact}) => {
  const {title, date, location, url, content} = item;
  return (
    <div
      className={`flex flex-col gap-4 border-t border-neutral-200 text-left first:border-t-0 first:pt-0 last:pb-0 ${compact ? 'py-3' : 'py-6'}`}>
      <div className="flex flex-col">
        <h3 className={compact ? 'font-bold' : 'text-xl font-bold'}>{title}</h3>
        <div className="flex items-center gap-x-2">
          {url ? (
            <a className={`link ${locationClass}`} href={url} rel="noopener noreferrer" target="_blank">
              {location}
            </a>
          ) : (
            <span className={locationClass}>{location}</span>
          )}
          <span aria-hidden="true">•</span>
          <span className="shrink-0 text-sm">{date}</span>
        </div>
      </div>
      {content}
    </div>
  );
});

TimelineItem.displayName = 'TimelineItem';
export default TimelineItem;
