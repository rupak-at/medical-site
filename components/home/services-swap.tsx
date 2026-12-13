"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useState } from "react";
import type { Service } from "@/lib/data/services";
import { paths } from "@/lib/navigation";

/**
 * Services list: hovering or focusing a service swaps the large photo beside it
 * (crossfade with a slight settle). Below 960px each service shows its own photo instead.
 */
export function ServicesSwap({ services }: { services: readonly Service[] }) {
  const [active, setActive] = useState(0);

  return (
    <div className="mt-14 grid gap-12 lg:grid-cols-[6fr_5fr] lg:items-start">
      <ul className="border-t border-line-strong">
        {services.map((service, i) => (
          <li
            key={service.slug}
            className="group border-b border-line-strong"
            data-active={i === active || undefined}
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
          >
            <Link
              href={`${paths.services}#${service.slug}`}
              className="grid grid-cols-[1fr_auto] gap-x-6 gap-y-1.5 py-6.5 focus-visible:outline-offset-[-3px]"
            >
              <h3 className="text-title transition-[color,translate] duration-500 ease-enter group-data-active:translate-x-1.5 group-data-active:text-accent">
                {service.title}
              </h3>
              <p className="col-start-1 max-w-[46ch] text-sm text-muted">{service.summary}</p>
              <ArrowRight
                aria-hidden="true"
                strokeWidth={1.8}
                className="col-start-2 row-span-2 row-start-1 size-7 self-center text-accent opacity-0 -translate-x-2 transition-[opacity,translate] duration-400 ease-enter group-data-active:translate-x-0 group-data-active:opacity-100"
              />
              <span className="relative col-span-full mt-3.5 block aspect-[16/10] overflow-hidden rounded-thumb lg:hidden">
                <Image
                  src={service.photo.src}
                  alt={service.photo.alt}
                  fill
                  sizes="(min-width: 960px) 1px, 92vw"
                  className="object-cover"
                />
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <div
        aria-hidden="true"
        className="sticky top-[7rem] hidden h-[min(70vh,38.75rem)] overflow-hidden rounded-photo lg:block"
      >
        {services.map((service, i) => (
          <Image
            key={service.slug}
            src={service.photo.src}
            alt=""
            fill
            sizes="40vw"
            data-active={i === active || undefined}
            className="scale-106 object-cover opacity-0 transition-[opacity,scale] duration-[700ms,1200ms] ease-enter data-active:scale-100 data-active:opacity-100"
          />
        ))}
      </div>
    </div>
  );
}
