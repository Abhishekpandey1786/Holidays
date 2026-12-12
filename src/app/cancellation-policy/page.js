import Link from "next/link";
const TIERS = [];
const REFUND_DAYS = "30";
const EMAIL = "support@holidaypackages.com";

function Section({ title, children }) {
  return (
    <section className="rounded-2xl border border-gray-100 bg-white p-7 shadow-sm md:p-9">
      <h2 className="border-l-4 border-yellow-400 pl-4 text-2xl font-extrabold">{title}</h2>
      <div className="mt-4 space-y-3 leading-8 text-gray-700">{children}</div>
    </section>
  );
}

export default function CancellationPolicy() {
  return (
    <main className="bg-gray-50 text-gray-900">
      <header className="bg-gradient-to-br from-sky-950 via-blue-900 to-cyan-800 px-6 py-20 text-center text-white">
        <h1 className="text-4xl font-extrabold md:text-6xl">Cancellation &amp; Refund Policy</h1>
        <p className="mt-5 text-lg text-white/90">How to cancel, and how refunds work.</p>
      </header>

      <div className="mx-auto max-w-3xl space-y-6 px-6 py-16">
      <Section title="How to cancel">
        <p>
          Send your cancellation request in writing
          {EMAIL ? ` to ${EMAIL}` : " through our Contact page"}. Include your
          name, booking reference, package and travel dates. The date we receive
          your request is used to work out any refund.
        </p>
      </Section>

      <Section title="Cancellation charges">
        {TIERS.length > 0 ? (
          <table className="w-full border-collapse text-left">
            <thead>
              <tr>
                <th className="border p-3">When you cancel</th>
                <th className="border p-3">Refund</th>
              </tr>
            </thead>
            <tbody>
              {TIERS.map(([when, refund]) => (
                <tr key={when}>
                  <td className="border p-3">{when}</td>
                  <td className="border p-3">{refund}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p>
            Charges depend on the package and the hotel or supplier. The charges
            and deadlines for your booking are stated in your written quote
            before you pay.
          </p>
        )}
        <p>Some supplier rates are non-refundable. We tell you this before payment.</p>
      </Section>

      <Section title="Refunds">
        <p>
          Approved refunds are sent to the original payment method
          {REFUND_DAYS ? ` within ${REFUND_DAYS} business days` : ""}. Your bank
          or card provider may take additional time to show the amount.
        </p>
      </Section>

      <Section title="Changes to your booking">
        <p>
          Date or name changes depend on availability and supplier rules. We
          confirm any extra cost in writing before making a change.
        </p>
      </Section>

      <Section title="If we or a supplier cancel">
        <p>
          We will tell you as soon as possible and offer an alternative or a
          refund of the amount you paid for the cancelled services.
        </p>
      </Section>
      </div>
    </main>
  );
}