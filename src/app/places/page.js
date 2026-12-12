import Link from "next/link";

const places = [
  {
    name: "Dubai",
    color: "from-slate-900 to-blue-900",
    country: "United Arab Emirates",
    description: "City attractions, shopping and desert experiences.",
  },
  {
    name: "Bali",
    color: "from-emerald-700 to-teal-900",
    country: "Indonesia",
    description: "Beaches, culture and tropical landscapes.",
  },
  {
    name: "Maldives",
    color: "from-blue-600 to-cyan-900",
    country: "Maldives",
    description: "Island resorts and ocean experiences.",
  },
  {
    name: "New York",
    color: "from-slate-800 to-indigo-900",
    country: "United States",
    description: "Famous landmarks, neighborhoods and lively streets.",
  },
  {
    name: "Las Vegas",
    color: "from-amber-700 to-rose-900",
    country: "United States",
    description: "Bright city lights and nearby desert scenery.",
  },
  {
    name: "Hawaii",
    color: "from-cyan-700 to-emerald-900",
    country: "United States",
    description: "Pacific beaches and green island landscapes.",
  },
];

const groups = [
  { title: "Within the United States", list: places.filter((p) => p.country === "United States") },
  { title: "International getaways", list: places.filter((p) => p.country !== "United States") },
];

export default function Places() {
  return (
    <main className="bg-gray-50 text-gray-900">
      <header className="bg-gradient-to-br from-sky-950 via-blue-900 to-cyan-800 px-6 py-20 text-white">
        <div className="mx-auto max-w-6xl">
          <h1 className="text-4xl font-extrabold md:text-6xl">Where would you like to go?</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-white/90">
            Browse destinations for US travelers. Package prices, inclusions
            and exclusions are listed on our Pricing page.
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-6 py-16">
        {groups.map((group) => (
          <section key={group.title} className="mb-16">
            <h2 className="text-2xl font-extrabold md:text-3xl">{group.title}</h2>
            <div className="mt-7 grid gap-7 md:grid-cols-3">
              {group.list.map((place) => (
                <article key={place.name} className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-md">
                  <div className={`bg-gradient-to-br ${place.color} px-7 py-10 text-white`}>
                    <h3 className="text-3xl font-extrabold">{place.name}</h3>
                    <p className="mt-1 text-white/85">{place.country}</p>
                  </div>
                  <div className="flex flex-1 flex-col p-7">
                    <p className="flex-1 leading-7 text-gray-700">{place.description}</p>
                    <Link
                      href="/pricing"
                      className="mt-6 rounded-lg bg-gray-950 px-5 py-3 text-center font-semibold text-white hover:bg-blue-700"
                    >
                      View {place.name} package
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </section>
        ))}

        <div className="rounded-2xl border border-blue-200 bg-blue-50 p-8 text-center">
          <h2 className="text-2xl font-extrabold">Not sure which one to pick?</h2>
          <p className="mt-3 text-gray-700">Tell us your travel dates and interests.</p>
          <Link
            href="/contact"
            className="mt-6 inline-block rounded-lg bg-yellow-400 px-8 py-4 font-bold text-gray-950 hover:bg-yellow-300"
          >
            Contact Us
          </Link>
        </div>

        <p className="mt-8 text-center text-sm leading-6 text-gray-700">
          Passport, visa and entry requirements depend on the destination.
          Please check them before booking.
        </p>
      </div>
    </main>
  );
}