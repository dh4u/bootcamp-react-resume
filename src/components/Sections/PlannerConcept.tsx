import {FC, memo} from 'react';

const rows = [
  {room: 'North', start: 1, label: 'A', color: 'bg-sky-100 text-sky-900 border-sky-600'},
  {room: 'East', start: 2, label: 'B', color: 'bg-orange-100 text-orange-900 border-orange-600'},
  {room: 'West', start: 3, label: 'C', color: 'bg-teal-100 text-teal-900 border-teal-600'},
];

const PlannerConcept: FC = memo(() => (
  <figure className="overflow-hidden rounded-lg border border-neutral-600">
    <div className="flex flex-wrap items-center justify-between gap-2 bg-neutral-900 px-4 py-3 text-sm">
      <strong className="text-white">Planner concept</strong>
      <span className="text-neutral-300">Wireframe · Sample data</span>
    </div>
    <div className="bg-neutral-50 p-3 text-xs text-neutral-700 sm:p-5 sm:text-sm">
      <div className="grid grid-cols-5 pb-2 text-center font-medium">
        <span className="text-left">Room</span>
        {[1, 2, 3, 4].map(week => (
          <span key={week}>Wk {week}</span>
        ))}
      </div>
      {rows.map(({room, start, label, color}) => (
        <div className="grid grid-cols-5 items-center border-t border-neutral-200 py-2" key={room}>
          <strong>{room}</strong>
          <div className="col-span-4 grid grid-cols-4">
            <span
              className={`mx-1 rounded border-l-4 py-2 text-center font-medium ${color}`}
              style={{gridColumn: `${start} / span 2`}}>
              Cycle {label}
              <span className="sr-only">
                , weeks {start} and {start + 1}
              </span>
            </span>
          </div>
        </div>
      ))}
    </div>
    <figcaption className="bg-neutral-900 px-4 py-3 text-sm leading-relaxed text-neutral-300">
      This fictional example shows how the base planner could display overlapping cycles across rooms. The eight-minute
      demo added a separate feature.
    </figcaption>
  </figure>
));

PlannerConcept.displayName = 'PlannerConcept';
export default PlannerConcept;
