import { ArrowRight, Calendar, MapPin } from 'lucide-react';
import type { BeyondEvent } from '../../data/events';
import { EditorialImage } from './EditorialImage';

interface EventCardProps {
  event: BeyondEvent;
  onSelect?: (event: BeyondEvent) => void;
}

export function EventCard({ event, onSelect }: EventCardProps) {
  return (
    <article className="group flex flex-col border border-[#E9EAE8] bg-white transition-colors duration-200 hover:border-[#071B46]/30">
      <div className="aspect-[16/10] w-full overflow-hidden">
        <EditorialImage
          src={event.image}
          alt={event.imageAlt}
          hoverZoom
          className="h-full w-full"
        />
      </div>

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          {/* Unboxed clean metadata line */}
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[#4B5563]">
            <span className="font-semibold text-[#071B46]">{event.category}</span>
            <span aria-hidden="true">&middot;</span>
            <span>{event.registrationStatus}</span>
          </div>

          <h3 className="mt-3 font-display text-2xl font-bold text-[#071B46] leading-snug">
            {event.title}
          </h3>

          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#4B5563]">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-[#071B46]" aria-hidden="true" />
              <span>
                {event.date}
                {event.time ? ` · ${event.time}` : ''}
              </span>
            </span>
            {event.location && (
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#071B46]" aria-hidden="true" />
                <span>{event.location}</span>
              </span>
            )}
          </div>

          <p className="mt-4 text-sm text-[#4B5563] leading-relaxed">{event.shortDescription}</p>
        </div>

        <div className="mt-6 pt-4 border-t border-[#E9EAE8]">
          {onSelect ? (
            <button
              type="button"
              onClick={() => onSelect(event)}
              className="editorial-link text-sm font-semibold text-[#071B46] hover:text-[#102754] cursor-pointer"
            >
              <span>View Details</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : null}
        </div>
      </div>
    </article>
  );
}
