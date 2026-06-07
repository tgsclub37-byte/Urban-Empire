import { ArrowRight } from "lucide-react";

export default function Lookbook() {
  return (
    <section id="lookbook" className="py-24 bg-urban-dark relative noise-overlay">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-heading tracking-[0.3em] text-urban-accent uppercase">
            Spring / Summer 2026
          </span>
          <h2 className="font-display text-6xl sm:text-7xl mt-3 text-urban-white">
            THE LOOKBOOK
          </h2>
          <p className="text-urban-light/60 mt-4 max-w-lg mx-auto text-sm leading-relaxed">
            Captured in the raw energy of the urban landscape. Every shot tells a
            story of rebellion, creativity, and self-expression.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 auto-rows-[200px] md:auto-rows-[250px]">
          {/* Large featured */}
          <div className="col-span-2 row-span-2 relative overflow-hidden group cursor-pointer">
            <img
              src="https://images.pexels.com/photos/27524386/pexels-photo-27524386.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800"
              alt="Lookbook 1"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-urban-black/80 to-transparent" />
            <div className="absolute bottom-6 left-6">
              <span className="font-display text-2xl text-urban-white">LOOK 01</span>
              <p className="text-xs text-urban-light/60 mt-1">Crimson Statement</p>
            </div>
          </div>

          {/* Top right */}
          <div className="relative overflow-hidden group cursor-pointer">
            <img
              src="https://images.pexels.com/photos/14084362/pexels-photo-14084362.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=600"
              alt="Lookbook 2"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-urban-black/30 group-hover:bg-urban-black/10 transition-colors" />
            <span className="absolute bottom-3 left-3 font-display text-sm text-urban-white">
              LOOK 02
            </span>
          </div>

          {/* Top far right */}
          <div className="relative overflow-hidden group cursor-pointer">
            <img
              src="https://images.pexels.com/photos/37435121/pexels-photo-37435121.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=600"
              alt="Lookbook 3"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-urban-black/30 group-hover:bg-urban-black/10 transition-colors" />
            <span className="absolute bottom-3 left-3 font-display text-sm text-urban-white">
              LOOK 03
            </span>
          </div>

          {/* Bottom middle */}
          <div className="relative overflow-hidden group cursor-pointer">
            <img
              src="https://images.pexels.com/photos/10530102/pexels-photo-10530102.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=500&w=600"
              alt="Lookbook 4"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-urban-black/30 group-hover:bg-urban-black/10 transition-colors" />
            <span className="absolute bottom-3 left-3 font-display text-sm text-urban-white">
              LOOK 04
            </span>
          </div>

          {/* Bottom right */}
          <div className="relative overflow-hidden group cursor-pointer bg-urban-accent flex items-center justify-center">
            <div className="text-center p-6">
              <span className="font-display text-3xl text-urban-black">
                SEE ALL
              </span>
              <div className="flex justify-center mt-3">
                <ArrowRight size={24} className="text-urban-black" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
