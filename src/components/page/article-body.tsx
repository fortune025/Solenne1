import type { ArticleBlock } from "@/lib/content/types";
import { DataTable } from "./lists";

export function ArticleBody({ blocks }: { blocks: ArticleBlock[] }) {
  return (
    <div className="max-w-2xl space-y-5 text-[1.0625rem] leading-relaxed">
      {blocks.map((block, i) => {
        switch (block.type) {
          case "heading":
            return (
              <h2 key={i} className="pt-7 text-heading">
                {block.text}
              </h2>
            );
          case "list":
            return (
              <ul key={i} className="list-disc space-y-2 pl-5 marker:text-amber">
                {block.items.map((item) => (
                  <li key={item} className="pl-1.5">
                    {item}
                  </li>
                ))}
              </ul>
            );
          case "table":
            return (
              <div key={i} className="py-3 text-base">
                <DataTable {...block} />
              </div>
            );
          case "text":
            return <p key={i}>{block.text}</p>;
        }
      })}
    </div>
  );
}
