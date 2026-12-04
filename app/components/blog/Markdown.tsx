import { Fragment, type ReactNode } from "react";
import { parseInline, type Block, type Inline } from "@/lib/blog/sections";

/**
 * Renders the parsed article Markdown as React elements. Nothing is injected
 * as HTML: the parser returns data and every node becomes a React element.
 */

const SITE_HOST = (process.env.SITE_URL || "https://eatitude.com").replace(/^https?:\/\//, "").replace(/\/.*$/, "");

export function InlineNodes({ nodes }: { nodes: Inline[] }) {
  return (
    <>
      {nodes.map((n, i) => {
        switch (n.t) {
          case "text":
            return <Fragment key={i}>{n.v}</Fragment>;
          case "strong":
            return <strong key={i}><InlineNodes nodes={n.c} /></strong>;
          case "em":
            return <em key={i}><InlineNodes nodes={n.c} /></em>;
          case "code":
            return <code key={i}>{n.v}</code>;
          case "link":
            return n.external ? (
              <a key={i} href={n.href} target="_blank" rel="noopener noreferrer">
                <InlineNodes nodes={n.c} />
              </a>
            ) : (
              <a key={i} href={n.href}>
                <InlineNodes nodes={n.c} />
              </a>
            );
        }
      })}
    </>
  );
}

export const Md = ({ text }: { text: string }) => <InlineNodes nodes={parseInline(text, SITE_HOST)} />;

export function Table({ headers, rows, highlightFirst = false }: { headers: string[]; rows: string[][]; highlightFirst?: boolean }) {
  return (
    <div className="bl-table" role="region" aria-label="Table" tabIndex={0}>
      <table>
        <thead>
          <tr>
            {headers.map((h, i) => (
              <th key={i} scope="col"><Md text={h} /></th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              {r.map((c, j) =>
                j === 0 && highlightFirst ? (
                  <th key={j} scope="row"><Md text={c} /></th>
                ) : (
                  <td key={j}><Md text={c} /></td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Blocks({ blocks }: { blocks: Block[] }): ReactNode {
  return blocks.map((b, i) => {
    switch (b.t) {
      case "p":
        return <p key={i}><Md text={b.text} /></p>;
      case "h3":
        return <h3 key={i} id={b.id}><Md text={b.text} /></h3>;
      case "h4":
        return <h4 key={i} id={b.id}><Md text={b.text} /></h4>;
      case "ul":
        return (
          <ul key={i} className="bl-ul">
            {b.items.map((it, j) => <li key={j}><Md text={it} /></li>)}
          </ul>
        );
      case "ol":
        return (
          <ol key={i} className="bl-ol">
            {b.items.map((it, j) => (
              <li key={j}>
                <span className="bl-num" aria-hidden>{j + 1}</span>
                <span><Md text={it} /></span>
              </li>
            ))}
          </ol>
        );
      case "quote":
        return <blockquote key={i} className="bl-quote"><p><Md text={b.text} /></p></blockquote>;
      case "hr":
        return <hr key={i} className="bl-hr" />;
      case "img":
        return (
          <figure key={i} className="bl-figure">
            {/* eslint-disable-next-line @next/next/no-img-element -- author images can be any size/host */}
            <img src={b.src} alt={b.alt} loading="lazy" decoding="async" />
            {b.alt && <figcaption>{b.alt}</figcaption>}
          </figure>
        );
      case "table":
        return <Table key={i} headers={b.headers} rows={b.rows} />;
      case "code":
        return (
          <pre key={i} className="bl-pre">
            <code>{b.text}</code>
          </pre>
        );
    }
  });
}
