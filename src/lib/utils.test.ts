import { describe, it, expect } from "vitest";
import {
  formatPrice,
  getEventStatus,
  getStatusColor,
  getCategoryColor,
  calculateTotal,
  getAvailabilityLabel,
  slugify,
} from "./utils";

describe("formatPrice", () => {
  it("returns 'Free' for zero price", () => {
    expect(formatPrice(0)).toBe("Free");
  });
  it("formats dollar amounts", () => {
    expect(formatPrice(25)).toContain("25");
  });
  it("formats large amounts", () => {
    expect(formatPrice(1000)).toContain("1,000");
  });
  it("formats cents", () => {
    const result = formatPrice(9.99);
    expect(result).toContain("9");
  });
});

describe("getEventStatus", () => {
  it("returns 'past' for past dates", () => {
    const pastDate = new Date(Date.now() - 2 * 86400000).toISOString();
    expect(getEventStatus(pastDate)).toBe("past");
  });
  it("returns 'upcoming' for future dates", () => {
    const futureDate = new Date(Date.now() + 2 * 86400000).toISOString();
    expect(getEventStatus(futureDate)).toBe("upcoming");
  });
});

describe("getStatusColor", () => {
  it("returns green class for upcoming", () => {
    expect(getStatusColor("upcoming")).toContain("green");
  });
  it("returns blue class for ongoing", () => {
    expect(getStatusColor("ongoing")).toContain("blue");
  });
  it("returns gray class for past", () => {
    expect(getStatusColor("past")).toContain("gray");
  });
});

describe("getCategoryColor", () => {
  it("returns blue for Tech", () => {
    expect(getCategoryColor("Tech")).toContain("blue");
  });
  it("returns purple for Music", () => {
    expect(getCategoryColor("Music")).toContain("purple");
  });
  it("returns emerald for Business", () => {
    expect(getCategoryColor("Business")).toContain("emerald");
  });
  it("returns gray for unknown category", () => {
    expect(getCategoryColor("Unknown")).toContain("gray");
  });
});

describe("calculateTotal", () => {
  const ticketTypes = [
    { id: "vip", price: 100 },
    { id: "general", price: 25 },
  ];

  it("calculates total for single ticket type", () => {
    expect(calculateTotal([{ ticketTypeId: "vip", quantity: 2 }], ticketTypes)).toBe(200);
  });
  it("calculates total for multiple ticket types", () => {
    const selections = [
      { ticketTypeId: "vip", quantity: 1 },
      { ticketTypeId: "general", quantity: 3 },
    ];
    expect(calculateTotal(selections, ticketTypes)).toBe(175);
  });
  it("returns 0 for empty selections", () => {
    expect(calculateTotal([], ticketTypes)).toBe(0);
  });
  it("skips unknown ticket type ids", () => {
    expect(calculateTotal([{ ticketTypeId: "unknown", quantity: 5 }], ticketTypes)).toBe(0);
  });
});

describe("getAvailabilityLabel", () => {
  it("returns 'Sold Out' when 0 available", () => {
    expect(getAvailabilityLabel(0, 100)).toBe("Sold Out");
  });
  it("returns 'Almost Sold Out' when <10% available", () => {
    expect(getAvailabilityLabel(5, 100)).toBe("Almost Sold Out");
  });
  it("returns 'Selling Fast' when <30% available", () => {
    expect(getAvailabilityLabel(20, 100)).toBe("Selling Fast");
  });
  it("returns count when >=30% available", () => {
    expect(getAvailabilityLabel(50, 100)).toBe("50 left");
  });
});

describe("slugify", () => {
  it("converts to lowercase with hyphens", () => {
    expect(slugify("Tech Conference 2026")).toBe("tech-conference-2026");
  });
  it("removes special characters", () => {
    expect(slugify("Event & Party!")).toContain("event");
  });
  it("collapses multiple hyphens", () => {
    expect(slugify("a--b---c")).toBe("a-b-c");
  });
});
