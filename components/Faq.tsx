import { HOME_FAQ } from "@/lib/faq";

export default function Faq() {
  return (
    <section id="perguntas" className="py-16 lg:py-24">
      <div className="wrap grid gap-10 lg:grid-cols-[1fr_2fr]">
        <h2 className="h2">Perguntas frequentes</h2>
        <div className="divide-y divide-line border-y border-line">
          {HOME_FAQ.map((f) => (
            <details key={f.q} className="py-5">
              <summary className="cursor-pointer text-lg font-bold">{f.q}</summary>
              <p className="mt-3 max-w-2xl leading-relaxed text-ink-soft">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
