"use client";

import { useState, useMemo } from "react";
import type { TicketType, TicketSelection } from "@/lib/types";
import { formatPrice, getAvailabilityLabel } from "@/lib/utils";

interface TicketSelectorProps {
  ticketTypes: TicketType[];
  onSelectionChange?: (selections: TicketSelection[], total: number) => void;
}

export default function TicketSelector({
  ticketTypes,
  onSelectionChange,
}: TicketSelectorProps) {
  const [selections, setSelections] = useState<Record<string, number>>(
    () => Object.fromEntries(ticketTypes.map((t) => [t.id, 0]))
  );

  const total = useMemo(() => {
    return ticketTypes.reduce((sum, ticket) => {
      return sum + ticket.price * (selections[ticket.id] || 0);
    }, 0);
  }, [selections, ticketTypes]);

  const totalQuantity = useMemo(() => {
    return Object.values(selections).reduce((sum, qty) => sum + qty, 0);
  }, [selections]);

  function updateQuantity(ticketId: string, delta: number) {
    setSelections((prev) => {
      const ticket = ticketTypes.find((t) => t.id === ticketId);
      if (!ticket) return prev;

      const current = prev[ticketId] || 0;
      const newQty = Math.max(0, Math.min(current + delta, ticket.maxPerOrder, ticket.available));
      const updated = { ...prev, [ticketId]: newQty };

      // Notify parent
      if (onSelectionChange) {
        const selectionArray = Object.entries(updated)
          .filter(([, qty]) => qty > 0)
          .map(([ticketTypeId, quantity]) => ({ ticketTypeId, quantity }));
        const newTotal = ticketTypes.reduce(
          (sum, t) => sum + t.price * (updated[t.id] || 0),
          0
        );
        onSelectionChange(selectionArray, newTotal);
      }

      return updated;
    });
  }

  return (
    <div className="card overflow-hidden">
      <div className="border-b border-gray-200 bg-gray-50 px-5 py-3">
        <h3 className="text-base font-bold text-gray-900">Select Tickets</h3>
      </div>

      <div className="divide-y divide-gray-100">
        {ticketTypes.map((ticket) => {
          const qty = selections[ticket.id] || 0;
          const soldOut = ticket.available === 0;
          const availLabel = getAvailabilityLabel(ticket.available, ticket.available + 100);

          return (
            <div
              key={ticket.id}
              className={`flex items-center justify-between gap-4 px-5 py-4 ${
                soldOut ? "opacity-50" : ""
              }`}
            >
              {/* Ticket info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <h4 className="text-sm font-semibold text-gray-900">
                    {ticket.name}
                  </h4>
                  {ticket.available < 20 && ticket.available > 0 && (
                    <span className="rounded-full bg-red-50 px-2 py-0.5 text-[10px] font-medium text-red-600">
                      {availLabel}
                    </span>
                  )}
                  {soldOut && (
                    <span className="rounded-full bg-gray-100 px-2 py-0.5 text-[10px] font-medium text-gray-500">
                      Sold Out
                    </span>
                  )}
                </div>
                <p className="mt-0.5 text-sm text-gray-500">{ticket.description}</p>
                <p className="mt-1 text-sm font-bold text-gray-900">
                  {formatPrice(ticket.price)}
                  {ticket.price > 0 && (
                    <span className="ml-1 text-xs font-normal text-gray-400">
                      per ticket
                    </span>
                  )}
                </p>
              </div>

              {/* Quantity controls */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => updateQuantity(ticket.id, -1)}
                  disabled={qty === 0 || soldOut}
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-gray-300 bg-white text-gray-600 transition-colors hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
                  aria-label={`Decrease ${ticket.name} quantity`}
                >
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 12h-15" />
                  </svg>
                </button>
                <span className="w-8 text-center text-sm font-semibold text-gray-900">
                  {qty}
                </span>
                <button
                  onClick={() => updateQuantity(ticket.id, 1)}
                  disabled={qty >= ticket.maxPerOrder || qty >= ticket.available || soldOut}
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-gray-300 bg-white text-gray-600 transition-colors hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
                  aria-label={`Increase ${ticket.name} quantity`}
                >
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                  </svg>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Total and CTA */}
      <div className="border-t border-gray-200 bg-gray-50 px-5 py-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-500">
              {totalQuantity} ticket{totalQuantity !== 1 ? "s" : ""} selected
            </p>
            <p className="text-xl font-bold text-gray-900">{formatPrice(total)}</p>
          </div>
          <button
            disabled={totalQuantity === 0}
            className="btn-primary disabled:cursor-not-allowed disabled:opacity-50"
          >
            <svg className="mr-1.5 h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 6v.75m0 3v.75m0 3v.75m0 3V18m-9-5.25h5.25M7.5 15h3M3.375 5.25c-.621 0-1.125.504-1.125 1.125v3.026a2.999 2.999 0 010 5.198v3.026c0 .621.504 1.125 1.125 1.125h17.25c.621 0 1.125-.504 1.125-1.125v-3.026a2.999 2.999 0 010-5.198V6.375c0-.621-.504-1.125-1.125-1.125H3.375z" />
            </svg>
            Register Now
          </button>
        </div>
      </div>
    </div>
  );
}
