import { Fragment } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ExternalLink } from 'lucide-react';

export interface ChatNavLink {
  label: string;
  href: string;
  external?: boolean;
}

function renderInlineFormatting(text: string, onNavigate?: () => void) {
  // Parse **bold**, `code`, and [label](href)
  const tokenRegex = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g;
  const parts = text.split(tokenRegex);

  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={idx} className="font-semibold text-[#153b2a]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code key={idx} className="rounded bg-[#edf5ef] px-1.5 py-0.5 text-[0.85em] font-semibold text-[#177249]">
          {part.slice(1, -1)}
        </code>
      );
    }
    const linkMatch = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
    if (linkMatch) {
      const [, label, href] = linkMatch;
      const isExternal = href.startsWith('http') || href.endsWith('.pdf');
      if (isExternal) {
        return (
          <a
            key={idx}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-0.5 font-semibold text-[#177249] underline decoration-[#ff8c00] underline-offset-2 hover:text-[#0f4d31]"
          >
            {label}
            <ExternalLink className="size-3" aria-hidden="true" />
          </a>
        );
      }
      return (
        <Link
          key={idx}
          to={href}
          onClick={onNavigate}
          className="font-semibold text-[#177249] underline decoration-[#ff8c00] underline-offset-2 hover:text-[#0f4d31]"
        >
          {label}
        </Link>
      );
    }
    return <Fragment key={idx}>{part}</Fragment>;
  });
}

interface ChatMessageContentProps {
  content: string;
  links?: ChatNavLink[];
  onNavigate?: () => void;
}

export const ChatMessageContent = ({ content, links = [], onNavigate }: ChatMessageContentProps) => {
  const blocks = content.split(/\n\n+/);

  return (
    <div className="space-y-2.5 text-[13.5px] leading-relaxed text-[#2c3e35]">
      {blocks.map((block, bIdx) => {
        const trimmed = block.trim();
        if (!trimmed) return null;

        if (trimmed.startsWith('### ') || trimmed.startsWith('## ')) {
          const headingText = trimmed.replace(/^#{2,3}\s+/, '');
          return (
            <h4 key={bIdx} className="text-sm font-bold text-[#153b2a]">
              {headingText}
            </h4>
          );
        }

        const lines = trimmed.split('\n');
        const isBulletList = lines.every(l => /^\s*[-*]\s+/.test(l));
        if (isBulletList) {
          return (
            <ul key={bIdx} className="space-y-1.5 pl-1">
              {lines.map((line, lIdx) => (
                <li key={lIdx} className="flex items-start gap-2">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[#ff8c00]" aria-hidden="true" />
                  <span>{renderInlineFormatting(line.replace(/^\s*[-*]\s+/, ''), onNavigate)}</span>
                </li>
              ))}
            </ul>
          );
        }

        const isOrderedList = lines.every(l => /^\s*\d+\.\s+/.test(l));
        if (isOrderedList) {
          return (
            <ol key={bIdx} className="space-y-1.5 pl-1">
              {lines.map((line, lIdx) => {
                const numMatch = /^\s*(\d+)\.\s+(.*)$/.exec(line);
                const num = numMatch ? numMatch[1] : String(lIdx + 1);
                const body = numMatch ? numMatch[2] : line;
                return (
                  <li key={lIdx} className="flex items-start gap-2">
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-[#177249]/12 text-[11px] font-bold text-[#177249]">
                      {num}
                    </span>
                    <span>{renderInlineFormatting(body, onNavigate)}</span>
                  </li>
                );
              })}
            </ol>
          );
        }

        return (
          <p key={bIdx} className="whitespace-pre-line">
            {renderInlineFormatting(trimmed, onNavigate)}
          </p>
        );
      })}

      {links.length > 0 && (
        <div className="flex flex-wrap gap-1.5 pt-1.5">
          {links.map(link => {
            const isExternal = link.external || link.href.startsWith('http') || link.href.endsWith('.pdf');
            if (isExternal) {
              return (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-[#d6e6dc] bg-[#f4faf6] px-2.5 py-1 text-xs font-semibold text-[#177249] transition-colors hover:border-[#177249] hover:bg-[#177249] hover:text-white"
                >
                  {link.label}
                  <ExternalLink className="size-3" aria-hidden="true" />
                </a>
              );
            }
            return (
              <Link
                key={link.href}
                to={link.href}
                onClick={onNavigate}
                className="inline-flex items-center gap-1 rounded-full border border-[#d6e6dc] bg-[#f4faf6] px-2.5 py-1 text-xs font-semibold text-[#177249] transition-colors hover:border-[#177249] hover:bg-[#177249] hover:text-white"
              >
                {link.label}
                <ArrowUpRight className="size-3" aria-hidden="true" />
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
};
