import { CheckIcon } from "lucide-react";

export default function PricingCard({ plan }) {
  return (
    <div
      className={`relative flex flex-col justify-between rounded-2xl p-8 shadow-xl transition-all duration-300  hover:-translate-y-1 bg-slate-900/60 backdrop-blur-md border ${
        plan.isPopular
          ? "border-slate-900 ring-2 ring-blue-500/20 md:scale-105 z-10"
          : "border-slate-800 hover:border-slate-700"
      }`}
    >
      {/* Popular Badge */}
      {plan.isPopular && (
        <span className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-linear-to-r from-blue-500 to-cyan-500 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-white shadow-md">
          Most Popular
        </span>
      )}

      <div>
        {/* Header */}
        <h3 className=" font-bold text-2xl sm:text-3xl lg:text-4xl  tracking-tight">
          {plan.name}
        </h3>
        <p className="text-sm mt-2 md:4 text-slate-400 min-h-10">
          {plan.description}
        </p>

        {/* Pricing */}
        <div className="my-6 flex items-baseline text-white">
          <span className="text-4xl font-extrabold tracking-tight bg-linear-to-b from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            $
          </span>
          <span className="text-5xl font-extrabold tracking-tight bg-linear-to-b from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            {plan.price}
          </span>
          <span className="ml-1 text-xl font-semibold  text-slate-400">
            {plan.period}
          </span>
        </div>

        {/* Features List */}
        <ul className="space-y-4 border-t border-slate-800 pt-6">
          {plan.features.map((feature, idx) => (
            <li key={idx} className="flex items-start text-sm text-slate-300">
              {/* Checkmark Icon */}
              <CheckIcon className="mr-2  h-5 w-5   text-gray-600" />
              {feature}
            </li>
          ))}
        </ul>
      </div>

      {/* Call to Action Button */}
      <div className="mt-8">
        <a
          href={plan.ctaLink}
          className={`block w-full rounded-xl py-3 px-6 text-center text-sm font-semibold transition-all duration-200 ${
            plan.isPopular
              ? "bg-linear-to-r from-blue-500 to-cyan-500 text-white hover:opacity-90 shadow-lg shadow-blue-500/20"
              : "bg-slate-800 text-slate-200 hover:bg-slate-700"
          }`}
        >
          {plan.ctaText}
        </a>
      </div>
    </div>
  );
}
