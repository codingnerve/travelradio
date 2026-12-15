import {
  Ban,
  BadgeInfo,
  CarFront,
  CircleCheck,
  Handshake,
  Headset,
  KeyRound,
  Landmark,
  MessageSquare,
  Plane,
  Radio,
  Receipt,
  RotateCcw,
  ShieldCheck,
  UtensilsCrossed,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { EmailCareButton } from "@/components/shared/EmailCareButton";
import { PageBanner } from "@/components/shared/PageBanner";
import { DocPage, docBody } from "@/components/shared/DocPage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "What We Do",
  description:
    "Travel Station World is an independent, on-demand personal concierge and digital setup assistance firm for retail consumers in the US, UK and Canada: travel, satellite radio setup, dining reservations and roadside/locksmith dispatch.",
  path: "/what-we-do",
});

type Offering = {
  title: string;
  icon: LucideIcon;
  items: { title: string; text: string }[];
};

const offerings: Offering[] = [
  {
    title: "Travel Concierge & Reservation Assistance",
    icon: Plane,
    items: [
      {
        title: "Flight, Hotel & Car Rental Coordination",
        text: "Personalized itinerary planning, fare comparison, and immediate booking assistance for domestic and international travel.",
      },
      {
        title: "Post-Booking Support",
        text: "Assisting clients with schedule changes, seat upgrades, baggage inquiries, and travel documentation checklists.",
      },
    ],
  },
  {
    title: "In-Vehicle Infotainment & Satellite Radio Setup",
    icon: Radio,
    items: [
      {
        title: "Plan Selection & Subscription Onboarding",
        text: "Helping drivers and car buyers compare, purchase, and renew in-car audio and satellite radio packages (such as SiriusXM for US clients).",
      },
      {
        title: "Device & Vehicle Activation Support",
        text: "Guided, step-by-step assistance to link vehicle Radio IDs/VINs, send refresh signals, and complete account setup for seamless in-car listening.",
      },
    ],
  },
  {
    title: "Dining, Cafes & Culinary Reservations",
    icon: UtensilsCrossed,
    items: [
      {
        title: "Restaurant & Cafe Table Bookings",
        text: "Securing dine-in reservations at local restaurants, specialty cafes, lounges, and fine-dining venues for everyday meals or special occasions.",
      },
      {
        title: "Group Dining & Dietary Coordination",
        text: "Arranging private dining tables, group seating, and special menu or dietary accommodations on the client's behalf.",
      },
    ],
  },
  {
    title: "Roadside & Emergency Locksmith Dispatch Assistance (US, UK & Canada)",
    icon: KeyRound,
    items: [
      {
        title: "Car Breakdown & Windscreen Repair",
        text: "Assisting stranded or affected motorists with locating and dispatching local roadside recovery operators, mobile mechanics, and emergency windscreen repair/replacement technicians.",
      },
      {
        title: "Emergency Locksmith Assistance",
        text: "Rapid sourcing, availability verification, and appointment/callout scheduling with 24/7 local certified locksmiths for vehicle, residential, or commercial lockouts and urgent security repairs.",
      },
    ],
  },
];

const steps: { title: string; text: string }[] = [
  {
    title: "Client Inquiry",
    text: "A retail customer in the US, UK, or Canada contacts Travel Station World via our support desk (phone/web) requesting assistance with a travel reservation, satellite radio activation, dining booking, or urgent roadside/locksmith dispatch.",
  },
  {
    title: "Consultation & Quote",
    text: "Our concierge agent reviews available options and provides a clear, upfront breakdown of the third-party vendor's retail cost (or callout rate) plus Travel Station World’s transparent concierge/service facilitation fee.",
  },
  {
    title: "Service Delivery & Customer Satisfaction First",
    text: "Our specialist executes the reservation, live activation guidance, or local dispatch coordination first—ensuring the service is completed and the customer is satisfied before any service fee is charged.",
  },
  {
    title: "Explicit Authorization & Post-Delivery Billing",
    text: "Once the service is delivered to the customer's satisfaction and the customer verbally or digitally confirms the exact total amount, we process the agreed concierge fee and issue an itemized digital receipt detailing the service rendered, third-party vendor confirmation/reference ID, and support contact information.",
  },
];

