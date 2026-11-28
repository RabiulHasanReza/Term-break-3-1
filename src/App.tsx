import { useEffect, useRef, useState } from "react";

type IconName =
  | "arrow"
  | "pin"
  | "calendar"
  | "users"
  | "search"
  | "heart"
  | "sun"
  | "mountain"
  | "city"
  | "compass"
  | "check"
  | "close"
  | "menu"
  | "globe"
  | "star"
  | "spark";
function Icon({
  name,
  size = 20,
  ...props
}: { name: IconName; size?: number } & React.SVGProps<SVGSVGElement>) {
  const paths: Record<IconName, React.ReactNode> = {
    star: <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9L12 3Z" />,
    spark: <path d="M12 2v20M2 12h20M5 5l14 14M5 19 19 5" />,
    arrow: (
      <>
        <path d="M4 12h15M13 6l6 6-6 6" />
      </>
    ),
    pin: (
      <>
        <path d="M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
    calendar: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="3" />
        <path d="M7 3v4m10-4v4M3 11h18m-12 4h.01M15 15h.01" />
      </>
    ),
    users: (
      <>
        <circle cx="9" cy="8" r="3" />
        <path d="M3 21v-3a6 6 0 0 1 12 0v3m2-17a3 3 0 0 1 0 6m2 5a5 5 0 0 1 2 4v2" />
      </>
    ),
    search: (
      <>
        <circle cx="10.5" cy="10.5" r="6.5" />
        <path d="m16 16 5 5" />
      </>
    ),
    heart: (
      <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z" />
    ),
    sun: (
      <>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
      </>
    ),
    mountain: (
      <>
        <path d="m2 20 8-16 6 11 2-4 5 9H2Z" />
        <path d="m7 10 3 2 3-2" />
      </>
    ),
    city: (
      <>
        <path d="M3 21V8h8v13m0 0V3h10v18M1 21h22M6 12h2m-2 4h2m7-9h2m-2 4h2m-2 4h2" />
      </>
    ),
    compass: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="m16 8-2.5 5.5L8 16l2.5-5.5L16 8Z" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
    close: <path d="m6 6 12 12M6 18 18 6" />,
    menu: <path d="M4 6h16M4 12h16M4 18h16" />,
    globe: (
      <>
        <circle cx="12" cy="12" r="9" />
        <ellipse cx="12" cy="12" rx="4" ry="9" />
        <path d="M3 12h18" />
      </>
    ),
  };
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {paths[name]}
    </svg>
  );
}

const destinations = [
  {
    id: "italy",
    name: "The Amalfi Coast",
    country: "Italy",
    image: "/images/amalfi.png",
    category: "Beach escapes",
    tag: "THE SLOW LIFE",
    days: 7,
    price: "1,240",
    rating: "4.9",
    description:
      "Sun-warmed terraces, secret swimming coves, and long lunches that turn into dinner. Find your own little corner of the Italian coast.",
    itinerary: [
      "Wander the pastel streets of Positano",
      "Sail to the hidden coves of Capri",
      "Make fresh pasta with a local chef",
    ],
  },
  {
    id: "japan",
    name: "A little Kyoto magic",
    country: "Japan",
    image: "/images/japan.jpg",
    category: "City & culture",
    tag: "CULTURE CALLING",
    days: 9,
    price: "1,890",
    rating: "4.9",
    description:
      "Follow lantern-lit lanes to ancient temples, quiet gardens, and the perfect cup of matcha. Experience Japan at a gentler pace.",
    itinerary: [
      "Discover the temples of Higashiyama",
      "Share a traditional tea ceremony",
      "Walk through Arashiyama’s bamboo forest",
    ],
  },
  {
    id: "bali",
    name: "The softer side of Bali",
    country: "Indonesia",
    image: "/images/bali.jpg",
    category: "Beach escapes",
    tag: "ISLAND STATE OF MIND",
    days: 8,
    price: "980",
    rating: "4.8",
    description:
      "A little barefoot living, a little adventure. Wake up to swaying palms, discover emerald rice terraces, and let the island set the pace.",
    itinerary: [
      "Explore the rice terraces of Ubud",
      "Chase waterfalls with a local guide",
      "Watch the sunset from the southern cliffs",
    ],
  },
  {
    id: "alps",
    name: "Into the Swiss wild",
    country: "Switzerland",
    image: "/images/alps.jpg",
    category: "Into the wild",
    tag: "TAKE THE SCENIC ROUTE",
    days: 6,
    price: "1,560",
    rating: "4.9",
    description:
      "Trade your everyday for mountain air. Think alpine trails, lakes so blue they hardly seem real, and cozy evenings in a mountain village.",
    itinerary: [
      "Hike beneath the peaks of the Alps",
      "Ride a scenic mountain railway",
      "Unwind beside a crystal-clear alpine lake",
    ],
  },
];
const categories: { label: string; icon: IconName }[] = [
  { label: "All destinations", icon: "globe" },
  { label: "Beach escapes", icon: "sun" },
  { label: "Into the wild", icon: "mountain" },
  { label: "City & culture", icon: "city" },
  { label: "Off the beaten path", icon: "compass" },
];
type Destination = (typeof destinations)[number];

