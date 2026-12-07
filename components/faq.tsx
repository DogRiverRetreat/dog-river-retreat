import { Icon } from "@/components/ui";
import type { Faq } from "@/lib/site";

/** Accordion built on native <details>, so it works without JavaScript. */
export function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <div className="border-b-2 border-ink">
      {faqs.map((faq) => (
        <details key={faq.q} className="faq group border-t-2 border-ink">
          <summary className="flex items-center justify-between gap-6 py-6">
            <h3 className="display text-[1.45rem] leading-[1.05] lg:text-[1.7rem]">{faq.q}</h3>
            <span className="faq-plus grid size-11 shrink-0 place-items-center rounded-full bg-aqua">
              <Icon name="plus" />
            </span>
          </summary>
          <p className="max-w-2xl pb-7 pr-12 text-[1.05rem] text-ink/85">{faq.a}</p>
        </details>
      ))}
    </div>
  );
}
