import PricingCard from "../components/PricingCard";

const pricingPlans = [
  {
    id: 1,
    name: "Starter",
    price: "29",
    period: "/month",
    description: "Perfect for hobbyists and individuals getting started.",
    features: [
      "Up to 5 team members",
      "Basic analytics dashboard",
      "Community support",
      "20GB secure cloud storage",
    ],
    isPopular: false,
    ctaText: "Start Free Trial",
    ctaLink: "#",
  },
  {
    id: 2,
    name: "Professional",
    price: "49",
    period: "/month",
    description:
      "Ideal for growing teams requiring advanced collaboration tools.",
    features: [
      "Unlimited team members",
      "Advanced real-time analytics",
      "24/7 Priority email support",
      "100GB secure cloud storage",
      "Custom integrations & API access",
    ],
    isPopular: true,
    ctaText: "Get Professional",
    ctaLink: "#",
  },
  {
    id: 3,
    name: "Full Experience",
    price: "199",
    period: "/month",
    description:
      "Built for enterprises needing maximum scale, speed, and security.",
    features: [
      "Everything in Professional",
      "Dedicated account manager",
      "99.9% Uptime SLA guarantee",
      "Unlimited cloud storage",
      "Custom security & SSO configurations",
    ],
    isPopular: false,
    ctaText: "Contact Sales",
    ctaLink: "#",
  },
];

// 2. Isolated Pricing Card Component

// 3. Main Export Component
export default function Pricing() {
  return (
    <section
      className=" bg-slate-950 py-20 px-6 sm:px-8 lg:px-12 overflow-hidden text-slate-100"
      id="pricing"
    >
      {/* Header Section */}
      <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
          Simple, Transparent{" "}
          <span className="block mt-1 bg-linear-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            Pricing Plans
          </span>
        </h2>
        <p className="text-slate-400 mt-4 text-base sm:text-lg leading-relaxed">
          Choose the plan that best fits your needs and start building with
          BirdCode today.
        </p>
      </div>

      {/* Pricing Grid responsive layout */}
      <div className="mx-auto max-w-7xl grid grid-cols-1 gap-8 md:grid-cols-3 items-stretch lg:gap-12 px-2">
        {pricingPlans.map((plan) => (
          <PricingCard key={plan.id} plan={plan} />
        ))}
      </div>
    </section>
  );
}
