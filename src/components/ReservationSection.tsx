import { useState, useEffect, FormEvent } from 'react';
import { MessageCircle, Camera, CheckCircle2 } from 'lucide-react';

interface SavedReservation {
  reference: string;
  name: string;
  phone: string;
  date: string;
  guests: string;
  submittedAt: string;
}

const STORAGE_KEY = 'kettle_crumbs_last_reservation';

function createReference(): string {
  const digits = Math.floor(1000 + Math.random() * 9000);
  return `KC-${digits}`;
}

function getTodayIso(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function ReservationSection() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [guests, setGuests] = useState('2');
  const [error, setError] = useState('');
  const [confirmation, setConfirmation] = useState<SavedReservation | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as SavedReservation;
        if (parsed && parsed.reference && parsed.name && parsed.date) {
          setConfirmation(parsed);
        }
      }
    } catch {
      // Ignore storage access errors in restricted contexts
    }
  }, []);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();

    if (trimmedName.length < 2) {
      setError('Please enter your full name.');
      return;
    }

    const phoneDigits = trimmedPhone.replace(/\D/g, '');
    if (phoneDigits.length < 8) {
      setError('Please enter a valid phone number.');
      return;
    }

    if (!date) {
      setError('Please select a preferred date.');
      return;
    }

    setError('');

    const record: SavedReservation = {
      reference: createReference(),
      name: trimmedName,
      phone: trimmedPhone,
      date,
      guests,
      submittedAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
    } catch {
      // Safe no-op if storage unavailable
    }

    setConfirmation(record);
    setName('');
    setPhone('');
    setDate('');
    setGuests('2');
  };

  const handleResetReservation = () => {
    setConfirmation(null);
    setError('');
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Safe no-op
    }
  };

  return (
    <section
      id="visit"
      className="bg-light-surface-container-low border-t border-light-outline-variant py-section-sm md:py-section"
    >
      <div className="max-w-7xl mx-auto px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
        <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-gold-deep uppercase tracking-widest">
              Visit Us
            </span>
            <h2 className="font-headline text-headline-lg text-light-on-surface">
              Reserve Your Corner
            </h2>
          </div>
          <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
            Join us for morning pour-overs, afternoon matcha, or evening fusion plates. Submit a
            table request below or reach us directly.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md pt-gutter-xs">
            <div className="p-gutter-md rounded-md bg-light-surface-bright border border-light-outline-variant flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-gold-deep uppercase">Location</span>
              <p className="font-body text-body-md text-light-on-surface">
                [Flagship Address Pending]
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="https://www.google.com/maps"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-label text-label-md text-light-primary underline underline-offset-4 hover:text-gold-deep transition-colors w-fit"
                >
                  Open in Google Maps
                </a>
                <span aria-hidden="true" className="text-light-outline-variant">·</span>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Kettle+%26+Crumbs"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-label text-label-md text-light-on-surface-variant underline underline-offset-4 hover:text-light-primary transition-colors w-fit"
                >
                  Leave a Review
                </a>
              </div>
            </div>

            <div className="p-gutter-md rounded-md bg-light-surface-bright border border-light-outline-variant flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-gold-deep uppercase">
                Opening Hours
              </span>
              <p className="font-body text-body-md text-light-on-surface">
                [Mon – Sun: 8:00 AM – 11:00 PM]
              </p>
              <span className="font-body text-body-sm text-light-on-surface-variant">
                Walk-ins &amp; table requests welcome
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-md">
            <a
              href="https://wa.me/910000000000"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-full bg-light-primary text-light-on-primary font-label text-label-lg whitespace-nowrap hover:bg-espresso-muted transition-colors duration-[180ms]"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Message on WhatsApp</span>
            </a>
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-on-surface hover:text-gold-deep transition-colors duration-[180ms]"
            >
              <Camera className="w-4 h-4" aria-hidden="true" />
              <span>@kettleandcrumbs</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-6 p-gutter-xl rounded-lg bg-light-surface-bright border border-light-outline-variant">
          <div className="flex items-center justify-between gap-4 mb-gutter-md">
            <h3 className="font-headline text-headline-sm text-light-on-surface">
              Request a Table
            </h3>
            {confirmation && (
              <span className="font-mono text-label-md text-sage-deep tabular-nums">
                Ref: {confirmation.reference}
              </span>
            )}
          </div>

          <form
            id="quick-reservation-form"
            onSubmit={handleSubmit}
            noValidate
            className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md"
          >
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface">Guest Name</span>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
                className="w-full rounded border border-light-outline-variant bg-light-surface-container-low px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
              />
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface">Phone Number</span>
              <input
                type="tel"
                inputMode="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98XXX XXXXX"
                className="w-full rounded border border-light-outline-variant bg-light-surface-container-low px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
              />
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface">Date</span>
              <input
                type="date"
                required
                min={getTodayIso()}
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full rounded border border-light-outline-variant bg-light-surface-container-low px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
              />
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface">Guests</span>
              <select
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                className="w-full rounded border border-light-outline-variant bg-light-surface-container-low px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
              >
                <option value="2">2 Guests</option>
                <option value="4">4 Guests</option>
                <option value="6">6 Guests</option>
                <option value="8+">8+ Guests</option>
              </select>
            </label>

            <div className="sm:col-span-2 pt-gutter-xs flex flex-col gap-gutter-sm">
              {error && (
                <p className="font-body text-body-sm text-error" role="alert">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-xl py-gutter-md rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-espresso-muted transition-colors duration-[180ms] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-soft-gold"
              >
                Submit Booking Request
              </button>

              {confirmation && (
                <div
                  role="status"
                  className="mt-1 p-4 rounded-md bg-light-primary-container/50 border border-sage-deep/20 flex flex-col gap-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-label text-label-md text-sage-ink">
                      <CheckCircle2 className="w-4 h-4 text-sage-deep shrink-0" aria-hidden="true" />
                      Table request saved ({confirmation.reference})
                    </span>
                    <button
                      type="button"
                      onClick={handleResetReservation}
                      className="font-label text-label-md text-sage-deep underline underline-offset-2 hover:text-sage-ink"
                    >
                      Clear
                    </button>
                  </div>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    Thank you, {confirmation.name}. We recorded a request for{' '}
                    <span className="tabular-nums">{confirmation.guests}</span> guests on{' '}
                    <span className="tabular-nums">{confirmation.date}</span> and will confirm
                    availability at {confirmation.phone}.
                  </p>
                </div>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
