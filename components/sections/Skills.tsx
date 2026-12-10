import { Reveal } from "@/components/Reveal";
import { SectionHead } from "@/components/SectionHead";
import { skillGroups } from "@/content/skills";

export function Skills() {
  return (
    <section id="keahlian" className="section">
      <div className="wrap">
        <SectionHead
          index="03"
          eyebrow="Keahlian"
          title="Alat kerja, bukan daftar panjang."
          description="Titik aksen menandai yang paling sering saya pakai dan paling saya percaya."
        />

        <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group, index) => (
            <Reveal key={group.title} delay={index * 60}>
              <div className="border-t border-line pt-5">
                <div className="flex items-baseline justify-between">
                  <h3 className="text-[14px] font-medium tracking-tight">
                    {group.title}
                  </h3>
                  <span className="mono text-[9px]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <p className="mt-2 text-[12px] leading-relaxed text-muted">
                  {group.note}
                </p>
                <ul className="mt-5 space-y-2.5">
                  {group.items.map((item) => (
                    <li
                      key={item.name}
                      className="flex items-center gap-2.5 text-[13px]"
                    >
                      <span
                        className={
                          item.core
                            ? "h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                            : "h-1 w-1 shrink-0 rounded-full bg-line-strong"
                        }
                      />
                      <span className={item.core ? "text-ink" : "text-muted"}>
                        {item.name}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-14 grid gap-6 border-t border-line pt-6 sm:grid-cols-3">
            <div>
              <span className="mono text-[9px]">Cara belajar</span>
              <p className="mt-2 text-[13px] leading-relaxed text-muted">
                Dari dokumentasi resmi, kode sumber, dan membangun ulang hal
                yang sudah ada.
              </p>
            </div>
            <div>
              <span className="mono text-[9px]">Cara kerja</span>
              <p className="mt-2 text-[13px] leading-relaxed text-muted">
                Satu alur selesai lebih dulu, lalu diperluas. Logika rumit
                dipisahkan dan diuji.
              </p>
            </div>
            <div>
              <span className="mono text-[9px]">Sedang dipelajari</span>
              <p className="mt-2 text-[13px] leading-relaxed text-muted">
                Pengujian otomatis, desain API, dan optimasi query.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
