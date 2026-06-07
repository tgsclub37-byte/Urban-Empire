import { ArrowUpRight } from "lucide-react";

const collections = [
  {
    title: "STREET KINGS",
    subtitle: "Menswear",
    description: "Bold silhouettes that command attention. From oversized fits to tailored edge.",
    image:
      "https://images.pexels.com/photos/7880141/pexels-photo-7880141.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=700",
    tag: "NEW",
  },
  {
    title: "NIGHT CITY",
    subtitle: "Womenswear",
    description: "Fearless fashion for the after-dark crowd. Neon-inspired, dark-hearted.",
    image:
      "https://images.pexels.com/photos/18632573/pexels-photo-18632573.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=700",
    tag: "HOT",
  },
  {
    title: "CONCRETE",
    subtitle: "Unisex",
    description: "Raw, utilitarian essentials. Built for the streets, designed for comfort.",
    image:
      "https://images.pexels.com/photos/13863812/pexels-photo-13863812.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=700",
    tag: "DROP",
  },
  {
    title: "SOLE CULTURE",
    subtitle: "Footwear",
    description: "Limited edition kicks and everyday staples that define your walk.",
    image:
      "https://images.pexels.com/photos/16923479/pexels-photo-16923479.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=700",
    tag: "LIMITED",
  },
];

export default function Collections() {
  return (
    <section id="collections" className="py-24 bg-urban-black relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <div>
            <span className="text-xs font-heading tracking-[0.3em] text-urban-accent uppercase">
              Curated For You
            </span>
            <h2 className="font-display text-6xl sm:text-7xl mt-3 text-urban-white">
              THE COLLECTIONS
            </h2>
          </div>
          <a
            href="#"
            className="group inline-flex items-center gap-2 text-sm font-heading tracking-wider text-urban-light hover:text-urban-accent transition-colors"
          >
            VIEW ALL
            <ArrowUpRight
              size={16}
              className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
            />
          </a>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {collections.map((col, i) => (
            <div
              key={col.title}
              className="group relative overflow-hidden bg-urban-dark cursor-pointer"
              style={{ animationDelay: `${i * 0.15}s` }}
            >
              {/* Tag */}
              <div className="absolute top-4 left-4 z-20">
                <span className="px-3 py-1 bg-urban-accent text-urban-black text-[10px] font-heading font-bold tracking-wider">
                  {col.tag}
                </span>
              </div>

              {/* Image */}
              <div className="relative h-[420px] overflow-hidden">
                <img
                  src={col.image}
                  alt={col.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-urban-black via-urban-black/20 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-500" />
              </div>

              {/* Info overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-6 z-10">
                <span className="text-[10px] font-heading tracking-[0.2em] text-urban-accent/80 uppercase">
                  {col.subtitle}
                </span>
                <h3 className="font-display text-3xl mt-1 text-urban-white group-hover:text-urban-accent transition-colors duration-300">
                  {col.title}
                </h3>
                <p className="text-sm text-urban-light/60 mt-2 max-h-0 group-hover:max-h-20 overflow-hidden transition-all duration-500">
                  {col.description}
                </p>
                <div className="flex items-center gap-2 mt-4 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                  <span className="text-xs font-heading tracking-wider text-urban-accent">
                    SHOP NOW
                  </span>
                  <ArrowUpRight size={14} className="text-urban-accent" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
