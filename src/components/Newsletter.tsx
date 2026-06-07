import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail("");
    }
  };

  return (
    <section className="py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/37463008/pexels-photo-37463008.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=800&w=1920"
          alt="City background"
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-urban-black via-urban-black/90 to-urban-black" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 border border-urban-accent/20 mb-8">
          <span className="text-[10px] font-heading tracking-[0.3em] text-urban-accent uppercase">
            Join The Empire
          </span>
        </div>

        <h2 className="font-display text-5xl sm:text-7xl text-urban-white leading-[0.9]">
          NEVER MISS
          <br />
          <span className="gradient-text">A DROP</span>
        </h2>

        <p className="text-urban-light/60 mt-6 max-w-md mx-auto text-sm leading-relaxed">
          Get exclusive early access to new collections, limited drops, and
          behind-the-scenes content. Join 50,000+ members.
        </p>

        {/* Form */}
        {!submitted ? (
          <form
            onSubmit={handleSubmit}
            className="mt-10 flex flex-col sm:flex-row items-center gap-3 max-w-lg mx-auto"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              className="w-full px-6 py-4 bg-urban-dark border border-white/10 text-urban-white placeholder-urban-light/30 font-heading text-sm tracking-wider focus:outline-none focus:border-urban-accent/50 transition-colors"
            />
            <button
              type="submit"
              className="w-full sm:w-auto whitespace-nowrap inline-flex items-center justify-center gap-2 px-8 py-4 bg-urban-accent text-urban-black font-heading font-bold tracking-wider text-sm hover:bg-urban-accent-dark transition-colors"
            >
              SUBSCRIBE
              <ArrowRight size={16} />
            </button>
          </form>
        ) : (
          <div className="mt-10 inline-flex items-center gap-3 px-6 py-4 border border-urban-accent/30 bg-urban-accent/5">
            <Check size={20} className="text-urban-accent" />
            <span className="font-heading text-sm tracking-wider text-urban-accent">
              WELCOME TO THE EMPIRE
            </span>
          </div>
        )}

        <p className="text-[10px] text-urban-light/30 mt-4 font-heading tracking-wider">
          NO SPAM. UNSUBSCRIBE ANYTIME.
        </p>
      </div>
    </section>
  );
}
