import Link from "next/link";
const INCLUDED =
  "Hotel stay (twin sharing), daily breakfast, airport transfers, hotel taxes and mandatory resort fees.";
const EXCLUDED =
  "Flights, visa or entry authorisation, travel insurance, other meals and personal expenses.";
const BUSINESS = { name: "", address: "", phone: "", email: "" };
const REG = { california: "", florida: "", washington: "" };
const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});
const items = [
  ["Dubai", "United Arab Emirates", "from-slate-900 to-blue-950",
    "See iconic architecture, the city skyline and popular attractions.",
    "Dubai City Escape", "4 Days / 3 Nights", 499],
  ["Bali", "Indonesia", "from-emerald-700 to-teal-950",
    "Enjoy tropical beaches, temples and peaceful island scenery.",
    "Bali Tropical Vacation", "5 Days / 4 Nights", 699],
  ["Maldives", "Maldives", "from-blue-600 to-cyan-950",
    "Relax by turquoise water on an island resort vacation.",
    "Maldives Island Retreat", "4 Days / 3 Nights", 899],
  ["New York", "United States", "from-slate-800 to-indigo-950",
    "Explore famous landmarks, neighborhoods and lively streets.",
    "New York City Break", "4 Days / 3 Nights", 1199],
  ["Las Vegas", "United States", "from-amber-700 to-rose-950",
    "See the bright city lights and the desert scenery nearby.",
    "Las Vegas Getaway", "4 Days / 3 Nights", 799],
  ["Hawaii", "United States", "from-cyan-700 to-emerald-950",
    "Discover Pacific beaches and green island landscapes.",
    "Hawaii Island Vacation", "6 Days / 5 Nights", 1799],
].map(([name, country, color, tagline, title, duration, price]) => ({
  name, country, color, tagline, title, duration, price,
}));

const reasons = [
  ["✈️", "Destination Inspiration", "Find ideas for city breaks, beach vacations and island stays."],
  ["🌍", "Clear Package Information", "See duration, price, inclusions and extra expenses before you choose."],
  ["🤝", "Travel Assistance", "Contact our team with questions about destinations and arrangements."],
];

const steps = [
  ["Choose A Destination", "Browse destinations that match your travel interests."],
  ["Compare Packages", "Review duration, pricing and included services."],
  ["Contact Our Team", "Share your dates and request a written quote."],
];

const faqs = [
  ["What currency are prices shown in?", "All prices are in US dollars (USD), per person, based on two people sharing a room."],
  ["Are the displayed prices final?", "Prices can vary by travel date and availability. You receive the full total, including taxes and fees, in writing before paying."],
  ["Are flights included?", "No. Flights are not included unless your written quote says so."],
];

function Photo({ file, alt }) {
  return (
    <div
      role="img"
      aria-label={alt}
      className="absolute inset-0 bg-cover bg-center transition duration-700"
      style={{ backgroundImage: `url('hero.jpg')` }}
    />
  );
}

function Heading({ title, text, light }) {
  return (
    <div className="mx-auto mb-14 max-w-3xl text-center">
      <h2 className="text-3xl font-extrabold md:text-5xl">{title}</h2>
      {text && (
        <p className={`mt-5 leading-8 ${light ? "text-gray-300" : "text-gray-600"}`}>
          {text}
        </p>
      )}
    </div>
  );
}

const wrap = "mx-auto max-w-7xl px-6";
const yellowBtn =
  "rounded-lg bg-yellow-400 px-8 py-4 font-bold text-gray-950 hover:bg-yellow-300";

