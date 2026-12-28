import type { TitledText } from "@/lib/content/types";

/** Heading on the left, ruled entries on the right. */
export function TitledSection({
  title,
  text,
  items,
  tone = "plain",
}: {
  title: string;
  text?: string;
  items: TitledText[];
  tone?: "plain" | "sand";
}) {
  return (
    <section className={tone === "sand" ? "bg-sand" : undefined}>
      <div className="shell section-space grid gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 className="max-w-md text-title">{title}</h2>
          {text && <p className="mt-5 max-w-md text-muted">{text}</p>}
        </div>
        <dl>
          {items.map((item) => (
            <div key={item.title} className="border-t border-text/20 py-7 last:pb-0">
              <dt className="text-heading">{item.title}</dt>
              <dd className="mt-2.5 max-w-lg text-muted">{item.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function RuledList({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <ul className={`border-b border-text/20 ${className}`}>
      {items.map((item) => (
        <li key={item} className="border-t border-text/20 py-3.5">
          {item}
        </li>
      ))}
    </ul>
  );
}

export function DataTable({
  caption,
  head,
  rows,
}: {
  caption: string;
  head: string[];
  rows: string[][];
}) {
  return (
    // Focusable so keyboard users can scroll it on narrow screens.
    <div className="overflow-x-auto" tabIndex={0} role="region" aria-label={caption}>
      <table className="w-full min-w-130 border-b border-text/20 text-left">
        <caption className="pb-4 text-left text-sm text-muted">{caption}</caption>
        <thead>
          <tr>
            {head.map((cell) => (
              <th key={cell} scope="col" className="border-t border-text/20 py-3 pr-6 font-normal text-muted">
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]} className="align-top">
              {row.map((cell, i) =>
                i === 0 ? (
                  <th key={i} scope="row" className="border-t border-text/20 py-4 pr-6 font-normal">
                    {cell}
                  </th>
                ) : (
                  <td key={i} className="border-t border-text/20 py-4 pr-6">
                    {cell}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