const commitments: { title: string; text: string; icon: LucideIcon }[] = [
  {
    title: "Post-Delivery Billing & Satisfaction-First Model (Zero Pre-Delivery Risk)",
    icon: CircleCheck,
    text: "Travel Station World fulfills its concierge, booking, activation, or dispatch coordination services prior to collecting its service facilitation fee. Customers are billed for our service only after delivery is confirmed and they express satisfaction, virtually eliminating non-delivery disputes and unfulfilled-service chargebacks.",
  },
  {
    title: "Non-Applicability of IATA Accreditation (Concierge & Retail Facilitation Model)",
    icon: Landmark,
    text: "Travel Station World operates strictly as an independent personal concierge and booking facilitation desk—not as an accredited airline ticketing agency, Global Distribution System (GDS) ticket-issuing consolidator, or tour operator. Under IATA regulations, accreditation is required only for agencies holding direct airline ticketing stock and settling bulk airline funds through the Billing and Settlement Plan (BSP) or ARC. Because Travel Station World executes all travel arrangements directly through public retail channels, official airline portals, or licensed retail booking platforms on the client’s behalf—and charges only a transparent concierge facilitation fee—IATA accreditation is neither required nor applicable to our business model.",
  },
  {
    title: "Independent Dispatch & Facilitation (No On-Site Contracting Liability)",
    icon: CarFront,
    text: "For roadside assistance and emergency locksmith requests (vehicle breakdown, windscreen repair/replacement, and locksmith callouts), Travel Station World acts solely as a remote scheduling and dispatch concierge. All on-site physical work is performed directly by independent, licensed, and insured local locksmiths or recovery operators, with clear disclosure provided to the customer prior to dispatch.",
  },
  {
    title: "Zero Custodial Holding / No Future-Dated Escrow",
    icon: Wallet,
    text: "Travel Station World does not hold customer funds on deposit, in escrow, or in reserve for future travel packages, unissued tickets, holiday layaway plans, or deferred bookings. All third-party travel reservations, dining bookings, local dispatches, and satellite radio activations are executed immediately, and our service fee is collected only upon completion and customer satisfaction—eliminating long-term future delivery exposure.",
  },
  {
    title: "Independent Third-Party Disclosure",
    icon: BadgeInfo,
    text: "Travel Station World operates strictly as an independent concierge and facilitation service. All websites, call scripts, and invoices clearly state that we are not affiliated with, endorsed by, or acting as the official corporate office of any airline, hotel chain, car rental agency, restaurant, satellite radio provider (e.g., SiriusXM), locksmith, or local roadside recovery network.",
  },
  {
    title: "No Unauthorized Recurring Billing",
    icon: Ban,
    text: "Charges are processed strictly on a per-request, one-time transactional basis following service delivery and documented customer consent. Any ongoing third-party subscription renewals (such as satellite radio plans) are billed directly by the respective service provider, not by Travel Station World.",
  },
  {
    title: "Clear Refund & Cancellation Policy",
    icon: RotateCcw,
    text: "Service facilitation fees are clearly distinguished from third-party pass-through costs, with transparent refund terms provided prior to checkout and on every customer receipt.",
  },
  {
    title: "Dedicated Customer Support",
    icon: Headset,
    text: "Multi-channel post-purchase support is available to resolve booking, dispatch, or activation questions immediately and prevent avoidable chargebacks.",
  },
];

const stepIcons: LucideIcon[] = [MessageSquare, Receipt, Handshake, ShieldCheck];

