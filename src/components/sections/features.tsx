import type { CSSProperties } from "react";
import { features } from "@/lib/features";

export function Features() {
  return (
    <section
      data-nav="#archesis"
      aria-labelledby="features-heading"
      className="bg-mist/60 px-gutter py-section"
    >
      <h2
        id="features-heading"
        data-reveal
        className="text-display-md text-coral lg:text-center"
      >
        Game features
      </h2>
      <ul className="mt-10 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-y-14">
        {features.map((feature, index) => (
          <li
            key={feature.title}
            data-reveal
            style={{ "--reveal-delay": `${(index % 4) * 90}ms` } as CSSProperties}
            className="border-t border-plum/20 pt-6"
          >
            <p className="text-sm font-semibold tracking-[0.12em] text-coral tabular-nums">
              {String(index + 1).padStart(2, "0")}
            </p>
            <h3 className="mt-3 font-display text-xl leading-[1.25] text-ink uppercase">
              {feature.title}
            </h3>
            <p className="mt-3 leading-[1.7]">{feature.description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
