import { ArrowRight, Play } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden noise-overlay">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/3337211/pexels-photo-3337211.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=1920"
          alt="Urban cityscape"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-urban-black/70 via-urban-black/50 to-urban-black" />
        <div className="absolute inset-0 bg-gradient-to-r from-urban-black/80 via-transparent to-urban-black/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pt-20 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left side */}
          <div className="space-y-8 animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 border border-urban-accent/30 rounded-full bg-urban-accent/5">
              <span className="w-2 h-2 bg-urban-accent rounded-full animate-pulse" />
              <span className="text-xs font-heading tracking-widest text-urban-accent uppercase">
                New Season 2026
              </span>
            </div>

            <h1 className="font-display text-7xl sm:text-8xl lg:text-9xl leading-[0.85] tracking-tight">
              <span className="text-urban-white">REDEFINE</span>
              <br />
              <span className="text-urban-white">YOUR</span>
              <br />
              <span className="gradient-text">STYLE</span>
            </h1>

            <p className="text-lg text-urban-light/80 max-w-md font-light leading-relaxed">
              Where street culture meets high fashion. Bold designs for those who
              own the city and set the trends.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#collections"
                className="group inline-flex items-center gap-3 px-8 py-4 bg-urban-accent text-urban-black font-heading font-bold tracking-wider text-sm hover:bg-urban-accent-dark transition-all duration-300 animate-pulse-glow"
              >
                EXPLORE COLLECTION
                <ArrowRight
                  size={18}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </a>
              <button className="inline-flex items-center gap-3 px-6 py-4 border border-white/20 text-urban-white font-heading tracking-wider text-sm hover:border-urban-accent/50 hover:text-urban-accent transition-all duration-300">
                <Play size={16} fill="currentColor" />
                WATCH FILM
              </button>
            </div>

            {/* Stats */}
            <div className="flex items-center gap-8 pt-4">
              {[
                { value: "250+", label: "Stores" },
                { value: "50K+", label: "Members" },
                { value: "12", label: "Countries" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="font-display text-3xl text-urban-accent">
                    {stat.value}
                  </div>
                  <div className="text-xs text-urban-light/60 font-heading tracking-wider mt-1">
                    {stat.label.toUpperCase()}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right side - Feature image */}
          <div className="hidden lg:block relative animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
            <div className="relative">
              <div className="absolute -top-6 -left-6 w-full h-full border-2 border-urban-accent/20" />
              <img
                src="https://images.pexels.com/photos/7880141/pexels-photo-7880141.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=600"
                alt="Urban fashion model"
                className="w-full h-[600px] object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-urban-black/90 via-urban-black/40 to-transparent p-8">
                <p className="font-display text-xl text-urban-accent tracking-wider">
                  SS26 COLLECTION
                </p>
                <p className="text-sm text-urban-light/70 mt-1">
                  Now available worldwide
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2">
        <span className="text-[10px] font-heading tracking-[0.3em] text-urban-light/40 uppercase">
          Scroll
        </span>
        <div className="w-px h-12 bg-gradient-to-b from-urban-accent to-transparent" />
      </div>
    </section>
  );
}