export default function WhatWeDoPage() {
  return (
    <>
      <PageBanner title="What We Do" />
      <DocPage>
        <h2 className="text-[1.9rem] font-bold sm:text-[2.15rem]">Company Overview</h2>
        <p className={`mt-4 ${docBody}`}>
          Travel Station World is an independent, on-demand personal concierge and digital setup
          assistance firm serving retail consumers across the United States, the United Kingdom,
          and Canada. Inspired by traditional bank-card concierge desks, we bridge the gap between
          complex service providers and busy consumers—handling research, price comparison, account
          onboarding, live activation assistance, urgent roadside and locksmith dispatch
          coordination, and everyday dining and travel bookings for retail clients. We operate on a
          customer-first model, delivering and verifying our concierge service first and collecting
          our service fee only after the customer is satisfied.
        </p>

        <section aria-labelledby="offerings-title" className="mt-12">
          <h2 id="offerings-title" className="text-[1.6rem] font-bold sm:text-[1.85rem]">
            Core Service Offerings
          </h2>
          <ul className="mt-6 grid gap-5 md:grid-cols-2">
            {offerings.map(({ title, icon: Icon, items }) => (
              <li key={title} className="rounded-2xl bg-mist p-7 sm:p-8">
                <span
                  aria-hidden
                  className="flex h-[58px] w-[58px] items-center justify-center rounded-xl bg-orange/10 text-orange"
                >
                  <Icon className="h-7 w-7" strokeWidth={1.75} />
                </span>
                <h3 className="mt-5 text-[1.25rem] font-bold">{title}</h3>
                <dl className="mt-4 space-y-4">
                  {items.map((item) => (
                    <div key={item.title}>
                      <dt className="font-semibold text-navy">{item.title}</dt>
                      <dd className="mt-1 text-[0.98rem] leading-relaxed text-[#6b7280]">
                        {item.text}
                      </dd>
                    </div>
                  ))}
                </dl>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="process-title" className="mt-14">
          <h2 id="process-title" className="text-[1.6rem] font-bold sm:text-[1.85rem]">
            How Our Process Works
          </h2>
          <p className="mt-1 text-[1rem] font-medium text-orange">
            Customer Flow & Billing Transparency
          </p>
          <ol className="mt-6 grid gap-5 sm:grid-cols-2">
            {steps.map((step, i) => {
              const Icon = stepIcons[i];
              return (
                <li key={step.title} className="rounded-2xl border border-line p-7">
                  <div className="flex items-center gap-3">
                    <span
                      aria-hidden
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-navy text-[0.95rem] font-bold text-white"
                    >
                      {i + 1}
                    </span>
                    <Icon aria-hidden className="h-6 w-6 text-orange" strokeWidth={1.75} />
                  </div>
                  <h3 className="mt-4 text-[1.15rem] font-bold">{step.title}</h3>
                  <p className="mt-2 text-[0.98rem] leading-relaxed text-[#6b7280]">{step.text}</p>
                </li>
              );
            })}
          </ol>
        </section>

        <section aria-labelledby="commitments-title" className="mt-14">
          <h2 id="commitments-title" className="text-[1.6rem] font-bold sm:text-[1.85rem]">
            Compliance, Escrow & Risk-Mitigation Commitments
          </h2>
          <ul className="mt-6 space-y-4">
            {commitments.map(({ title, text, icon: Icon }) => (
              <li key={title} className="flex gap-5 rounded-2xl bg-mist p-6 sm:p-7">
                <span
                  aria-hidden
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange/10 text-orange"
                >
                  <Icon className="h-6 w-6" strokeWidth={1.75} />
                </span>
                <div>
                  <h3 className="text-[1.1rem] font-bold">{title}</h3>
                  <p className="mt-1.5 text-[0.98rem] leading-relaxed text-[#6b7280]">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-10 rounded-2xl bg-orange/10 px-6 py-7 text-center">
          <p className="font-medium text-navy">Need help with a booking, activation or dispatch?</p>
          <EmailCareButton className="mt-4" />
        </div>
      </DocPage>
    </>
  );
}
