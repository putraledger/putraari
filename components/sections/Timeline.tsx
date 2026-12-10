import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { SectionHead } from "@/components/SectionHead";
import { milestones } from "@/content/timeline";

export function Timeline() {
  return (
    <section id="jejak" className="section">
      <div className="wrap">
        <SectionHead
          index="04"
          eyebrow="Jejak"
          title="Yang sudah dikerjakan, berurutan."
          description="Rekam jejak project. Pengalaman kerja dan pendidikan menyusul setelah CV final."
        />

        <ol className="border-t border-line">
          {milestones.map((item, index) => (
            <Reveal key={`${item.period}-${item.title}`} delay={index * 60}>
              <li>
                <Link prefetch={false}
                  href={item.href ?? "#"}
                  className="group grid grid-cols-[auto_1fr] items-start gap-x-6 gap-y-3 border-b border-line py-6 transition-colors hover:bg-ink/[0.02] sm:grid-cols-[92px_1fr_auto] sm:items-center sm:gap-x-10 sm:px-2"
                >
                  <span className="mono text-[9px] pt-1 sm:pt-0">
                    {item.period}
                  </span>
                  <div>
                    <h3 className="text-[16px] font-medium tracking-tight sm:text-[18px]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 max-w-xl text-[13px] leading-relaxed text-muted">
                      {item.body}
                    </p>
                  </div>
                  <span className="hidden text-muted transition-all duration-300 group-hover:translate-x-1 group-hover:text-accent sm:block">
                    →
                  </span>
                </Link>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
