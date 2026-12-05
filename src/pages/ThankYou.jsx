import { useEffect, useState } from "react";
import { useParams, useSearchParams, Link } from "react-router-dom";
import { CheckCircle, Loader2 } from "lucide-react";
import discoveryHavenLogo from "../assets/dh.png";
import { ButtonLink } from "../components/ui/Button";
import { Seo } from "../components/Seo";

// Names and prices for the Meta Purchase event, keyed by the slug that
// api/create-checkout.js puts in the callback URL. Prices must match the
// server-side COURSES map there.
const COURSE_NAMES = {
  "creative-quest": { name: "Creative Quest", price: 75000 },
  "loud-and-fearless": { name: "Loud & Fearless", price: 80000 },
  "curiosity-box": { name: "The Curiosity Box", price: 50000 },
  "eq-lab": { name: "The EQ Lab", price: 50000 },
};

// Paystack sends families here after checkout, adding ?reference=...
// Visiting the URL is not proof of payment, so this page asks the server
// to verify the reference with Paystack before confirming anything or
// reporting a Purchase. Enrolment itself is fulfilled by the webhook.
export default function ThankYou() {
  const { slug } = useParams();
  const [params] = useSearchParams();
  const reference = params.get("reference") || params.get("trxref");
  const course = COURSE_NAMES[slug];
  const [status, setStatus] = useState(reference ? "checking" : "unverified");

  useEffect(() => {
    if (!reference) return;
    let cancelled = false;
    fetch("/api/verify-payment", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ reference, course: slug }),
    })
      .then((res) => res.json().then((data) => ({ ok: res.ok, data })))
      .then(({ ok, data }) => {
        if (cancelled) return;
        if (ok && data.verified) {
          setStatus("verified");
          // Report each verified reference once, even on a page refresh.
          const key = `dh-purchase-${reference}`;
          if (window.fbq && course && !sessionStorage.getItem(key)) {
            sessionStorage.setItem(key, "1");
            window.fbq("track", "Purchase", {
              value: Number(course.price),
              currency: "NGN",
              content_name: course.name,
              content_type: "product",
            });
          }
        } else {
          setStatus("unverified");
        }
      })
      .catch(() => !cancelled && setStatus("unverified"));
    return () => {
      cancelled = true;
    };
  }, [reference, slug, course]);

  const name = course?.name || "your course";

  return (
    <div className="dh-background-icons flex min-h-screen flex-col bg-ink text-white">
      <Seo title="Thank you" description="Discovery Haven enrolment confirmation." />
      <header className="px-6 py-4">
        <Link to="/" className="inline-flex items-center gap-2">
          <img src={discoveryHavenLogo} alt="" className="h-9 w-9" />
          <span className="font-logo text-xl">Discovery Haven</span>
        </Link>
      </header>

      <main className="flex flex-1 items-center justify-center px-4 py-16">
        <div className="mx-auto max-w-2xl text-center">
          {status === "checking" && (
            <div role="status">
              <Loader2 size={48} className="mx-auto mb-6 animate-spin text-yellow" aria-hidden="true" />
              <h1 className="mb-4 font-cherry text-h2">Confirming your payment…</h1>
              <p className="font-body text-lead text-white/80">This only takes a moment.</p>
            </div>
          )}

          {status === "verified" && (
            <>
              <CheckCircle size={56} className="mx-auto mb-6 text-yellow" aria-hidden="true" />
              <h1 className="mb-4 font-cherry text-h1">You’re in. Welcome to the Haven.</h1>
              <p className="mx-auto mb-10 max-w-xl font-body text-lead text-white/85">
                Your payment for <strong>{name}</strong> is confirmed. Look out
                for a confirmation email with everything you need to get
                started.
              </p>
              <div className="mb-8 rounded-4xl bg-yellow p-8 text-left text-ink">
                <h2 className="mb-5 text-center font-cherry text-h3">What happens next</h2>
                <ol className="flex flex-col gap-4">
                  {[
                    "Check your email for your confirmation and onboarding details.",
                    "Dates, times and joining details are in your onboarding email.",
                    "Join the Haven Tribe WhatsApp community for parent updates.",
                  ].map((step, i) => (
                    <li key={step} className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-ink font-body text-xs font-bold text-white">
                        {i + 1}
                      </span>
                      <span className="font-body leading-relaxed">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
              <ButtonLink
                to="https://chat.whatsapp.com/Hts4KLTDFCC5zZSQ4sxuaK?s=cl&p=a&ilr=4&amv=3"
                variant="secondary"
                size="lg"
                target="_blank"
                rel="noopener noreferrer"
              >
                Join the Haven Tribe community
              </ButtonLink>
            </>
          )}

          {status === "unverified" && (
            <>
              <h1 className="mb-4 font-cherry text-h2">Thank you</h1>
              <p className="mx-auto mb-10 max-w-xl font-body text-lead text-white/85">
                We couldn’t confirm a payment from this page. If you completed
                payment, you’ll receive a confirmation email shortly. If it
                doesn’t arrive, email us at{" "}
                <a href="mailto:info@discoveryhaven.org" className="font-bold text-yellow underline">
                  info@discoveryhaven.org
                </a>
                .
              </p>
            </>
          )}

          <div className="mt-6">
            <Link to="/haven-academy" className="font-body text-sm text-white/75 underline hover:text-white">
              Explore our other programmes
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
