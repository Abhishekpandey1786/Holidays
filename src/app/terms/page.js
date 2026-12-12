import Link from "next/link";

// Sirf asli details bharein.
const UPDATED = ""; // jis din terms final karein
const GOVERNING_LAW = ""; // jaise aapke legal advisor batayein

const sections = [
  ["About us", "HolidayPackages is an independent travel service offering vacation packages and planning help for US travelers. We are not a government agency or an airline."],
  ["Quotes and booking", "Website listings are not a confirmed booking. We send a written quote with the total price, inclusions, exclusions and cancellation terms. A booking is confirmed only after you accept the quote, pay as stated in it and receive our written confirmation."],
  ["Prices and payment", "Prices are in US dollars (USD), per person, based on two people sharing a room, unless stated otherwise. Prices can change with travel date and availability until your booking is confirmed. Payment amounts and due dates are stated in your quote."],
  ["Flights and other costs", "Listed packages do not include flights, visa or entry authorisation, travel insurance, other meals or personal expenses."],
  ["Passports, visas and health", "You are responsible for valid passports, visas and other entry or health requirements. We do not issue visas or passports."],
  ["Third-party suppliers", "Hotels, transport and activities are provided by other businesses, and their terms also apply. We share the relevant terms before you pay."],
  ["Changes and cancellations", "Changes and cancellations follow our Cancellation & Refund Policy and the terms in your written quote."],
  ["Responsibility", "We take reasonable care in arranging your booking. We are not responsible for events outside our reasonable control, such as severe weather or government restrictions. Nothing in these terms limits rights you have under applicable law."],
  ["Website use", "Please do not misuse this website or copy its content without permission. We try to keep information accurate and correct errors when we find them."],
];

export default function Terms() {
  return (
    <main className="bg-gray-50 text-gray-900">
      <header className="bg-gradient-to-br from-sky-950 via-blue-900 to-cyan-800 px-6 py-20 text-center text-white">
        <h1 className="text-4xl font-extrabold md:text-6xl">Terms &amp; Conditions</h1>
        <p className="mt-5 text-lg text-white/90">Please read these before booking a vacation package.</p>
        {UPDATED && <p className="mt-3 text-sm text-white/80">Last updated: {UPDATED}</p>}
      </header>

      <div className="mx-auto max-w-3xl space-y-6 px-6 py-16">
        {sections.map(([title, text], i) => (
          <section key={title} className="rounded-2xl border border-gray-100 bg-white p-7 shadow-sm md:p-9">
            <h2 className="text-2xl font-extrabold">
              <span className="mr-3 text-blue-700">{i + 1}.</span>
              {title}
            </h2>
            <p className="mt-4 leading-8 text-gray-700">{text}</p>
          </section>
        ))}

        {GOVERNING_LAW && (
          <p className="leading-8 text-gray-700">These terms are governed by the laws of {GOVERNING_LAW}.</p>
        )}

        
      </div>
    </main>
  );
}