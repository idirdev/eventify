import { notFound } from "next/navigation";
import Link from "next/link";
import { events, getEventById } from "@/lib/events";
import {
  formatDate,
  formatPrice,
  getCategoryColor,
  getCategoryIcon,
  getEventStatus,
  getStatusColor,
} from "@/lib/utils";
import SpeakerCard from "@/components/SpeakerCard";
import TicketSelector from "@/components/TicketSelector";

interface EventDetailPageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return events.map((event) => ({ id: event.id }));
}

export async function generateMetadata({ params }: EventDetailPageProps) {
  const { id } = await params;
  const event = getEventById(id);
  if (!event) return { title: "Event Not Found" };
  return {
    title: `${event.title} | Eventify`,
    description: event.description,
  };
}

export default async function EventDetailPage({ params }: EventDetailPageProps) {
  const { id } = await params;
  const event = getEventById(id);

  if (!event) {
    notFound();
  }

  const status = getEventStatus(event.date);
  const statusColor = getStatusColor(status);
  const categoryColor = getCategoryColor(event.category);
  const categoryIcon = getCategoryIcon(event.category);
  const spotsLeft = event.maxAttendees - event.attendeeCount;
  const fillPercentage = Math.round(
    (event.attendeeCount / event.maxAttendees) * 100
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Banner */}
      <div className="relative h-64 overflow-hidden bg-gradient-to-br from-primary-500 via-primary-600 to-primary-800 sm:h-80 lg:h-96">
        {/* Pattern overlay */}
        <div className="absolute inset-0 opacity-10">
          <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="banner-pattern" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
                <circle cx="30" cy="30" r="2" fill="white" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#banner-pattern)" />
          </svg>
        </div>

        {/* Large category icon */}
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-[120px] opacity-20 sm:text-[160px]">
            {categoryIcon}
          </span>
        </div>

        {/* Breadcrumb */}
        <div className="container-main relative pt-6">
          <nav className="flex items-center gap-2 text-sm text-white/70">
            <Link href="/" className="hover:text-white">
              Home
            </Link>
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
            </svg>
            <Link href="/events" className="hover:text-white">
              Events
            </Link>
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
            </svg>
            <span className="text-white">{event.title}</span>
          </nav>
        </div>

        {/* Gradient overlay at bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-gray-50 to-transparent" />
      </div>

      {/* Content */}
      <div className="container-main -mt-20 relative z-10 pb-16">
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Title card */}
            <div className="card p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2">
                <span className={`badge ${categoryColor}`}>
                  {categoryIcon} {event.category}
                </span>
                <span className={`badge ${statusColor}`}>
                  {status.charAt(0).toUpperCase() + status.slice(1)}
                </span>
                {event.isFree && (
                  <span className="badge border-green-200 bg-green-100 text-green-700">
                    Free Event
                  </span>
                )}
              </div>

              <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl lg:text-4xl">
                {event.title}
              </h1>

              <p className="mt-3 text-lg text-gray-500">{event.description}</p>

              {/* Key details grid */}
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {/* Date & Time */}
                <div className="flex items-start gap-3 rounded-lg bg-gray-50 p-4">
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-primary-100">
                    <svg className="h-5 w-5 text-primary-600" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">
                      {formatDate(event.date)}
                    </p>
                    {event.date !== event.endDate && (
                      <p className="mt-0.5 text-sm text-gray-500">
                        to {formatDate(event.endDate)}
                      </p>
                    )}
                    <p className="mt-0.5 text-sm text-gray-500">{event.time}</p>
                  </div>
                </div>

                {/* Venue */}
                <div className="flex items-start gap-3 rounded-lg bg-gray-50 p-4">
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-primary-100">
                    <svg className="h-5 w-5 text-primary-600" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">
                      {event.venue}
                    </p>
                    <p className="mt-0.5 text-sm text-gray-500">
                      {event.address}
                    </p>
                    <p className="text-sm text-gray-500">{event.city}</p>
                  </div>
                </div>
              </div>

              {/* Attendance bar */}
              <div className="mt-6 rounded-lg border border-gray-200 p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
                    </svg>
                    <span className="text-sm font-medium text-gray-700">
                      {event.attendeeCount.toLocaleString()} / {event.maxAttendees.toLocaleString()} attendees
                    </span>
                  </div>
                  <span className="text-sm text-gray-500">
                    {spotsLeft.toLocaleString()} spots left
                  </span>
                </div>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-gray-200">
                  <div
                    className={`h-full rounded-full transition-all ${
                      fillPercentage > 85
                        ? "bg-red-500"
                        : fillPercentage > 60
                        ? "bg-amber-500"
                        : "bg-primary-500"
                    }`}
                    style={{ width: `${fillPercentage}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="card mt-6 p-6 sm:p-8">
              <h2 className="text-xl font-bold text-gray-900">About This Event</h2>
              <div className="mt-4 space-y-4 text-base leading-relaxed text-gray-600">
                {event.longDescription.split(". ").reduce((acc: string[][], sentence, i) => {
                  const paragraphIndex = Math.floor(i / 3);
                  if (!acc[paragraphIndex]) acc[paragraphIndex] = [];
                  acc[paragraphIndex].push(sentence);
                  return acc;
                }, []).map((sentences, i) => (
                  <p key={i}>{sentences.join(". ")}{!sentences[sentences.length - 1].endsWith(".") ? "." : ""}</p>
                ))}
              </div>

              {/* Tags */}
              {event.tags.length > 0 && (
                <div className="mt-6 flex flex-wrap gap-2 border-t border-gray-100 pt-6">
                  {event.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Speakers */}
            {event.speakers.length > 0 && (
              <div className="mt-6">
                <h2 className="text-xl font-bold text-gray-900">
                  {event.category === "Music" ? "Performers" : "Speakers & Hosts"}
                </h2>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  {event.speakers.map((speaker) => (
                    <SpeakerCard key={speaker.id} speaker={speaker} />
                  ))}
                </div>
              </div>
            )}

            {/* Organizer */}
            <div className="card mt-6 p-6">
              <h2 className="text-lg font-bold text-gray-900">Organized by</h2>
              <div className="mt-3 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-100">
                  <svg className="h-6 w-6 text-primary-600" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" />
                  </svg>
                </div>
                <div>
                  <p className="font-semibold text-gray-900">{event.organizer}</p>
                  <p className="text-sm text-gray-500">Event Organizer</p>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              {/* Price card */}
              <div className="card p-6 text-center">
                <p className="text-sm text-gray-500">Starting from</p>
                <p className="mt-1 text-4xl font-extrabold text-gray-900">
                  {formatPrice(event.price)}
                </p>
                {!event.isFree && (
                  <p className="mt-1 text-sm text-gray-400">per person</p>
                )}
              </div>

              {/* Ticket selector */}
              <TicketSelector ticketTypes={event.ticketTypes} />

              {/* Share */}
              <div className="card p-5">
                <h3 className="text-sm font-semibold text-gray-900">
                  Share this event
                </h3>
                <div className="mt-3 flex gap-2">
                  <button className="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-200 text-gray-500 transition-colors hover:bg-gray-50 hover:text-gray-700">
                    <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                    </svg>
                  </button>
                  <button className="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-200 text-gray-500 transition-colors hover:bg-gray-50 hover:text-gray-700">
                    <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                      <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
                    </svg>
                  </button>
                  <button className="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-200 text-gray-500 transition-colors hover:bg-gray-50 hover:text-gray-700">
                    <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    </svg>
                  </button>
                  <button className="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-200 text-gray-500 transition-colors hover:bg-gray-50 hover:text-gray-700">
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m13.35-.622l1.757-1.757a4.5 4.5 0 00-6.364-6.364l-4.5 4.5a4.5 4.5 0 001.242 7.244" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
