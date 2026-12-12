import Link from "next/link";
const EMAIL = "privacy@holidaypackages.com";
const link = "font-semibold text-blue-700 underline";

function Section({ title, children }) {
  return (
    <section className="rounded-2xl border border-gray-100 bg-white p-7 shadow-sm md:p-9">
      <h2 className="border-l-4 border-yellow-400 pl-4 text-2xl font-extrabold">{title}</h2>
      <div className="mt-4 space-y-3 leading-8 text-gray-700">{children}</div>
    </section>
  );
}

export default function PrivacyPolicy() {
  return (
    <main className="bg-gray-50 text-gray-900">
      <header className="bg-gradient-to-br from-sky-950 via-blue-900 to-cyan-800 px-6 py-20 text-center text-white">
        <h1 className="text-4xl font-extrabold md:text-6xl">Privacy Policy</h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-white/90">
          How HolidayPackages handles information when you use this website or contact us.
        </p>
      </header>

      <div className="mx-auto max-w-3xl space-y-6 px-6 py-16">
      <Section title="Information we collect">
        <p>Details you send us, such as your name, email, phone number, travel dates and requirements.</p>
        <p>Technical data such as IP address, browser, device and pages visited.</p>
      </Section>

      <Section title="How we use it">
        <p>To answer enquiries, prepare quotes, arrange bookings, keep the website secure, measure our advertising and meet legal duties.</p>
      </Section>

      <Section title="Who we share it with">
        <p>Hotels and other travel suppliers needed for your booking, service providers such as website hosting, email and advertising measurement, and authorities where the law requires it.</p>
      </Section>
      <Section title="Retention and security">
        <p>We keep information only as long as needed for the purposes above or as the law requires. We use reasonable safeguards, but no online system is completely secure.</p>
      </Section>

      <Section title="Your choices">
        <p>
          You can ask to see, correct or delete your information
          {EMAIL ? ` by emailing ${EMAIL}` : " through our Contact page"}.
          Depending on where you live, you may have additional privacy rights.
        </p>
        <p>This website does not currently respond to browser Do Not Track signals.</p>
      </Section>

      <Section title="Children">
        <p>This website is not directed to children under 13, and we do not knowingly collect their information.</p>
      </Section>

      <Section title="Changes to this policy">
        <p>We post updates on this page with a new effective date.</p>
      </Section>

      <div className="pt-6 text-center">
        <h2 className="text-2xl font-extrabold">Questions about your data?</h2>
        <Link href="/contact" className="mt-5 inline-block rounded-lg bg-yellow-400 px-8 py-4 font-bold text-gray-950 hover:bg-yellow-300">
          Contact Us
        </Link>
      </div>
      </div>
    </main>
  );
}