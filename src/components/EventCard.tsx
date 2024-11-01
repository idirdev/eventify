import Link from "next/link";
import type { Event } from "@/lib/types";
import { formatShortDate, formatPrice, getCategoryColor, getCategoryIcon } from "@/lib/utils";

interface EventCardProps {
  event: Event;
}

export default function EventCard({ event }: EventCardProps) {
  const categoryColor = getCategoryColor(event.category);
  const categoryIcon = getCategoryIcon(event.category);
  const spotsLeft = event.maxAttendees - event.attendeeCount;
  const almostFull = spotsLeft / event.maxAttendees < 0.15;

  return (
    <Link href={`/events/${event.id}`} className="group">
      <article className="card flex h-full flex-col overflow-hidden transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-lg">
        {/* Image placeholder */}
        <div className="relative h-48 overflow-hidden bg-gradient-to-br from-primary-100 to-primary-200">
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-5xl opacity-50">{categoryIcon}</span>
          </div>

          {/* Category badge */}
          <div className="absolute left-3 top-3">
            <span className={`badge ${categoryColor}`}>
              {categoryIcon} {event.category}
            </span>
          </div>

          {/* Price badge */}
          <div className="absolute right-3 top-3">
            <span className="rounded-full bg-white/90 px-2.5 py-1 text-xs font-bold text-gray-900 shadow-sm backdrop-blur-sm">
              {formatPrice(event.price)}
            </span>
          </div>

          {/* Featured ribbon */}
          {event.featured && (
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-primary-600/80 to-transparent px-3 pb-2 pt-6">
              <span className="text-xs font-semibold text-white">Featured Event</span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="flex flex-1 flex-col p-4">
          {/* Date */}
          <div className="flex items-center gap-1.5 text-sm font-medium text-primary-600">
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
            </svg>
            <span>{formatShortDate(event.date)}</span>
            {event.date !== event.endDate && (
              <span>- {formatShortDate(event.endDate)}</span>
            )}
          </div>

          {/* Title */}
          <h3 className="mt-2 line-clamp-2 text-base font-bold text-gray-900 transition-colors group-hover:text-primary-600">
            {event.title}
          </h3>

          {/* Description */}
          <p className="mt-1.5 line-clamp-2 text-sm text-gray-500">
            {event.description}
          </p>

          {/* Venue */}
          <div className="mt-3 flex items-center gap-1.5 text-sm text-gray-500">
            <svg className="h-3.5 w-3.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
            </svg>
            <span className="truncate">{event.venue}, {event.city}</span>
          </div>

          {/* Footer */}
          <div className="mt-auto flex items-center justify-between border-t border-gray-100 pt-3 mt-3">
            <div className="flex items-center gap-1.5 text-sm text-gray-500">
              <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-1.053M18 8.625a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0z" />
              </svg>
              <span>{event.attendeeCount.toLocaleString()} attending</span>
            </div>
            {almostFull && (
              <span className="rounded-full bg-red-50 px-2 py-0.5 text-xs font-medium text-red-600">
                Almost full
              </span>
            )}
          </div>
        </div>
      </article>
    </Link>
  );
}
