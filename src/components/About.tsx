export default function About() {
  return (
    <section id="about" className="py-24 bg-urban-dark relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image side */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-3">
                <img
                  src="https://images.pexels.com/photos/37435121/pexels-photo-37435121.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=350&w=400"
                  alt="Street art"
                  className="w-full h-48 object-cover"
                />
                <div className="bg-urban-accent p-6 flex flex-col justify-center">
                  <span className="font-display text-4xl text-urban-black leading-none">
                    2019
                  </span>
                  <span className="font-heading text-xs tracking-wider text-urban-black/70 mt-1">
                    YEAR FOUNDED
                  </span>
                </div>
              </div>
              <div className="space-y-3 pt-8">
                <div className="bg-urban-gray p-6 border border-white/5 flex flex-col justify-center">
                  <span className="font-display text-4xl text-urban-accent leading-none">
                    50K+
                  </span>
                  <span className="font-heading text-xs tracking-wider text-urban-light/50 mt-1">
                    COMMUNITY
                  </span>
                </div>
                <img
                  src="https://images.pexels.com/photos/20248584/pexels-photo-20248584.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=500&w=400"
                  alt="Fashion"
                  className="w-full h-48 object-cover"
                />
              </div>
            </div>
          </div>

          {/* Text side */}
          <div className="space-y-8">
            <div>
              <span className="text-xs font-heading tracking-[0.3em] text-urban-accent uppercase">
                Our Story
              </span>
              <h2 className="font-display text-5xl sm:text-6xl mt-3 text-urban-white leading-[0.9]">
                BORN FROM
                <br />
                THE STREETS
              </h2>
            </div>

            <div className="space-y-4 text-urban-light/60 text-sm leading-relaxed">
              <p>
                Urban Empire started as a vision in a Brooklyn basement — a brand
                that would bridge the gap between underground street culture and
                luxury fashion. No compromises.
              </p>
              <p>
                Today, we're a global movement. From Tokyo to London, São Paulo
                to Lagos, our community spans continents and cultures, united by
                one belief: style is a language, and the streets speak loudest.
              </p>
              <p>
                Every piece we create tells a story. Every collection pushes
                boundaries. We don't follow trends — we ignite them.
              </p>
            </div>

            {/* Values */}
            <div className="grid grid-cols-3 gap-4 pt-4">
              {[
                { value: "100%", label: "Authentic" },
                { value: "Zero", label: "Compromise" },
                { value: "∞", label: "Ambition" },
              ].map((v) => (
                <div key={v.label} className="border-l-2 border-urban-accent/30 pl-4">
                  <span className="font-display text-2xl text-urban-white">
                    {v.value}
                  </span>
                  <span className="block text-[10px] font-heading tracking-wider text-urban-light/40 mt-1 uppercase">
                    {v.label}
                  </span>
                </div>
              ))}
            </div>

            <a
              href="#"
              className="inline-flex items-center gap-3 px-8 py-4 border border-urban-accent text-urban-accent font-heading font-bold tracking-wider text-sm hover:bg-urban-accent hover:text-urban-black transition-all duration-300"
            >
              OUR FULL STORY
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
