import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  CalendarDays,
  MapPin,
  Search,
  SlidersHorizontal,
  Sparkles,
  Users,
  Clock3,
} from 'lucide-react';
import { toast } from 'sonner';
import { api, EventItem } from '../lib/api';
import type { User } from '../App';

const palettes: Record<string, string> = {
  concert: 'art-pink',
  conference: 'art-blue',
  sports: 'art-orange',
  theatre: 'art-purple',
  workshop: 'art-green',
  other: 'art-blue',
};

const categoryLabels: Record<string, string> = {
  concert: 'FEEL THE SOUND',
  sports: 'GAME ON',
  conference: 'THINK BIGGER',
  theatre: 'TAKE A SEAT',
  workshop: 'MAKE SOMETHING',
  other: 'BE THERE',
};

export function HomePage({ user }: { user: User | null }) {
  const [events, setEvents] = useState<EventItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState('');
  const [category, setCategory] = useState('');
  const [venue, setVenue] = useState('');
  const [booking, setBooking] = useState<EventItem | null>(null);
  const [tickets, setTickets] = useState(1);
  const [busy, setBusy] = useState(false);

  async function load() {
    setLoading(true);

    try {
      const { data } = await api.get('/events/search', {
        params: { q, category, venue },
      });

      setEvents(data);
    } catch (e) {
      toast.error(
        e instanceof Error ? e.message : 'Could not load events',
      );
      setEvents([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      void load();
    }, 220);

    return () => clearTimeout(timer);
  }, [q, category, venue]);

  async function book() {
    if (!user) {
      toast('Sign in to book your tickets');
      return;
    }

    if (!booking) return;

    setBusy(true);

    try {
      await api.post(`/events/${booking.id}/book`, { tickets });

      toast.success('You’re going! Tickets booked.');
      setBooking(null);
      await load();
    } catch (e) {
      toast.error(
        e instanceof Error ? e.message : 'Booking failed',
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="eyebrow-star">✳</span>
            YOUR CITY. YOUR PEOPLE. YOUR MOMENT.
          </div>

          <h1>
            Make room for
            <br />
            <span className="headline-accent">
              the unforgettable.
            </span>
          </h1>

          <p className="hero-description">
            From front-row energy to ideas that change everything.
            Find the experiences worth showing up for.
          </p>

          <div className="hero-cta">
            <a className="button button-lime" href="#events">
              Explore events <ArrowUpRight size={18} />
            </a>

            <div className="social-proof">
              <div className="avatar-stack">
                <span>A</span>
                <span>M</span>
                <span>J</span>
                <span>+</span>
              </div>

              <div>
                <strong>Good things happen</strong>
                <small>when we get together</small>
              </div>
            </div>
          </div>

          <div className="hero-stats">
            <div>
              <strong>
                <span>01</span> / LIVE
              </strong>
              <small>Experiences, not just plans</small>
            </div>

            <div>
              <strong>
                <span>∞</span> / MEMORIES
              </strong>
              <small>Your next story starts here</small>
            </div>
          </div>
        </div>

        <div className="hero-art">
          <div className="orbit orbit-a" />
          <div className="orbit orbit-b" />

          <div className="hero-poster">
            <div className="poster-top">
              <span>EVENTRA ORIGINALS</span>
              <span>NO. 001</span>
            </div>

            <div className="poster-sun" />
            <div className="poster-shape shape-one" />
            <div className="poster-shape shape-two" />
            <div className="poster-shape shape-three" />

            <div className="poster-copy">
              <span>LIVE A LITTLE</span>
              <strong>
                BE
                <br />
                THERE.
              </strong>
              <small>THE WORLD IS BETTER IN PERSON.</small>
            </div>

            <div className="poster-bottom">
              <span>MAKE IT A MOMENT</span>
              <Sparkles size={18} />
            </div>
          </div>

          <div className="floating-note note-top">
            <span className="note-icon">
              <CalendarDays size={17} />
            </span>

            <span>
              <strong>Plans worth keeping</strong>
              <small>Just around the corner</small>
            </span>
          </div>

          <div className="floating-note note-bottom">
            <span className="pulse-icon">
              <span />
            </span>

            <span>
              <strong>Find your people</strong>
              <small>Good energy only</small>
            </span>
          </div>

          <div className="art-caption">
            GOOD THINGS ARE HAPPENING <ArrowUpRight size={14} />
          </div>
        </div>
      </section>

      <section id="events" className="events-section">
        <div className="section-heading">
          <div>
            <div className="eyebrow">
              <span className="eyebrow-star">✳</span>
              THE LINEUP
            </div>

            <h2>
              Out there{' '}
              <span className="headline-accent">
                waiting for you.
              </span>
            </h2>

            <p className="section-subtitle">
              A little something for every version of you.
            </p>
          </div>

          <div className="event-count">
            <span className="count-dot" />
            {events.length} upcoming{' '}
            {events.length === 1 ? 'experience' : 'experiences'}
          </div>
        </div>

        <div className="filters">
          <label className="search-field">
            <Search size={18} />

            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search events, artists, ideas..."
            />

            <kbd>⌕</kbd>
          </label>

          <label className="filter-select">
            <SlidersHorizontal size={16} />

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="">All categories</option>
              <option value="concert">Concerts</option>
              <option value="conference">Conferences</option>
              <option value="sports">Sports</option>
              <option value="theatre">Theatre</option>
              <option value="workshop">Workshops</option>
              <option value="other">Other</option>
            </select>
          </label>

          <label className="filter-select venue-filter">
            <MapPin size={16} />

            <input
              value={venue}
              onChange={(e) => setVenue(e.target.value)}
              placeholder="Any venue"
            />
          </label>
        </div>

        {loading ? (
          <div className="event-grid">
            {[1, 2, 3].map((n) => (
              <div className="event-skeleton" key={n} />
            ))}
          </div>
        ) : events.length === 0 ? (
          <div className="empty-state">
            <span className="empty-icon">
              <Search size={24} />
            </span>

            <h3>No events found. Yet.</h3>

            <p>
              Try another search, or clear your filters to see
              what’s happening.
            </p>

            <button
              className="button button-outline"
              onClick={() => {
                setQ('');
                setCategory('');
                setVenue('');
              }}
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="event-grid">
            {events.map((event, index) => {
              const startsAt = new Date(event.starts_at);
              const hasStarted = startsAt.getTime() <= Date.now();

              return (
                <motion.article
                  className="event-card"
                  key={event.id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: index * 0.06,
                    duration: 0.35,
                  }}
                >
                  <div
                    className={`event-art ${
                      palettes[event.category] || 'art-blue'
                    }`}
                    style={
                      event.image_url
                        ? {
                            backgroundImage: `linear-gradient(180deg, rgba(0,0,0,.02), rgba(0,0,0,.3)), url(${event.image_url})`,
                          }
                        : undefined
                    }
                  >
                    <span className="event-category">
                      {event.category}
                    </span>

                    <span className="event-art-word">
                      {categoryLabels[event.category] || 'BE THERE'}
                    </span>

                    <div className="art-decoration" />

                    <span className="event-code">
                      {event.event_code}
                    </span>
                  </div>

                  <div className="event-card-body">
                    <div className="event-date">
                      <CalendarDays size={14} />

                      {startsAt.toLocaleDateString('en-IN', {
                        day: '2-digit',
                        month: 'short',
                        year: 'numeric',
                      })}

                      <span className="date-separator">·</span>

                      <Clock3 size={14} />

                      {startsAt.toLocaleTimeString('en-IN', {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </div>

                    <h3>{event.name}</h3>

                    <p className="event-venue">
                      <MapPin size={15} />
                      {event.venue}
                    </p>

                    <div className="event-card-bottom">
                      <div>
                        <span className="price-label">
                          ENTRY FROM
                        </span>

                        <strong className="event-price">
                          ₹
                          {Number(event.ticket_price).toLocaleString(
                            'en-IN',
                          )}
                          <small> / ticket</small>
                        </strong>
                      </div>

                      <button
                        className="book-button"
                        disabled={
                          event.seats_available < 1 || hasStarted
                        }
                        onClick={() => {
                          setBooking(event);
                          setTickets(1);
                        }}
                      >
                        {event.seats_available < 1
                          ? 'Sold out'
                          : hasStarted
                            ? 'Started'
                            : 'Book'}

                        <ArrowUpRight size={17} />
                      </button>
                    </div>

                    <div className="seats-line">
                      <Users size={13} />

                      {event.seats_available} seats left

                      <span className="seats-track">
                        <span
                          style={{
                            width: `${Math.max(
                              5,
                              Math.min(
                                100,
                                event.seats_available / 2,
                              ),
                            )}%`,
                          }}
                        />
                      </span>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </section>

      {booking && (
        <div
          className="modal-backdrop"
          onClick={() => setBooking(null)}
        >
          <motion.div
            className="booking-modal"
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
          >
            <button
              className="modal-close"
              onClick={() => setBooking(null)}
              aria-label="Close booking dialog"
            >
              ×
            </button>

            <div className="eyebrow">YOUR NEXT MEMORY</div>

            <h2>{booking.name}</h2>

            <p className="modal-venue">
              <MapPin size={15} />
              {booking.venue}
            </p>

            <div className="ticket-control">
              <span>How many tickets?</span>

              <div>
                <button
                  disabled={tickets <= 1}
                  onClick={() => setTickets((t) => t - 1)}
                >
                  −
                </button>

                <strong>{tickets}</strong>

                <button
                  disabled={tickets >= booking.seats_available}
                  onClick={() => setTickets((t) => t + 1)}
                >
                  +
                </button>
              </div>
            </div>

            <div className="modal-total">
              <span>Total to pay</span>

              <strong>
                ₹
                {(
                  Number(booking.ticket_price) * tickets
                ).toLocaleString('en-IN')}
              </strong>
            </div>

            <button
              className="button button-lime button-full"
              disabled={
                busy ||
                booking.seats_available < 1 ||
                tickets > booking.seats_available ||
                new Date(booking.starts_at).getTime() <= Date.now()
              }
              onClick={book}
            >
              {busy
                ? 'Confirming...'
                : user
                  ? 'Confirm booking'
                  : 'Sign in to continue'}

              <ArrowUpRight size={17} />
            </button>

            {!user && (
              <Link className="modal-signin" to="/login">
                New here? Create an account
              </Link>
            )}

            <p className="fine-print">
              Tickets are confirmed immediately. Please check
              event details before booking.
            </p>
          </motion.div>
        </div>
      )}
    </>
  );
}