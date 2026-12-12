import Link from "next/link";

// Sirf asli details bharein. Khali field page par nahi dikhegi.
const BUSINESS = {
  "Business name": "HolidayPackages",
  Email: "info@holidaypackages.com",
  "Registration number": "",
};

export default function About() {
  const details = Object.entries(BUSINESS).filter(([, value]) => value);

  return (
    <main className="bg-gray-50 text-gray-900">
      <header className="bg-gradient-to-br from-sky-950 via-blue-900 to-cyan-800 px-6 py-20 text-center text-white">
        <h1 className="text-4xl font-extrabold md:text-6xl">About HolidayPackages</h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-white/90">
          Vacation packages and travel planning help for US travelers, with
          prices in US dollars.
        </p>
      </header>

      <div className="mx-auto max-w-5xl space-y-6 px-6 py-16">
        <section className="rounded-2xl border border-gray-100 bg-white p-7 shadow-sm md:p-9">
          <h2 className="border-l-4 border-yellow-400 pl-4 text-2xl font-extrabold">What we offer</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {["Vacation packages with hotel stays", "Destination information", "Written quotes for your travel dates"].map((item) => (
              <p key={item} className="rounded-xl bg-blue-50 p-5 font-semibold leading-7">{item}</p>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-gray-100 bg-white p-7 shadow-sm md:p-9">
          <h2 className="border-l-4 border-yellow-400 pl-4 text-2xl font-extrabold">How booking works</h2>
          <p className="mt-4 leading-8 text-gray-700">
            Choose a package and send us your travel dates. We reply with a
            written quote showing the total price, inclusions, exclusions and
            cancellation terms. Please review it before making any payment.
          </p>
        </section>

        <section className="rounded-2xl border border-gray-100 bg-white p-7 shadow-sm md:p-9">
          <h2 className="border-l-4 border-yellow-400 pl-4 text-2xl font-extrabold">Please note</h2>
          <p className="mt-4 leading-8 text-gray-700">
            We are an independent travel service, not a government agency, and
            we do not issue passports or visas.
          </p>
        </section>

        {details.length > 0 && (
          <section className="rounded-2xl border border-gray-100 bg-white p-7 shadow-sm md:p-9">
            <h2 className="border-l-4 border-yellow-400 pl-4 text-2xl font-extrabold">Business information</h2>
            <dl className="mt-4 space-y-2 text-gray-700">
              {details.map(([label, value]) => (
                <div key={label}>
                  <dt className="inline font-semibold">{label}: </dt>
                  <dd className="inline">{value}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        <div className="pt-6 text-center">
          <Link href="/pricing" className="inline-block rounded-lg bg-yellow-400 px-8 py-4 font-bold text-gray-950 hover:bg-yellow-300">
            View Vacation Packages
          </Link>
          <p className="mt-6">
            <Link href="/contact" className="font-semibold text-blue-700 underline">Contact Us</Link>
          </p>
        </div>
      </div>
    </main>
  );
}