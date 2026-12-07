import { VenueMap, type Venue } from "@/components/VenueMap";
import siteMap from "@/assets/bamboo-hills-map.webp";
const venue: Venue = {
  name: "Botanica + Co Bamboo Hills",
  address:
    "P-09, Taman Bukit Bambu, Off Lebuhraya Duta - Ulu Kelang, Taman Bamboo, 51200 Kuala Lumpur",
  lat: 3.1936680474769084,
  lng: 101.67396215286365,
};

export function WeddingInfo() {
  return (
    <section id="info" className="py-12 md:py-16">
      <div className="mx-auto max-w-3xl px-6">
        <div className="text-center">
          <p className="font-script text-3xl text-hibiscus">
            Everything you need to know
          </p>
          <h2 className="mt-2 text-4xl md:text-6xl text-foreground">
            Wedding Information
          </h2>
          <div className="mx-auto mt-4 h-px w-24 bg-gradient-to-r from-transparent via-hibiscus to-transparent" />
        </div>

        <div className="mt-10 space-y-2">
          <div>
            <h3 className="font-display text-2xl text-hibiscus text-center">
              Botanica + Co Bamboo Hills
            </h3>
            <h2 className="font-display text-2xl text-foreground"></h2>
          </div>

          <VenueMap venue={venue} />

          <div className="mt-10 space-y-6">
            <div>
              <h3 className="font-display text-2xl text-hibiscus">
                Event details
              </h3>
              <p className="mt-4 text-foreground/80 leading-relaxed">
                <span className="font-bold">Start time: 4:30pm</span>
              </p>
              <p className="mt-4 text-foreground/80 leading-relaxed">
                We invite guests to arrive at 4pm to be relaxed and seated prior
                to the start time so the ceremony can begin.
              </p>
              <p className="mt-4 text-foreground/80 leading-relaxed">
                Ceremony to be hosted outdoors in the gardens of Botanica + Co,
                with the reception to follow.
              </p>
            </div>

            <div>
              <h3 className="font-display text-2xl text-hibiscus">
                Dress Code
              </h3>
              <p className="mt-4 text-foreground/80 leading-relaxed">
                Cultural attire is encouraged, semi-formal outfits are also
                welcome.
              </p>
            </div>

            <div>
              <h3 className="font-display text-2xl text-hibiscus">
                Finding the Venue
              </h3>
              <p className="mt-4 text-foreground/80 leading-relaxed">
                Botanica + Co is located at Unit P09 within Bamboo Hills, a
                short walk from the main car park (see the{" "}
                <a
                  href="https://bamboohillskl.com/directory/botanica"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-hibiscus decoration-2 underline-offset-2 transition hover:text-hibiscus"
                >
                  Bamboo Hills directory
                </a>
                ).
              </p>
              <div className="relative mt-4">
                <img
                  src={siteMap}
                  alt="Bamboo Hills site map showing Botanica + Co at unit P09"
                  className="w-full rounded-lg border border-border"
                />
                {/* Pin over unit P09; position is relative to the 2000x1222 map */}
                <div
                  className="pointer-events-none absolute flex -translate-x-1/2 -translate-y-full flex-col items-center"
                  style={{ left: "35%", top: "43.5%" }}
                >
                  <span className="mb-1 whitespace-nowrap rounded-full bg-hibiscus px-2 py-0.5 font-body text-[10px] tracking-wider uppercase text-white shadow sm:text-xs">
                    Botanica + Co
                  </span>
                  <svg
                    viewBox="0 0 24 32"
                    className="h-7 w-auto drop-shadow sm:h-10"
                    aria-hidden="true"
                  >
                    <path
                      d="M12 0C5.4 0 0 5.4 0 12c0 9 12 20 12 20s12-11 12-20C24 5.4 18.6 0 12 0z"
                      className="fill-hibiscus"
                    />
                    <circle cx="12" cy="12" r="4.5" fill="white" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
