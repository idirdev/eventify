"use client";

import { useState } from "react";
import { useEvents } from "@/hooks/useEvents";
import EventGrid from "@/components/EventGrid";
import CategoryFilter from "@/components/CategoryFilter";
import CalendarView from "@/components/CalendarView";
import type { Category } from "@/lib/types";

type ViewMode = "grid" | "calendar";

const DATE_OPTIONS = [
  { value: "all", label: "Any Date" },
  { value: "today", label: "Today" },
  { value: "this-week", label: "This Week" },
  { value: "this-month", label: "This Month" },
] as const;

const PRICE_OPTIONS = [
  { value: "all", label: "Any Price" },
  { value: "free", label: "Free" },
  { value: "under-25", label: "Under $25" },
  { value: "under-50", label: "Under $50" },
  { value: "under-100", label: "Under $100" },
  { value: "100-plus", label: "$100+" },
] as const;

export default function EventsPage() {
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const {
    events: filteredEvents,
    filters,
    updateFilter,
    resetFilters,
    totalResults,
    hasActiveFilters,
    calendarDays,
    currentMonth,
    goToNextMonth,
    goToPrevMonth,
    goToToday,
  } = useEvents();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Page Header */}
      <div className="border-b border-gray-200 bg-white">
        <div className="container-main py-8">
          <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            Browse Events
          </h1>
          <p className="mt-2 text-lg text-gray-500">
            Discover amazing events happening near you and around the world
          </p>
        </div>
      </div>

      <div className="container-main py-8">
        {/* Search and view toggle */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          {/* Search */}
          <div className="relative max-w-md flex-1">
            <svg
              className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
              />
            </svg>
            <input
              type="text"
              placeholder="Search events, venues, cities..."
              value={filters.search}
              onChange={(e) => updateFilter("search", e.target.value)}
              className="input-field pl-10"
            />
          </div>

          {/* View toggle */}
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-500">View:</span>
            <div className="flex rounded-lg border border-gray-300 bg-white p-0.5">
              <button
                onClick={() => setViewMode("grid")}
                className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                  viewMode === "grid"
                    ? "bg-primary-600 text-white"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
                </svg>
              </button>
              <button
                onClick={() => setViewMode("calendar")}
                className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                  viewMode === "calendar"
                    ? "bg-primary-600 text-white"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Category Filter */}
        <div className="mt-6">
          <CategoryFilter
            selected={filters.category}
            onChange={(cat) => updateFilter("category", cat)}
          />
        </div>

        {/* Date and Price Filters */}
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <select
            value={filters.dateRange}
            onChange={(e) =>
              updateFilter("dateRange", e.target.value as typeof filters.dateRange)
            }
            className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-700 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
          >
            {DATE_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>

          <select
            value={filters.priceRange}
            onChange={(e) =>
              updateFilter("priceRange", e.target.value as typeof filters.priceRange)
            }
            className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-700 focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
          >
            {PRICE_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>

          {hasActiveFilters && (
            <button
              onClick={resetFilters}
              className="inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-primary-600 hover:bg-primary-50"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
              Clear filters
            </button>
          )}

          <span className="ml-auto text-sm text-gray-500">
            {totalResults} event{totalResults !== 1 ? "s" : ""} found
          </span>
        </div>

        {/* Content */}
        <div className="mt-8">
          {viewMode === "grid" ? (
            <EventGrid
              events={filteredEvents}
              emptyMessage="Try adjusting your filters or search terms to find events."
            />
          ) : (
            <CalendarView
              days={calendarDays}
              currentMonth={currentMonth}
              onPrevMonth={goToPrevMonth}
              onNextMonth={goToNextMonth}
              onToday={goToToday}
            />
          )}
        </div>
      </div>
    </div>
  );
}
