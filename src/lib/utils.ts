import { format, isToday, isTomorrow, isPast, isFuture, parseISO } from "date-fns";

export function formatDate(dateString: string): string {
  const date = parseISO(dateString);
  if (isToday(date)) return `Today, ${format(date, "h:mm a")}`;
  if (isTomorrow(date)) return `Tomorrow, ${format(date, "h:mm a")}`;
  return format(date, "EEE, MMM d, yyyy 'at' h:mm a");
}

export function formatShortDate(dateString: string): string {
  return format(parseISO(dateString), "MMM d");
}

export function formatCalendarDate(date: Date): string {
  return format(date, "yyyy-MM-dd");
}

export function formatPrice(price: number): string {
  if (price === 0) return "Free";
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(price);
}

export function getEventStatus(
  dateString: string
): "upcoming" | "ongoing" | "past" {
  const date = parseISO(dateString);
  if (isPast(date)) return "past";
  if (isFuture(date)) return "upcoming";
  return "ongoing";
}

export function getStatusColor(status: "upcoming" | "ongoing" | "past"): string {
  switch (status) {
    case "upcoming":
      return "bg-green-100 text-green-800";
    case "ongoing":
      return "bg-blue-100 text-blue-800";
    case "past":
      return "bg-gray-100 text-gray-600";
  }
}

export function getCategoryColor(category: string): string {
  const colors: Record<string, string> = {
    Tech: "bg-blue-100 text-blue-700 border-blue-200",
    Music: "bg-purple-100 text-purple-700 border-purple-200",
    Business: "bg-emerald-100 text-emerald-700 border-emerald-200",
    Sports: "bg-orange-100 text-orange-700 border-orange-200",
    Art: "bg-pink-100 text-pink-700 border-pink-200",
    Food: "bg-amber-100 text-amber-700 border-amber-200",
  };
  return colors[category] || "bg-gray-100 text-gray-700 border-gray-200";
}

export function getCategoryIcon(category: string): string {
  const icons: Record<string, string> = {
    Tech: "💻",
    Music: "🎵",
    Business: "💼",
    Sports: "⚽",
    Art: "🎨",
    Food: "🍕",
  };
  return icons[category] || "📌";
}

export function calculateTotal(
  selections: { ticketTypeId: string; quantity: number }[],
  ticketTypes: { id: string; price: number }[]
): number {
  return selections.reduce((total, sel) => {
    const ticket = ticketTypes.find((t) => t.id === sel.ticketTypeId);
    return total + (ticket?.price || 0) * sel.quantity;
  }, 0);
}

export function getAvailabilityLabel(available: number, max: number): string {
  const ratio = available / max;
  if (available === 0) return "Sold Out";
  if (ratio < 0.1) return "Almost Sold Out";
  if (ratio < 0.3) return "Selling Fast";
  return `${available} left`;
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim();
}
