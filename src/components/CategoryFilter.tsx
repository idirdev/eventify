"use client";

import { getCategoryColor, getCategoryIcon } from "@/lib/utils";
import type { Category } from "@/lib/types";

const categories: Array<Category | "All"> = [
  "All",
  "Tech",
  "Music",
  "Business",
  "Sports",
  "Art",
  "Food",
];

interface CategoryFilterProps {
  selected: Category | "All";
  onChange: (category: Category | "All") => void;
  counts?: Record<string, number>;
}

export default function CategoryFilter({
  selected,
  onChange,
  counts,
}: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((category) => {
        const isSelected = selected === category;
        const isAll = category === "All";
        const count = counts?.[category];

        return (
          <button
            key={category}
            onClick={() => onChange(category)}
            className={`
              inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-sm font-medium
              transition-all duration-200
              ${
                isSelected
                  ? isAll
                    ? "border-primary-300 bg-primary-50 text-primary-700 shadow-sm"
                    : `${getCategoryColor(category)} shadow-sm`
                  : "border-gray-200 bg-white text-gray-600 hover:border-gray-300 hover:bg-gray-50"
              }
            `}
          >
            {!isAll && <span className="text-base">{getCategoryIcon(category)}</span>}
            {isAll && (
              <svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z"
                />
              </svg>
            )}
            <span>{category}</span>
            {count !== undefined && (
              <span
                className={`ml-0.5 rounded-full px-1.5 py-0.5 text-xs ${
                  isSelected
                    ? "bg-white/60 text-inherit"
                    : "bg-gray-100 text-gray-500"
                }`}
              >
                {count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
