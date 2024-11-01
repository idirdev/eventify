"use client";

import { format } from "date-fns";
import Link from "next/link";
import type { CalendarDay } from "@/lib/types";
import { getCategoryColor, getCategoryIcon } from "@/lib/utils";

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

interface CalendarViewProps {
  days: CalendarDay[];
  currentMonth: Date;
  onPrevMonth: () => void;
  onNextMonth: () => void;
  onToday: () => void;
}

export default function CalendarView({
  days,
  currentMonth,
  onPrevMonth,
  onNextMonth,
  onToday,
}: CalendarViewProps) {
  return (
    <div className="card overflow-hidden">
      {/* Calendar header */}
      <div className="flex items-center justify-between border-b border-gray-200 bg-gray-50 px-4 py-3 sm:px-6">
        <h2 className="text-lg font-bold text-gray-900">
          {format(currentMonth, "MMMM yyyy")}
        </h2>
        <div className="flex items-center gap-2">
          <button
            onClick={onToday}
            className="rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-50"
          >
            Today
          </button>
          <button
            onClick={onPrevMonth}
            className="rounded-lg border border-gray-300 bg-white p-1.5 text-gray-600 hover:bg-gray-50"
            aria-label="Previous month"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
            </svg>
          </button>
          <button
            onClick={onNextMonth}
            className="rounded-lg border border-gray-300 bg-white p-1.5 text-gray-600 hover:bg-gray-50"
            aria-label="Next month"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
            </svg>
          </button>
        </div>
      </div>

      {/* Weekday headers */}
      <div className="grid grid-cols-7 border-b border-gray-200 bg-gray-50">
        {WEEKDAYS.map((day) => (
          <div
            key={day}
            className="py-2 text-center text-xs font-semibold uppercase tracking-wider text-gray-500"
          >
            {day}
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="grid grid-cols-7">
        {days.map((day, index) => {
          const dayNumber = format(day.date, "d");
          const hasEvents = day.events.length > 0;

          return (
            <div
              key={index}
              className={`
                min-h-[100px] border-b border-r border-gray-100 p-1.5 sm:min-h-[120px] sm:p-2
                ${!day.isCurrentMonth ? "bg-gray-50/50" : "bg-white"}
                ${index % 7 === 6 ? "border-r-0" : ""}
              `}
            >
              {/* Day number */}
              <div className="flex items-center justify-between">
                <span
                  className={`
                    inline-flex h-7 w-7 items-center justify-center rounded-full text-sm
                    ${day.isToday ? "bg-primary-600 font-bold text-white" : ""}
                    ${!day.isCurrentMonth ? "text-gray-300" : "text-gray-700"}
                    ${day.isCurrentMonth && !day.isToday ? "font-medium" : ""}
                  `}
                >
                  {dayNumber}
                </span>
                {hasEvents && (
                  <span className="hidden text-xs text-gray-400 sm:inline">
                    {day.events.length} event{day.events.length > 1 ? "s" : ""}
                  </span>
                )}
              </div>

              {/* Event dots for mobile */}
              {hasEvents && (
                <div className="mt-1 flex gap-0.5 sm:hidden">
                  {day.events.slice(0, 3).map((event) => (
                    <div
                      key={event.id}
                      className={`h-1.5 w-1.5 rounded-full ${
                        event.category === "Tech"
                          ? "bg-blue-500"
                          : event.category === "Music"
                          ? "bg-purple-500"
                          : event.category === "Business"
                          ? "bg-emerald-500"
                          : event.category === "Sports"
                          ? "bg-orange-500"
                          : event.category === "Art"
                          ? "bg-pink-500"
                          : "bg-amber-500"
                      }`}
                    />
                  ))}
                  {day.events.length > 3 && (
                    <span className="text-[10px] text-gray-400">+{day.events.length - 3}</span>
                  )}
                </div>
              )}

              {/* Event entries for desktop */}
              <div className="mt-1 hidden flex-col gap-0.5 sm:flex">
                {day.events.slice(0, 2).map((event) => (
                  <Link
                    key={event.id}
                    href={`/events/${event.id}`}
                    className={`
                      block truncate rounded px-1.5 py-0.5 text-xs font-medium transition-opacity hover:opacity-80
                      ${
                        event.category === "Tech"
                          ? "bg-blue-50 text-blue-700"
                          : event.category === "Music"
                          ? "bg-purple-50 text-purple-700"
                          : event.category === "Business"
                          ? "bg-emerald-50 text-emerald-700"
                          : event.category === "Sports"
                          ? "bg-orange-50 text-orange-700"
                          : event.category === "Art"
                          ? "bg-pink-50 text-pink-700"
                          : "bg-amber-50 text-amber-700"
                      }
                    `}
                    title={event.title}
                  >
                    {getCategoryIcon(event.category)} {event.title}
                  </Link>
                ))}
                {day.events.length > 2 && (
                  <span className="px-1.5 text-xs text-gray-400">
                    +{day.events.length - 2} more
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
