export default function Marquee() {
  const items = [
    "STREETWEAR",
    "◆",
    "URBAN CULTURE",
    "◆",
    "HIGH FASHION",
    "◆",
    "SNEAKERS",
    "◆",
    "ACCESSORIES",
    "◆",
    "LIMITED DROPS",
    "◆",
    "EXCLUSIVES",
    "◆",
  ];

  return (
    <div className="relative bg-urban-accent text-urban-black py-4 overflow-hidden">
      <div className="animate-marquee flex whitespace-nowrap">
        {[...items, ...items, ...items, ...items].map((item, i) => (
          <span
            key={i}
            className="font-display text-xl tracking-wider mx-6 inline-block"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
