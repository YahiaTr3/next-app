"use client";

import { DollarSign, ShieldCheck, CalendarCheck } from "lucide-react";

const features = [
  {
    icon: <DollarSign className="w-6 h-6 text-blue-600" />,
    title: "No hidden fees",
    description: "Transparent pricing with no hidden fees.",
  },
  {
    icon: <ShieldCheck className="w-6 h-6 text-blue-600" />,
    title: "Instant booking",
    description: "Get confirmation right after you reserve.",
  },
  {
    icon: <CalendarCheck className="w-6 h-6 text-blue-600" />,
    title: "Flexibility",
    description: "Flexible options with free cancellation on many listings.",
  },
];

export default function FeaturesSection() {
  return (
    <section className="relative w-full py-16 bg-white">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-3 gap-10 text-center relative">
        {features.map((feature, i) => (
          <div key={i} className="flex flex-col items-center">
            {/* Icon wrapper */}
            <div className="w-14 h-14 flex items-center justify-center bg-blue-50 rounded-2xl mb-4 shadow-sm">
              {feature.icon}
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              {feature.title}
            </h3>
            <p className="text-sm text-gray-500">{feature.description}</p>
          </div>
        ))}
      </div>

    </section>
  );
}
