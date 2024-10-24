export type Category =
  | "Tech"
  | "Music"
  | "Business"
  | "Sports"
  | "Art"
  | "Food";

export interface Speaker {
  id: string;
  name: string;
  title: string;
  bio: string;
  avatarUrl: string;
}

export interface TicketType {
  id: string;
  name: string;
  price: number;
  description: string;
  maxPerOrder: number;
  available: number;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  date: string;
  endDate: string;
  time: string;
  venue: string;
  address: string;
  city: string;
  imageUrl: string;
  category: Category;
  price: number;
  isFree: boolean;
  attendeeCount: number;
  maxAttendees: number;
  speakers: Speaker[];
  ticketTypes: TicketType[];
  tags: string[];
  organizer: string;
  featured: boolean;
}

export interface TicketSelection {
  ticketTypeId: string;
  quantity: number;
}

export interface EventFilters {
  category: Category | "All";
  dateRange: "all" | "today" | "this-week" | "this-month";
  priceRange: "all" | "free" | "under-25" | "under-50" | "under-100" | "100-plus";
  search: string;
}

export interface CalendarDay {
  date: Date;
  isCurrentMonth: boolean;
  isToday: boolean;
  events: Event[];
}
