import { weddingData } from "@/lib/wedding-data"
import { Ornament } from "@/components/ornament"
import { Calendar, Clock, MapPin } from "lucide-react"

export function Venue() {
  const { venue, weddingDate, weddingTime } = weddingData
  const dateStr = new Date(weddingDate).toLocaleDateString("en-IN")

  return (
    <section className="bg-muted px-4 py-20">
      <div className="text-center">
        <h2 className="font-marathi text-3xl font-bold text-primary sm:text-4xl">विवाह स्थळ</h2>
        <p className="mt-2 text-sm uppercase tracking-[0.3em] text-muted-foreground">Wedding Venue</p>
        <Ornament className="mt-5" />
      </div>

      <div className="mx-auto mt-12 max-w-2xl">
        <div className="rounded-3xl border border-accent/30 bg-card p-8 text-center shadow-sm">
          <h3 className="font-display text-2xl font-bold text-primary">{venue.name}</h3>
          <p className="font-marathi mt-2 text-foreground">{venue.marathi}</p>
          <p className="mt-1 text-sm text-muted-foreground">{venue.address}</p>

          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <div className="flex items-center justify-center gap-3 rounded-2xl bg-muted px-4 py-3">
              <Calendar className="h-5 w-5 text-accent" />
              <div className="text-left">
                <p className="font-marathi text-xs text-muted-foreground">तारीख | Date</p>
                <p className="font-semibold text-primary">{dateStr}</p>
              </div>
            </div>
            <div className="flex items-center justify-center gap-3 rounded-2xl bg-muted px-4 py-3">
              <Clock className="h-5 w-5 text-accent" />
              <div className="text-left">
                <p className="font-marathi text-xs text-muted-foreground">वेळ | Time</p>
                <p className="font-marathi font-semibold text-primary">{weddingTime}</p>
              </div>
            </div>
          </div>

          <a
            href={venue.mapLink}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground shadow transition-transform hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <MapPin className="h-4 w-4" />
            <span className="font-marathi">Google Maps वर पहा | View on Maps</span>
          </a>
        </div>

        <div className="mt-6 h-64 overflow-hidden rounded-3xl border border-accent/30 shadow-sm">
          <iframe
            src={`https://maps.google.com/maps?q=${encodeURIComponent(venue.address)}&output=embed`}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Wedding Venue Map"
          />
        </div>
      </div>
    </section>
  )
}
