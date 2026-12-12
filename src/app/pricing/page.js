import Link from "next/link";

// IMPORTANT: publish se pehle har price, inclusion aur exclusion confirm karein.
// Ye home page se exactly match hone chahiye.
const INCLUDED = [
  "Hotel stay (twin sharing)",
  "Daily breakfast",
  "Airport transfers",
  "Hotel taxes and mandatory resort fees",
];
const EXCLUDED = [
  "Flights",
  "Visa or entry authorisation",
  "Travel insurance",
  "Other meals and personal expenses",
];

// US Seller of Travel registration numbers. Sirf asli numbers daalein.
const REG = { california: "", florida: "", washington: "" };

// [destination, package name, duration, price, color, description]
const packages = [
  ["Dubai", "Dubai City Escape", "4 Days / 3 Nights", 499, "from-slate-900 to-blue-900", "See the city skyline and popular attractions."],
  ["Bali", "Bali Tropical Vacation", "5 Days / 4 Nights", 699, "from-emerald-700 to-teal-900", "Beaches, temples and island scenery."],
  ["Maldives", "Maldives Island Retreat", "4 Days / 3 Nights", 899, "from-blue-600 to-cyan-900", "An island resort stay by turquoise water."],
  ["New York", "New York City Break", "4 Days / 3 Nights", 1199, "from-slate-800 to-indigo-900", "Landmarks, neighborhoods and lively streets."],
  ["Las Vegas", "Las Vegas Getaway", "4 Days / 3 Nights", 799, "from-amber-700 to-rose-900", "City lights and nearby desert scenery."],
  ["Hawaii", "Hawaii Island Vacation", "6 Days / 5 Nights", 1799, "from-cyan-700 to-emerald-900", "Pacific beaches and green landscapes."],
];

const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

function List({ title, items, mark }) {
  return (
    <>
      <h3 className="mt-6 font-bold">{title}</h3>
      <ul className="mt-2 space-y-2 text-sm text-gray-700">
        {items.map((v) => (
          <li key={v}>
            <span aria-hidden="true">{mark} </span>
            {v}
          </li>
        ))}
      </ul>
    </>
  );
}

export default function Pricing() {
  return (
    <main className="bg-gray-50 text-gray-900">
      <header className="bg-gradient-to-br from-sky-950 via-blue-900 to-cyan-800 px-6 py-20 text-center text-white">
        <h1 className="text-4xl font-extrabold md:text-6xl">Vacation Packages</h1>
        <p className="mt-5 text-lg text-white/90">
          Prices in US dollars (USD), per person, based on two people sharing a room. Flights not included.
        </p>
      </header>

      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-7 md:grid-cols-3">
          {packages.map(([place, name, duration, price, color, description]) => (
            <article key={name} className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-md">
              <div className={`bg-gradient-to-br ${color} p-7 text-white`}>
                <h2 className="text-2xl font-extrabold">{name}</h2>
                <p className="mt-1 text-white/85">{duration}</p>
              </div>
              <div className="flex flex-1 flex-col p-7">
                <p className="text-sm text-gray-600">Starting from</p>
                <p className="text-4xl font-extrabold text-blue-700">{usd.format(price)}</p>
                <p className="text-sm text-gray-600">USD per person, twin sharing</p>
                <p className="mt-4 text-gray-700">{description}</p>
                <List title="Included" items={INCLUDED} mark="✓" />
                <List title="Not included" items={EXCLUDED} mark="✕" />
                <div className="mt-auto pt-7">
                  <Link href="/contact" className="block rounded-lg bg-gray-950 px-5 py-3 text-center font-semibold text-white hover:bg-blue-700">
                    Request a {place} quote
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}