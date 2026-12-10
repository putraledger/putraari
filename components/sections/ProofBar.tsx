import { CountUp } from "@/components/CountUp";
import { Reveal } from "@/components/Reveal";
import { site } from "@/content/site";

export function ProofBar() {
  return (
    <section className="border-y border-line bg-bg-soft/40">
      <div className="wrap">
        <div className="grid grid-cols-2 gap-px sm:grid-cols-4">
          {site.stats.map((stat, index) => (
            <Reveal key={stat.label} delay={index * 80}>
              <div className="relative py-7 pr-4 sm:py-8">
                {index > 0 ? (
                  <span
                    className="absolute inset-y-6 left-0 hidden w-px bg-line sm:block"
                    aria-hidden
                  />
                ) : null}
                <div className="pl-0 sm:pl-6">
                  <span className="display text-[clamp(2rem,4vw,2.9rem)] text-gold">
                    {Number.isInteger(stat.value) ? (
                      <CountUp value={stat.value} suffix={stat.suffix} />
                    ) : (
                      <span className="tabular-nums">
                        {stat.value.toFixed(2)}
                        {stat.suffix}
                      </span>
                    )}
                  </span>
                  <p className="mono mt-2 text-[8.5px] leading-relaxed">
                    {stat.label}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
