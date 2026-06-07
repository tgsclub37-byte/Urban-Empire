import { Truck, Recycle, Shield, Zap } from "lucide-react";

const features = [
  {
    icon: <Truck size={28} />,
    title: "FREE WORLDWIDE SHIPPING",
    description: "On all orders over $150. Express delivery available.",
  },
  {
    icon: <Recycle size={28} />,
    title: "SUSTAINABLE MATERIALS",
    description: "Ethically sourced fabrics. Carbon-neutral packaging.",
  },
  {
    icon: <Shield size={28} />,
    title: "LIFETIME WARRANTY",
    description: "Built to last. If it breaks, we replace it. No questions.",
  },
  {
    icon: <Zap size={28} />,
    title: "EXCLUSIVE ACCESS",
    description: "Members get first dibs on drops, collabs, and events.",
  },
];

export default function Features() {
  return (
    <section className="py-20 bg-urban-gray border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((f) => (
            <div
              key={f.title}
              className="group text-center space-y-4 p-6 hover:bg-urban-mid/50 transition-colors duration-300 cursor-default"
            >
              <div className="inline-flex items-center justify-center w-14 h-14 border border-urban-accent/30 text-urban-accent group-hover:bg-urban-accent group-hover:text-urban-black transition-all duration-300">
                {f.icon}
              </div>
              <h3 className="font-heading text-sm font-semibold tracking-wider text-urban-white">
                {f.title}
              </h3>
              <p className="text-xs text-urban-light/50 leading-relaxed">
                {f.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
