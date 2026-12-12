import Link from "next/link";

// Har jawab aapke asli process aur policy se match hona chahiye.
const faqs = [
  {
    q: "How can I book a vacation package?",
    a: "Contact us with your package and travel dates. We check availability and send a written quote with the total price and booking terms.",
  },
  {
    q: "Are international flights included?",
    a: "No. Our listed packages do not include flights.",
  },
  {
    q: "Are prices displayed in USD?",
    a: "Yes. Prices are in US dollars, per person, based on two people sharing a room.",
  },
  {
    q: "What is included in the price?",
    a: "Hotel stay, daily breakfast, airport transfers, hotel taxes and mandatory resort fees. Check the Pricing page for what is not included.",
  },
  {
    q: "Can I cancel my booking?",
    a: "Cancellation and refund terms depend on the package and supplier. Read them in your quote and our Cancellation & Refund Policy before paying.",
  },
  {
    q: "Do you arrange visas or passports?",
    a: "No. We do not issue visas or passports and are not a government agency. Please check the entry requirements for your destination before booking.",
  },
];

export default function FAQ() {
  return (
    <main className="bg-gray-50 text-gray-900">
      <header className="bg-gradient-to-br from-sky-950 via-blue-900 to-cyan-800 px-6 py-20 text-center text-white">
        <h1 className="text-4xl font-extrabold md:text-6xl">Frequently Asked Questions</h1>
        <p className="mt-5 text-lg text-white/90">Booking, prices, flights and cancellations.</p>
      </header>

      <div className="mx-auto max-w-3xl px-6 py-16">
        <div className="space-y-4">
          {faqs.map((item) => (
            <details key={item.q} className="rounded-xl bg-white p-6 shadow-sm">
              <summary className="cursor-pointer text-lg font-bold">{item.q}</summary>
              <p className="mt-4 leading-7 text-gray-700">{item.a}</p>
            </details>
          ))}
        </div>

        <div className="mt-12 text-center">
          <h2 className="text-2xl font-extrabold">Still have a question?</h2>
          <Link href="/contact" className="mt-5 inline-block rounded-lg bg-yellow-400 px-8 py-4 font-bold text-gray-950 hover:bg-yellow-300">
            Contact Us
          </Link>
        </div>
      </div>
    </main>
  );
}