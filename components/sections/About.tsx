import { Reveal } from "@/components/Reveal";
import { SectionHead } from "@/components/SectionHead";
import { principles } from "@/content/principles";

export function About() {
  return (
    <section id="tentang" className="section">
      <div className="wrap">
        <SectionHead
          index="01"
          eyebrow="Tentang"
          title="Developer yang juga mengurus produknya sendiri."
          description="Bukan hanya menulis kode, tapi memastikan sistemnya dipakai, dipahami, dan bisa dirawat."
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-6">
            <div className="max-w-[54ch] space-y-5 text-[14.5px] leading-[1.85] text-muted">
              <p>
                Mahasiswa Informatika semester 5 di Universitas Perwira
                Purbalingga dengan IPK 3.79. Saya belajar dengan membangun hal
                yang benar-benar dipakai: sistem akademik yang kini berjalan di
                produksi, portal event kampus berbasis basis data ternormalisasi,
                mesin antrian untuk streamer, dan penjadwal shift dengan
                algoritma optimasi.
              </p>
              <p>
                Di luar kode, saya mengelola <em>Kazaelverse</em>: channel
                edukasi sains dan sejarah yang saya riset, tulis, narasikan, dan
                sunting sendiri. Kebiasaan itu melatih satu hal yang jarang
                dilatih di bangku kuliah — menjelaskan hal rumit dengan
                sederhana. Keterampilan yang sama berguna saat menulis
                dokumentasi dan berbicara dengan pengguna.
              </p>
              <p className="text-ink">
                Yang saya kejar bukan daftar teknologi, tapi sistem yang selesai
                dan bisa dipertanggungjawabkan.
              </p>
            </div>
          </Reveal>

          <div className="lg:col-span-6">
            <ol className="border-t border-line">
              {principles.map((item, index) => (
                <Reveal key={item.title} delay={index * 70}>
                  <li className="grid grid-cols-[auto_1fr] gap-5 border-b border-line py-5">
                    <span className="mono pt-0.5 text-[9px] text-accent">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="text-[14px] font-medium tracking-tight">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-[13px] leading-relaxed text-muted">
                        {item.body}
                      </p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
