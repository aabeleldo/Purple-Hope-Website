'use client';

import { useRef } from 'react';

type CampaignEvent = {
  title: string;
  location: string;
  description: string;
  raised: number;
  highlight: string;
  link: string;
  image?: string;
};

// Add new events to the top of this array
const events: CampaignEvent[] = [
  {
    title: 'Classroom Challenge',
    location: 'STA',
    description:
      'For two weeks, period 1 classrooms at STA went head to head to see who could raise the most for pancreatic cancer care and research.',
    raised: 275,
    highlight: '5 classes competed',
    link: 'https://lhsf.donordrive.com/events/1035',
    image: '/images/sta.png',
  },
];

export default function Events() {
  const trackRef = useRef<HTMLDivElement>(null);

  const slide = (direction: -1 | 1) => {
    const track = trackRef.current;
    const card = track?.firstElementChild as HTMLElement | null;
    if (!track || !card) return;
    track.scrollBy({ left: direction * (card.offsetWidth + 24), behavior: 'smooth' });
  };

  return (
<section id="events" className="bg-zinc-800 text-white py-24 px-6 md:px-10 scroll-mt-20">      <div className="max-w-7xl mx-auto">
        <div className="flex items-end justify-between mb-12">
          <div>
            <h2 className="text-4xl md:text-6xl leading-tight mb-6" style={{ fontFamily: 'var(--font-bebas)' }}>
              Our Events
            </h2>
            <div className="w-16 h-1 bg-purple-500" />
          </div>
          {events.length > 1 && (
            <div className="flex gap-3">
              <button onClick={() => slide(-1)} aria-label="Previous event" className="w-11 h-11 rounded-full border border-zinc-600 hover:border-purple-500 transition-colors">←</button>
              <button onClick={() => slide(1)} aria-label="Next event" className="w-11 h-11 rounded-full border border-zinc-600 hover:border-purple-500 transition-colors">→</button>
            </div>
          )}
        </div>

        <div ref={trackRef} className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {events.map((event) => (
            <article key={event.link} className="snap-start shrink-0 w-[85%] sm:w-[400px] flex flex-col bg-zinc-800 border border-zinc-700 hover:border-purple-500 rounded-2xl overflow-hidden transition-colors">
              {event.image ? (
                <img src={event.image} alt={event.title} className="h-48 w-full object-cover" />
              ) : (
                <div className="h-48 flex items-center justify-center bg-gradient-to-br from-purple-700 to-blue-500">
                  <span className="text-7xl tracking-wider text-white/90" style={{ fontFamily: 'var(--font-bebas)' }}>
                    {event.location}
                  </span>
                </div>
              )}
              <div className="p-6 flex flex-col flex-1">
                <p className="text-xs uppercase tracking-widest text-purple-400 mb-2">{event.location}</p>
                <h3 className="text-3xl mb-3" style={{ fontFamily: 'var(--font-bebas)' }}>{event.title}</h3>
                <p className="text-gray-300 text-sm leading-relaxed mb-6 flex-1">{event.description}</p>
                <div className="flex items-end justify-between border-t border-zinc-700 pt-4 mb-6">
                  <div>
                    <p className="text-3xl font-black text-purple-400">${event.raised.toLocaleString()}</p>
                    <p className="text-xs uppercase tracking-widest text-gray-400">Raised</p>
                  </div>
                  <p className="text-sm text-gray-400">{event.highlight}</p>
                </div>
                <a href={event.link} target="_blank" rel="noopener noreferrer" className="text-center bg-gradient-to-r from-purple-600 to-blue-400 hover:opacity-90 rounded-full py-3 font-bold uppercase text-sm tracking-wide transition-opacity">
                  View Event
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}