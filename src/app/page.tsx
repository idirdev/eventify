import Link from "next/link";
import { events, getFeaturedEvents } from "@/lib/events";
import EventCard from "@/components/EventCard";
import { getCategoryColor, getCategoryIcon } from "@/lib/utils";

const CATEGORIES = [
  { name: "Tech", label: "Tech & Conferences", count: events.filter((e) => e.category === "Tech").length },
  { name: "Music", label: "Music & Concerts", count: events.filter((e) => e.category === "Music").length },
  { name: "Business", label: "Business & Networking", count: events.filter((e) => e.category === "Business").length },
  { name: "Sports", label: "Sports & Fitness", count: events.filter((e) => e.category === "Sports").length },
  { name: "Art", label: "Art & Culture", count: events.filter((e) => e.category === "Art").length },
  { name: "Food", label: "Food & Drink", count: events.filter((e) => e.category === "Food").length },
];

const STATS = [
  { label: "Events Hosted", value: "10,000+", icon: "calendar" },
  { label: "Happy Attendees", value: "500K+", icon: "users" },
  { label: "Cities Worldwide", value: "120+", icon: "globe" },
  { label: "5-Star Reviews", value: "25K+", icon: "star" },
];

export default function HomePage() {
  const featured = getFeaturedEvents();
  const upcoming = events.slice(0, 6);

  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-600 via-primary-700 to-primary-900">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-10">
          <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="hero-pattern" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                <circle cx="20" cy="20" r="1.5" fill="white" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#hero-pattern)" />
          </svg>
        </div>

        <div className="container-main relative py-20 sm:py-28 lg:py-32">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium text-white backdrop-blur-sm">
              Trusted by 500,000+ event-goers
            </span>
            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Discover Events That{" "}
              <span className="bg-gradient-to-r from-amber-300 to-orange-400 bg-clip-text text-transparent">
                Inspire You
              </span>
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-primary-100 sm:text-xl">
              From tech conferences to music festivals, find your next
              unforgettable experience. Browse thousands of events happening
              near you and around the world.
            </p>
            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
              <Link href="/events" className="btn-accent px-8 py-3 text-base">
                Explore Events
              </Link>
              <button className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/10 px-8 py-3 text-base font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/20">
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                </svg>
                Create Event
              </button>
            </div>
          </div>
        </div>

        {/* Wave separator */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path d="M0 60V30C240 0 480 0 720 30C960 60 1200 60 1440 30V60H0Z" className="fill-gray-50" />
          </svg>
        </div>
      </section>

      {/* Featured Events */}
      <section className="container-main py-16 sm:py-20">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="section-title">Featured Events</h2>
            <p className="section-subtitle">
              Hand-picked experiences you do not want to miss
            </p>
          </div>
          <Link
            href="/events"
            className="hidden items-center gap-1 text-sm font-semibold text-primary-600 hover:text-primary-700 sm:inline-flex"
          >
            View all
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
            </svg>
          </Link>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </section>

      {/* Categories Grid */}
      <section className="bg-white py-16 sm:py-20">
        <div className="container-main">
          <div className="text-center">
            <h2 className="section-title">Browse by Category</h2>
            <p className="section-subtitle">
              Find the perfect event for every interest
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.name}
                href={`/events?category=${cat.name}`}
                className="group relative overflow-hidden rounded-xl border border-gray-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary-200 hover:shadow-lg"
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-xl ${getCategoryColor(cat.name)} text-2xl transition-transform duration-300 group-hover:scale-110`}
                  >
                    {getCategoryIcon(cat.name)}
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-gray-900">
                      {cat.label}
                    </h3>
                    <p className="mt-0.5 text-sm text-gray-500">
                      {cat.count} event{cat.count !== 1 ? "s" : ""} available
                    </p>
                  </div>
                </div>
                <svg
                  className="absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-300 transition-all group-hover:translate-x-1 group-hover:text-primary-500"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                </svg>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Events Carousel */}
      <section className="container-main py-16 sm:py-20">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="section-title">Upcoming Events</h2>
            <p className="section-subtitle">
              Do not miss out on these upcoming experiences
            </p>
          </div>
          <Link
            href="/events"
            className="hidden items-center gap-1 text-sm font-semibold text-primary-600 hover:text-primary-700 sm:inline-flex"
          >
            See all events
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
            </svg>
          </Link>
        </div>

        <div className="mt-8 flex gap-6 overflow-x-auto pb-4 scrollbar-hide sm:grid sm:grid-cols-2 sm:overflow-x-visible lg:grid-cols-3">
          {upcoming.map((event) => (
            <div key={event.id} className="min-w-[300px] flex-shrink-0 sm:min-w-0">
              <EventCard event={event} />
            </div>
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-primary-600">
        <div className="container-main py-14">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {STATS.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-white/10">
                  {stat.icon === "calendar" && (
                    <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
                    </svg>
                  )}
                  {stat.icon === "users" && (
                    <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-1.053M18 8.625a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0z" />
                    </svg>
                  )}
                  {stat.icon === "globe" && (
                    <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
                    </svg>
                  )}
                  {stat.icon === "star" && (
                    <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
                    </svg>
                  )}
                </div>
                <p className="text-3xl font-extrabold text-white">{stat.value}</p>
                <p className="mt-1 text-sm text-primary-200">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container-main py-16 sm:py-20">
        <div className="rounded-2xl bg-gradient-to-r from-primary-50 to-accent-50 p-8 text-center sm:p-12">
          <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">
            Ready to Create Your Own Event?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-gray-600">
            Whether it is a small workshop or a massive conference, Eventify
            gives you all the tools to plan, promote, and manage your event.
          </p>
          <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <button className="btn-primary px-8 py-3">
              Get Started Free
            </button>
            <button className="btn-secondary px-8 py-3">
              Learn More
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
