import Counter from "@/components/ui/Counter";
import Reveal from "@/components/ui/Reveal";
import { stats } from "@/data/site";

/** Credibility strip directly under the hero. */
export default function TrustStrip() {
  return (
    <section
      aria-label="Why clients trust us"
      className="relative border-y border-charcoal/10 bg-ivory"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <Reveal
            key={stat.label}
            delay={i * 0.1}
            className={
              "px-4 py-8 text-center sm:px-6 sm:py-10 lg:px-8 lg:py-12 " +
              (i % 2 === 0 ? "border-r border-charcoal/10 " : "") +
              (i >= 2 ? "border-t border-charcoal/10 " : "") +
              (i === stats.length - 1 ? "lg:border-r-0" : "")
            }
          >
            <p className="font-serif text-4xl text-charcoal md:text-5xl">
              {"value" in stat ? (
                <Counter to={stat.value} suffix={stat.suffix} />
              ) : (
                <span className="text-gold-deep italic">{stat.text}</span>
              )}
            </p>
            <p className="mt-2.5 text-[11px] font-medium tracking-[0.28em] text-taupe uppercase">
              {stat.label}
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
