import { ArrowUpRight, Music, Palette, Camera } from "lucide-react";

const stories = [
  {
    icon: <Palette size={20} />,
    category: "ART",
    title: "The Walls Speak: Urban Art Meets Fashion",
    excerpt:
      "How graffiti artists are reshaping the way we think about wearable art and self-expression.",
    image:
      "https://images.pexels.com/photos/7951966/pexels-photo-7951966.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600",
    date: "Mar 15, 2026",
  },
  {
    icon: <Music size={20} />,
    category: "MUSIC",
    title: "Beats & Threads: The Sound of the Streets",
    excerpt:
      "From underground hip-hop to mainstream pop, how music shapes urban fashion trends.",
    image:
      "https://images.pexels.com/photos/14677080/pexels-photo-14677080.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600",
    date: "Mar 10, 2026",
  },
  {
    icon: <Camera size={20} />,
    category: "PHOTOGRAPHY",
    title: "Concrete Dreams: A Visual Journey",
    excerpt:
      "Behind the lens with the photographers documenting street culture around the world.",
    image:
      "https://images.pexels.com/photos/37463008/pexels-photo-37463008.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=600",
    date: "Mar 05, 2026",
  },
];

export default function Culture() {
  return (
    <section id="culture" className="py-24 bg-urban-black relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <div>
            <span className="text-xs font-heading tracking-[0.3em] text-urban-accent uppercase">
              Stories & Inspiration
            </span>
            <h2 className="font-display text-6xl sm:text-7xl mt-3 text-urban-white">
              THE CULTURE
            </h2>
          </div>
          <a
            href="#"
            className="group inline-flex items-center gap-2 text-sm font-heading tracking-wider text-urban-light hover:text-urban-accent transition-colors"
          >
            ALL STORIES
            <ArrowUpRight
              size={16}
              className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
            />
          </a>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {stories.map((story) => (
            <article
              key={story.title}
              className="group cursor-pointer bg-urban-dark border border-white/5 hover:border-urban-accent/20 transition-all duration-500"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={story.image}
                  alt={story.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-urban-black/30" />
                <div className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1.5 bg-urban-black/60 backdrop-blur-sm border border-white/10">
                  {story.icon}
                  <span className="text-[10px] font-heading tracking-[0.2em] text-urban-accent">
                    {story.category}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <time className="text-[11px] text-urban-light/40 font-heading tracking-wider">
                  {story.date}
                </time>
                <h3 className="font-heading text-lg font-semibold text-urban-white mt-2 group-hover:text-urban-accent transition-colors duration-300 leading-tight">
                  {story.title}
                </h3>
                <p className="text-sm text-urban-light/50 mt-3 leading-relaxed">
                  {story.excerpt}
                </p>
                <div className="flex items-center gap-2 mt-5 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                  <span className="text-xs font-heading tracking-wider text-urban-accent">
                    READ MORE
                  </span>
                  <ArrowUpRight size={12} className="text-urban-accent" />
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Tags */}
        <div className="flex flex-wrap items-center gap-3 mt-12 justify-center">
          {["Streetwear", "Sneakers", "Music", "Art", "Photography", "Skate", "Community"].map(
            (tag) => (
              <span
                key={tag}
                className="px-5 py-2 border border-white/10 text-xs font-heading tracking-wider text-urban-light/60 hover:border-urban-accent/40 hover:text-urban-accent cursor-pointer transition-all duration-300"
              >
                #{tag.toUpperCase()}
              </span>
            )
          )}
        </div>
      </div>
    </section>
  );
}
