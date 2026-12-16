import {FC, memo} from 'react';

import {TimelineItem} from '../../../data/dataDef';

const TimelineItem: FC<{item: TimelineItem}> = memo(({item}) => {
  const {title, date, location, url, content} = item;
  return (
    <div className="flex flex-col pb-8 text-left last:pb-0">
      <div className="flex flex-col pb-4">
        <h2 className="text-xl font-bold">{title}</h2>
        <div className="flex items-center gap-x-2">
          {url ? (
            <a className="link" href={url} rel="noopener noreferrer" target="_blank">
              {location}
            </a>
          ) : (
            <span className="min-w-0 text-sm font-medium italic">{location}</span>
          )}
          <span>•</span>
          <span className="shrink-0 text-sm">{date}</span>
        </div>
      </div>
      {/* <div dangerouslySetInnerHTML={{ __html: content }}></div> */}
      {content}
    </div>
  );
});

TimelineItem.displayName = 'TimelineItem';
export default TimelineItem;
