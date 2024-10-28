"use client";

import { useMemo, useState, useCallback } from "react";
import {
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  isSameMonth,
  isToday,
  format,
  parseISO,
  isWithinInterval,
  addMonths,
  subMonths,
} from "date-fns";
import { events } from "@/lib/events";
import type { Event, EventFilters, CalendarDay } from "@/lib/types";

export function useEvents() {
  const [filters, setFilters] = useState<EventFilters>({
    category: "All",
    dateRange: "all",
    priceRange: "all",
    search: "",
  });

  const [currentMonth, setCurrentMonth] = useState(new Date());

  const filteredEvents = useMemo(() => {
    return events.filter((event) => {
      // Category filter
      if (filters.category !== "All" && event.category !== filters.category) {
        return false;
      }

      // Search filter
      if (filters.search) {
        const query = filters.search.toLowerCase();
        const matchesSearch =
          event.title.toLowerCase().includes(query) ||
          event.description.toLowerCase().includes(query) ||
          event.venue.toLowerCase().includes(query) ||
          event.city.toLowerCase().includes(query) ||
          event.tags.some((tag) => tag.toLowerCase().includes(query));
        if (!matchesSearch) return false;
      }

      // Date range filter
      if (filters.dateRange !== "all") {
        const eventDate = parseISO(event.date);
        const now = new Date();
        const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

        switch (filters.dateRange) {
          case "today": {
            const tomorrow = new Date(today);
            tomorrow.setDate(tomorrow.getDate() + 1);
            if (eventDate < today || eventDate >= tomorrow) return false;
            break;
          }
          case "this-week": {
            const weekEnd = new Date(today);
            weekEnd.setDate(weekEnd.getDate() + (7 - weekEnd.getDay()));
            if (eventDate < today || eventDate > weekEnd) return false;
            break;
          }
          case "this-month": {
            const monthEnd = new Date(today.getFullYear(), today.getMonth() + 1, 0);
            if (eventDate < today || eventDate > monthEnd) return false;
            break;
          }
        }
      }

      // Price range filter
      if (filters.priceRange !== "all") {
        switch (filters.priceRange) {
          case "free":
            if (!event.isFree) return false;
            break;
          case "under-25":
            if (event.price > 25) return false;
            break;
          case "under-50":
            if (event.price > 50) return false;
            break;
          case "under-100":
            if (event.price > 100) return false;
            break;
          case "100-plus":
            if (event.price < 100) return false;
            break;
        }
      }

      return true;
    });
  }, [filters]);

  const calendarDays = useMemo((): CalendarDay[] => {
    const monthStart = startOfMonth(currentMonth);
    const monthEnd = endOfMonth(currentMonth);
    const calendarStart = startOfWeek(monthStart, { weekStartsOn: 0 });
    const calendarEnd = endOfWeek(monthEnd, { weekStartsOn: 0 });

    const days = eachDayOfInterval({ start: calendarStart, end: calendarEnd });

    return days.map((date) => {
      const dateStr = format(date, "yyyy-MM-dd");
      const dayEvents = filteredEvents.filter((event) => {
        const eventStart = event.date;
        const eventEnd = event.endDate;
        return dateStr >= eventStart && dateStr <= eventEnd;
      });

      return {
        date,
        isCurrentMonth: isSameMonth(date, currentMonth),
        isToday: isToday(date),
        events: dayEvents,
      };
    });
  }, [currentMonth, filteredEvents]);

  const goToNextMonth = useCallback(() => {
    setCurrentMonth((prev) => addMonths(prev, 1));
  }, []);

  const goToPrevMonth = useCallback(() => {
    setCurrentMonth((prev) => subMonths(prev, 1));
  }, []);

  const goToToday = useCallback(() => {
    setCurrentMonth(new Date());
  }, []);

  const updateFilter = useCallback(
    <K extends keyof EventFilters>(key: K, value: EventFilters[K]) => {
      setFilters((prev) => ({ ...prev, [key]: value }));
    },
    []
  );

  const resetFilters = useCallback(() => {
    setFilters({
      category: "All",
      dateRange: "all",
      priceRange: "all",
      search: "",
    });
  }, []);

  const totalResults = filteredEvents.length;
  const hasActiveFilters =
    filters.category !== "All" ||
    filters.dateRange !== "all" ||
    filters.priceRange !== "all" ||
    filters.search !== "";

  return {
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
  };
}