export default function Home() {
  return (
    <main className="overflow-hidden bg-white text-gray-900">
      {/* HERO */}
      <section className="relative flex min-h-[640px] items-center bg-sky-950">
        <Photo file="hero.jpg" alt="Tropical vacation destination" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-black/10" />
        <div className={`relative w-full py-28 ${wrap}`}>
          <div className="max-w-3xl text-white">
            <h1 className="text-5xl font-extrabold leading-tight md:text-7xl">
              Explore The World. Live The Journey.
            </h1>
            <p className="mt-7 text-lg leading-8 text-white/90">
              Vacation packages for US travelers to destinations in the USA,
              Dubai, Bali and the Maldives, with prices in USD and clear inclusions.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a href="#packages" className={yellowBtn}>View Vacation Packages</a>
              <Link href="/places" className="rounded-lg border-2 border-white px-8 py-4 font-bold hover:bg-white hover:text-gray-950">
                Explore Destinations
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* DESTINATIONS */}
      <section className="bg-gray-50 py-24">
        <div className={wrap}>
          <Heading title="Popular Destinations" text="Find inspiration for your next vacation." />
          <div className="grid gap-8 md:grid-cols-3">
            {items.map((place) => (
              <Link
                href="/places"
                key={place.name}
                className={`relative flex min-h-[220px] flex-col justify-end overflow-hidden rounded-2xl bg-gradient-to-br ${place.color} p-8 text-white`}
              >
                <div className="relative">
                  <p className="text-sm font-semibold text-yellow-300">{place.country}</p>
                  <h3 className="mt-2 text-3xl font-extrabold">{place.name}</h3>
                  <p className="mt-3 leading-7 text-white/90">{place.tagline}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* PACKAGES */}
      <section id="packages" className={`py-24 ${wrap}`}>
        <Heading
          title="Vacation Packages"
          text="Compare duration, inclusions and price. All prices are in US dollars (USD)."
        />
        <div className="grid gap-8 md:grid-cols-3">
          {items.map((item) => (
            <article key={item.title} className="flex flex-col overflow-hidden rounded-2xl border border-gray-200 shadow-sm">
              <div className={`flex h-28 items-end bg-gradient-to-br ${item.color} p-6`}>
                <p className="text-2xl font-bold text-white">{item.name}</p>
              </div>
              <div className="flex flex-1 flex-col p-7">
                <h3 className="text-xl font-extrabold">{item.title}</h3>
                <p className="mt-2 text-sm font-medium text-blue-700">{item.duration}</p>
                <p className="mt-4 text-sm leading-6 text-gray-700"><strong>Included:</strong> {INCLUDED}</p>
                <p className="mt-2 text-sm leading-6 text-gray-700"><strong>Not included:</strong> {EXCLUDED}</p>
                <div className="mt-auto flex items-end justify-between gap-3 pt-6">
                  <div>
                    <p className="text-sm text-gray-600">Starting from</p>
                    <p className="text-3xl font-extrabold text-blue-700">{usd.format(item.price)}</p>
                    <p className="text-sm text-gray-600">USD per person, twin sharing</p>
                  </div>
                  <Link href="/pricing" className="rounded-lg bg-gray-950 px-5 py-3 font-semibold text-white hover:bg-blue-700">
                    View Details
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-8 text-center text-sm leading-6 text-gray-700">
          Prices can vary by travel date and availability. You receive the
          full total in writing before making any payment.
        </p>
      </section>

      {/* WHY US */}
      <section className="bg-gray-950 py-24 text-white">
        <div className={wrap}>
          <Heading light title="Why Explore With Us?" text="Clear information to help you plan." />
          <div className="grid gap-8 md:grid-cols-3">
            {reasons.map(([icon, title, text]) => (
              <div key={title} className="rounded-xl border border-white/10 bg-white/5 p-8">
                <div className="text-4xl" aria-hidden="true">{icon}</div>
                <h3 className="mt-6 text-xl font-bold">{title}</h3>
                <p className="mt-4 leading-7 text-gray-300">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STEPS */}
      <section className={`py-24 ${wrap}`}>
        <Heading title="Plan Your Vacation In Three Steps" />
        <ol className="grid gap-10 text-center md:grid-cols-3">
          {steps.map(([title, text], i) => (
            <li key={title}>
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-2xl font-extrabold text-blue-700">
                {i + 1}
              </div>
              <h3 className="mt-6 text-xl font-bold">{title}</h3>
              <p className="mt-3 leading-7 text-gray-600">{text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* FAQ */}
      <section className="bg-gray-50 py-24">
        <div className="mx-auto max-w-4xl px-6">
          <Heading title="Frequently Asked Questions" />
          <div className="space-y-6">
            {faqs.map(([q, a]) => (
              <div key={q} className="rounded-xl bg-white p-7 shadow-sm">
                <h3 className="text-lg font-bold">{q}</h3>
                <p className="mt-3 leading-7 text-gray-600">{a}</p>
              </div>
            ))}
          </div>
          <p className="mt-9 text-center">
            <Link href="/faq" className="font-bold text-blue-700">View All FAQs</Link>
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-blue-950 via-blue-800 to-cyan-700 px-6 py-24 text-center text-white">
        <h2 className="text-4xl font-extrabold md:text-5xl">Ready To Plan Your Trip?</h2>
        <p className="mb-9 mt-5 text-lg text-white/85">Ask us for a written quote for your travel dates.</p>
        <Link href="/contact" className={`inline-block ${yellowBtn}`}>Contact Us</Link>
      </section>

      {/* TRUST & POLICY */}
      <section className="px-6 py-12 text-center text-sm leading-7 text-gray-700">
        <p className="mx-auto max-w-3xl">
          We are an independent HolidayPackages service, not a government agency, and
          we do not issue visas. Travelers are responsible for meeting
          passport, visa and entry requirements for their destination.
        </p>
        {REG.california && <p>CST {REG.california}</p>}
        {REG.florida && <p>Fla. Seller of Travel Reg. No. {REG.florida}</p>}
        {REG.washington && <p>Washington Seller of Travel No. {REG.washington}</p>}
        {Object.values(BUSINESS).filter(Boolean).map((d) => (
          <p key={d}>{d}</p>
        ))}
      </section>
    </main>
  );
}