export default function App() {
  const [category, setCategory] = useState("All destinations");
  const [destination, setDestination] = useState("");
  const [date, setDate] = useState("");
  const [travelers, setTravelers] = useState("2");
  const [search, setSearch] = useState("");
  const [saved, setSaved] = useState<string[]>([]);
  const [selected, setSelected] = useState<Destination | null>(null);
  const [modal, setModal] = useState<"plan" | "journal" | "saved" | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [planned, setPlanned] = useState(false);
  const [nav, setNav] = useState("Discover");
  const dialog = useRef<HTMLElement>(null);
  const toggleSaved = (id: string) =>
    setSaved((old) => (old.includes(id) ? old.filter((item) => item !== id) : [...old, id]));
  const close = () => {
    setModal(null);
    setSelected(null);
  };
  useEffect(() => {
    if (!selected && !modal) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    dialog.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key !== "Tab") return;
      const controls = dialog.current?.querySelectorAll<HTMLElement>(
        'button, a[href], input, select, [tabindex="0"]',
      );
      if (!controls?.length) return;
      const first = controls[0];
      const last = controls[controls.length - 1];
      if (
        event.shiftKey &&
        (document.activeElement === first || document.activeElement === dialog.current)
      ) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
      previousFocus?.focus();
    };
  }, [selected, modal]);
  const filtered = destinations.filter(
    (item) =>
      (category === "All destinations" ||
        (category === "Off the beaten path"
          ? item.id === "alps" || item.id === "bali"
          : item.category === category)) &&
      `${item.name} ${item.country} ${item.category}`.toLowerCase().includes(search.toLowerCase()),
  );
  function navigate(item: string) {
    setNav(item);
    setMenuOpen(false);
    if (item === "The journal") {
      setModal("journal");
      return;
    }
    if (item === "Our way of travel") {
      document.querySelector("#our-way")?.scrollIntoView({ behavior: "smooth" });
      return;
    }
    if (item === "Destinations")
      document.querySelector("#destinations")?.scrollIntoView({ behavior: "smooth" });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="app-shell">
      <header className="header page-width">
        <a href="#" className="logo" aria-label="Roam home">
          roam<span className="logo-dot">.</span>
          <span className="logo-spark">
            <Icon name="spark" size={27} strokeWidth={2.5} />
          </span>
        </a>
        <nav className={menuOpen ? "main-nav is-open" : "main-nav"} aria-label="Main navigation">
          {["Discover", "Destinations", "Our way of travel", "The journal"].map((item) => (
            <button
              key={item}
              className={nav === item ? "nav-link active" : "nav-link"}
              onClick={() => navigate(item)}
            >
              {item}
            </button>
          ))}
        </nav>
        <div className="header-actions">
          <button
            className="saved-button"
            aria-label={`Your shortlist, ${saved.length} saved trips`}
            onClick={() => setModal("saved")}
          >
            <Icon name="heart" />
            {saved.length > 0 && <span>{saved.length}</span>}
          </button>
          <button
            className="button button-dark plan-button"
            onClick={() => {
              setModal("plan");
              setPlanned(false);
            }}
          >
            Let’s plan a trip <Icon name="arrow" size={17} />
          </button>
          <button
            className="mobile-menu icon-button"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <Icon name={menuOpen ? "close" : "menu"} />
          </button>
        </div>
      </header>

      <main>
        <section className="intro page-width">
          <div>
            <div className="eyebrow">
              <span /> LESS ORDINARY. MORE YOU.
            </div>
            <h1>
              Good things happen
              <br />
              when you <em>roam.</em>
            </h1>
          </div>
          <div className="intro-aside">
            <p>
              Places that move you. Moments that stay.
              <br className="desktop-break" /> Thoughtfully crafted trips for your kind of curious.
            </p>
            <a href="#destinations" className="text-link">
              Find your somewhere <Icon name="arrow" size={18} />
            </a>
          </div>
        </section>

        <section className="hero page-width" aria-label="Explore the Amalfi Coast">
          <div className="hero-photo">
            <img
              src="/images/amalfi.png"
              alt="Pastel villages and turquoise water along Italy’s Amalfi Coast"
              fetchPriority="high"
            />
            <div className="hero-shade" />
            <span className="hero-note">
              <span className="small-dot" /> OUT THERE IS YOUR KIND OF SOMEWHERE
            </span>
            <div className="hero-caption">
              <div>
                <span className="hero-location">
                  <Icon name="pin" size={16} /> AMALFI COAST, ITALY
                </span>
                <h2>
                  A slower kind
                  <br />
                  of summer.
                </h2>
              </div>
              <button
                className="round-arrow"
                aria-label="Explore the Amalfi Coast"
                onClick={() => setSelected(destinations[0])}
              >
                <Icon name="arrow" size={24} />
              </button>
            </div>
            <span className="photo-credit">40°37′43.5″N 14°29′06.0″E</span>
          </div>
          <form
            className="search-bar"
            onSubmit={(event) => {
              event.preventDefault();
              setSearch(destination.trim());
              setCategory("All destinations");
              document.querySelector("#destinations")?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            <label className="search-field destination-field">
              <Icon name="pin" />
              <span>
                <span className="field-title">Where to?</span>
                <input
                  aria-label="Destination"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  placeholder="Somewhere wonderful"
                  list="destination-options"
                />
                <datalist id="destination-options">
                  {destinations.map((item) => (
                    <option key={item.id} value={item.country} />
                  ))}
                </datalist>
              </span>
            </label>
            <label className="search-field date-field">
              <Icon name="calendar" />
              <span>
                <span className="field-title">When?</span>
                <input
                  aria-label="Travel date"
                  type="date"
                  value={date}
                  min={new Date().toISOString().slice(0, 10)}
                  onChange={(e) => setDate(e.target.value)}
                />
              </span>
            </label>
            <label className="search-field travelers-field">
              <Icon name="users" />
              <span>
                <span className="field-title">Who’s coming?</span>
                <select
                  aria-label="Number of travelers"
                  value={travelers}
                  onChange={(e) => setTravelers(e.target.value)}
                >
                  {[1, 2, 3, 4, 5, 6].map((n) => (
                    <option key={n} value={n}>
                      {n} {n === 1 ? "traveler" : "travelers"}
                    </option>
                  ))}
                </select>
              </span>
            </label>
            <button className="button button-green search-button" type="submit">
              <Icon name="search" size={18} /> Find my escape
            </button>
          </form>
        </section>

        <div className="trust-line page-width">
          <span>
            <Icon name="check" size={15} /> Thoughtfully curated, never ordinary
          </span>
          <span>
            <Icon name="check" size={15} /> Local hearts, local knowledge
          </span>
          <span>
            <Icon name="check" size={15} /> A little more you, in every trip
          </span>
        </div>

        <section className="destinations page-width" id="destinations">
          <div className="section-heading">
            <div>
              <div className="eyebrow">FOLLOW YOUR CURIOSITY</div>
              <h2>Your next chapter starts here.</h2>
              <p>A change of scenery. A new perspective. Where will you go?</p>
            </div>
            <button
              className="text-link view-all"
              onClick={() => {
                setCategory("All destinations");
                setSearch("");
                setDestination("");
              }}
            >
              Explore all destinations <Icon name="arrow" size={18} />
            </button>
          </div>
          <div className="category-row" aria-label="Filter destinations">
            {categories.map((item) => (
              <button
                className={`category ${category === item.label ? "selected" : ""}`}
                key={item.label}
                onClick={() => {
                  setCategory(item.label);
                  setSearch("");
                }}
                aria-pressed={category === item.label}
              >
                <Icon name={item.icon} size={17} />
                {item.label}
              </button>
            ))}
          </div>
          {search && (
            <div className="results-label">
              Trips matching “{search}”
              {date &&
                ` · From ${new Date(`${date}T12:00:00`).toLocaleDateString(undefined, { month: "short", day: "numeric" })}`}{" "}
              · {travelers} {travelers === "1" ? "traveler" : "travelers"}
              <button
                onClick={() => {
                  setSearch("");
                  setDestination("");
                }}
              >
                Clear search <Icon name="close" size={14} />
              </button>
            </div>
          )}
          <div className="destination-grid">
            {filtered.map((item) => (
              <article className="destination-card" key={item.id}>
                <div className="card-image">
                  <button
                    className="image-link"
                    onClick={() => setSelected(item)}
                    aria-label={`Explore ${item.name}`}
                  >
                    <img src={item.image} alt={item.name + ", " + item.country} loading="lazy" />
                  </button>
                  <span className="card-tag">{item.tag}</span>
                  <button
                    className={`save-trip ${saved.includes(item.id) ? "is-saved" : ""}`}
                    aria-label={`${saved.includes(item.id) ? "Remove" : "Save"} ${item.name}`}
                    aria-pressed={saved.includes(item.id)}
                    onClick={() => toggleSaved(item.id)}
                  >
                    <Icon
                      name="heart"
                      size={18}
                      fill={saved.includes(item.id) ? "currentColor" : "none"}
                    />
                  </button>
                  <span className="card-rating">
                    <Icon name="star" size={10} fill="#9c8450" stroke="#9c8450" /> {item.rating}
                  </span>
                </div>
                <div className="card-meta">
                  <span>
                    <Icon name="pin" size={13} />
                    {item.country}
                  </span>
                  <span>{item.days} days, countless moments</span>
                </div>
                <button className="card-title" onClick={() => setSelected(item)}>
                  {item.name}
                </button>
                <div className="card-bottom">
                  <span>
                    From <strong>${item.price}</strong> <span className="per-person">/ person</span>
                  </span>
                  <button aria-label={`View ${item.name}`} onClick={() => setSelected(item)}>
                    <Icon name="arrow" size={19} />
                  </button>
                </div>
              </article>
            ))}
          </div>
          {filtered.length === 0 && (
            <div className="empty-state">
              <Icon name="compass" size={32} />
              <h3>A different kind of somewhere?</h3>
              <p>Try Italy, Japan, Indonesia, or Switzerland to discover your next escape.</p>
              <button
                className="button button-green"
                onClick={() => {
                  setSearch("");
                  setDestination("");
                }}
              >
                Show all destinations <Icon name="arrow" size={17} />
              </button>
            </div>
          )}
        </section>

        <section className="our-way page-width" id="our-way">
          <div className="way-symbol">
            <Icon name="compass" size={40} />
          </div>
          <div>
            <div className="eyebrow">NOT JUST ANOTHER TRIP</div>
            <h2>Less checklist. More connection.</h2>
            <p>
              We believe the best journeys don’t just take you places. They bring you closer — to
              the world, to its people, and to yourself.
            </p>
          </div>
          <button
            className="text-link"
            onClick={() => {
              setModal("plan");
              setPlanned(false);
            }}
          >
            Let’s find your kind of travel <Icon name="arrow" size={18} />
          </button>
        </section>
      </main>
      <footer className="footer page-width">
        <a href="#" className="logo">
          roam<span className="logo-dot">.</span>
        </a>
        <p>Go somewhere. Feel something.</p>
        <span>© {new Date().getFullYear()} Roam. A world of possibility.</span>
      </footer>

      {(selected || modal) && (
        <div className="modal-backdrop" onClick={close}>
          <section
            className={`modal ${selected ? "destination-modal" : ""}`}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            onClick={(e) => e.stopPropagation()}
            ref={dialog}
            tabIndex={-1}
          >
            <button className="modal-close icon-button" aria-label="Close dialog" onClick={close}>
              <Icon name="close" />
            </button>
            {selected && (
              <>
                <img className="modal-cover" src={selected.image} alt={selected.name} />
                <div className="modal-content">
                  <div className="eyebrow">
                    {selected.country} · {selected.days} DAYS
                  </div>
                  <h2 id="modal-title">{selected.name}</h2>
                  <p>{selected.description}</p>
                  <h3>A few moments to look forward to</h3>
                  <ul className="itinerary">
                    {selected.itinerary.map((text) => (
                      <li key={text}>
                        <Icon name="check" size={17} />
                        {text}
                      </li>
                    ))}
                  </ul>
                  <div className="modal-trip-footer">
                    <span>
                      From <strong>${selected.price}</strong> / person
                    </span>
                    <button
                      className="button button-green"
                      onClick={() => toggleSaved(selected.id)}
                    >
                      <Icon name={saved.includes(selected.id) ? "check" : "heart"} size={17} />
                      {saved.includes(selected.id) ? "On your shortlist" : "Add to shortlist"}
                    </button>
                  </div>
                  <small className="detail-note">
                    A little inspiration, not a booking. Prices are indicative.
                  </small>
                </div>
              </>
            )}
            {modal === "plan" && (
              <div className="modal-content plan-content">
                <div className="eyebrow">YOUR NEXT CHAPTER</div>
                <h2 id="modal-title">
                  {planned ? "Your kind of somewhere." : "Let’s make room for a little wonder."}
                </h2>
                {planned ? (
                  <>
                    <p>
                      For {travelers} {travelers === "1" ? "curious traveler" : "curious travelers"}
                      {date
                        ? `, starting ${new Date(`${date}T12:00:00`).toLocaleDateString(undefined, { month: "long", day: "numeric" })}`
                        : ", whenever the time feels right"}
                      , these are our picks. Explore a trip and save your favorites.
                    </p>
                    <div className="shortlist">
                      {destinations
                        .filter(
                          (item) =>
                            category === "All destinations" ||
                            category === "Off the beaten path" ||
                            item.category === category,
                        )
                        .map((item) => (
                          <button
                            key={item.id}
                            onClick={() => {
                              setModal(null);
                              setSelected(item);
                            }}
                          >
                            <img src={item.image} alt="" />
                            <span>
                              <strong>{item.name}</strong>
                              <small>
                                {item.days} days · From ${item.price}
                              </small>
                            </span>
                            <Icon name="arrow" />
                          </button>
                        ))}
                    </div>
                  </>
                ) : (
                  <form
                    className="plan-form"
                    onSubmit={(e) => {
                      e.preventDefault();
                      setPlanned(true);
                    }}
                  >
                    <p>No two travelers are the same. Tell us a little about your next escape.</p>
                    <label>
                      What’s calling you?
                      <select value={category} onChange={(e) => setCategory(e.target.value)}>
                        {categories.map((item) => (
                          <option key={item.label}>{item.label}</option>
                        ))}
                      </select>
                    </label>
                    <div className="plan-fields">
                      <label>
                        When would you like to go?
                        <input
                          type="date"
                          value={date}
                          min={new Date().toISOString().slice(0, 10)}
                          onChange={(e) => setDate(e.target.value)}
                        />
                      </label>
                      <label>
                        Travelers
                        <select value={travelers} onChange={(e) => setTravelers(e.target.value)}>
                          {[1, 2, 3, 4, 5, 6].map((n) => (
                            <option key={n} value={n}>
                              {n} {n === 1 ? "traveler" : "travelers"}
                            </option>
                          ))}
                        </select>
                      </label>
                    </div>
                    <button className="button button-green" type="submit">
                      Find my inspiration <Icon name="arrow" size={18} />
                    </button>
                    <small>This is where the dreaming starts. No commitment needed.</small>
                  </form>
                )}
              </div>
            )}
            {modal === "saved" && (
              <div className="modal-content plan-content">
                <div className="eyebrow">KEEP THE DAYDREAM</div>
                <h2 id="modal-title">Your little shortlist.</h2>
                <p>
                  {saved.length
                    ? "The places you’re dreaming of. Saved here for this visit."
                    : "Some places just speak to you. Tap the heart on a trip to keep it here during your visit."}
                </p>
                <div className="shortlist">
                  {destinations
                    .filter((item) => saved.includes(item.id))
                    .map((item) => (
                      <button
                        key={item.id}
                        onClick={() => {
                          setModal(null);
                          setSelected(item);
                        }}
                      >
                        <img src={item.image} alt="" />
                        <span>
                          <strong>{item.name}</strong>
                          <small>
                            {item.country} · {item.days} days
                          </small>
                        </span>
                        <Icon name="arrow" />
                      </button>
                    ))}
                </div>
                <button
                  className="button button-green"
                  onClick={() => {
                    close();
                    document.querySelector("#destinations")?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  Keep exploring <Icon name="arrow" size={18} />
                </button>
              </div>
            )}
            {modal === "journal" && (
              <div className="modal-content journal-content">
                <div className="eyebrow">THE ROAM JOURNAL · TRAVEL SLOWLY</div>
                <h2 id="modal-title">The art of doing a little less.</h2>
                <p className="journal-lead">
                  Sometimes, the best thing on your itinerary is nothing at all.
                </p>
                <img src="/images/amalfi.png" alt="An unhurried afternoon on the Amalfi Coast" />
                <p>
                  There’s a particular kind of magic in an unplanned afternoon. A side street you
                  weren’t looking for. A café with no reviews. A conversation that lasts longer than
                  your coffee.
                </p>
                <p>
                  Our favorite way to travel? Choose one thing you really want to see each day, then
                  leave room for the unexpected. Stay another night. Take the local train. Ask
                  someone where they like to eat.
                </p>
                <p>
                  You don’t have to see everything to feel somewhere. You just have to be there.
                </p>
                <button
                  className="text-link"
                  onClick={() => {
                    close();
                    setSelected(destinations[0]);
                  }}
                >
                  Find your slower summer <Icon name="arrow" size={18} />
                </button>
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
