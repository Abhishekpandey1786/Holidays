import Link from "next/link";

// Sirf asli details bharein. Khali field nahi dikhegi.
const BUSINESS = { name: "", address: "", phone: "", email: "" };
const REG = { california: "", florida: "", washington: "" };

const links = [
  ["/about", "About"],
  ["/places", "Destinations"],
  ["/pricing", "Pricing"],
  ["/faq", "FAQ"],
  ["/contact", "Contact"],
  ["/privacy-policy", "Privacy Policy"],
  ["/terms", "Terms"],
  ["/cancellation-policy", "Cancellation & Refund Policy"],
];

export default function Footer() {
  const details = [
    ...Object.values(BUSINESS),
    REG.california && `CST ${REG.california}`,
    REG.florida && `Fla. Seller of Travel Reg. No. ${REG.florida}`,
    REG.washington && `Washington Seller of Travel No. ${REG.washington}`,
  ].filter(Boolean);

  return (
    <footer className="bg-gray-950 py-12 text-white">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="text-2xl font-bold">Holiday Travels</h2>
        <p className="mt-3 text-gray-300">
          Vacation packages for US travelers. Prices in USD.
        </p>

        <nav className="mt-6 flex flex-wrap gap-5 text-sm">
          {links.map(([href, label]) => (
            <Link key={href} href={href} className="hover:text-yellow-300">
              {label}
            </Link>
          ))}
        </nav>

        {details.length > 0 && (
          <address className="mt-6 space-y-1 text-sm not-italic text-gray-300">
            {details.map((d) => (
              <p key={d}>{d}</p>
            ))}
          </address>
        )}

        <p className="mt-6 max-w-3xl text-sm leading-6 text-gray-400">
          We are an independent travel service, not a government agency, and we
          do not issue visas or passports.
        </p>
        <p className="mt-4 text-sm text-gray-400">
          © 2026 HolidayPackages. All rights reserved.
        </p>
      </div>
    </footer>
  );
}