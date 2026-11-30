import Image from "next/image";
import { FEATURE_SHOWCASE } from "@/lib/release";
import { Reveal } from "@/components/Reveal";

export function FeatureShowcaseSection() {
  return (
    <section
      id="features"
      aria-label="Tsukuyomi OS desktop showcase"
      className="bg-white"
    >
      <div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="space-y-24 lg:space-y-32">
          {FEATURE_SHOWCASE.map((item, idx) => {
            const imageFirst = idx % 2 === 1;
            const stageBg =
              item.stageTint === "sky"
                ? "linear-gradient(145deg, #2790F8 0%, #64BCFF 55%, #B7E2FF 100%)"
                : "linear-gradient(145deg, #EFF3F9 0%, #E3EAF4 100%)";

            return (
              <Reveal key={item.id}>
                <div
                  id={item.id}
                  className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14"
                >
                  {/* Editorial Copy Column */}
                  <div
                    className={`lg:col-span-5 ${
                      imageFirst ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <h2 className="font-display text-balance text-3xl font-semibold tracking-[-0.025em] text-[#111318] sm:text-4xl">
                      {item.title}
                    </h2>

                    <p className="mt-4 max-w-[46ch] text-pretty text-base leading-relaxed text-[#4B5260]">
                      {item.description}
                    </p>

                    <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 border-t border-[#E5E8EF] pt-4 font-mono text-xs text-[#505662]">
                      {item.facts.map((fact) => (
                        <li
                          key={fact}
                          translate="no"
                          className="flex items-center gap-2"
                        >
                          <span
                            className="h-1 w-1 rounded-full bg-[#111318]/45"
                            aria-hidden="true"
                          />
                          <span>{fact}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Crisp 2K Upscaled Visual Showcase Frame (MiniMax reference proportions) */}
                  <div
                    className={`lg:col-span-7 ${
                      imageFirst ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <div
                      className="overflow-hidden rounded-[24px] p-3 shadow-[0_24px_60px_-24px_rgba(15,34,66,0.18)] sm:p-4"
                      style={{ background: stageBg }}
                    >
                      <div className="overflow-hidden rounded-[16px] border border-black/10 bg-[#0E1014] shadow-[0_14px_34px_-12px_rgba(0,0,0,0.45)]">
                        <Image
                          src={item.src}
                          alt={item.alt}
                          width={2048}
                          height={1152}
                          unoptimized
                          loading="lazy"
                          className="block h-auto w-full object-cover"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
