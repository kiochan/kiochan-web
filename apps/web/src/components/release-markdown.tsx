import Image from "next/image";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { type PublishedRelease, screenshotUrl } from "@/lib/releases/server";

export function ReleaseMarkdown({ release }: { release: PublishedRelease }) {
  return (
    <div className="space-y-5 text-sm leading-7 text-ink-muted [&_h4]:mt-9 [&_h4]:text-xl [&_h4]:font-semibold [&_h4]:text-ink [&_h5]:mt-7 [&_h5]:font-semibold [&_h5]:text-ink [&_h6]:font-medium [&_h6]:text-ink [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:pl-6 [&_a]:text-brand [&_a]:underline [&_pre]:overflow-x-auto [&_pre]:rounded-xl [&_pre]:bg-surface-muted [&_pre]:p-5 [&_code]:font-mono [&_blockquote]:border-l-2 [&_blockquote]:border-brand [&_blockquote]:pl-5 [&_table]:block [&_table]:overflow-x-auto [&_th]:border [&_th]:border-edge [&_th]:p-3 [&_td]:border [&_td]:border-edge [&_td]:p-3">
      <Markdown
        skipHtml
        remarkPlugins={[remarkGfm]}
        components={{
          // The project, releases section, and channel already occupy h1 through h3.
          h1: ({ children }) => <h4>{children}</h4>,
          h2: ({ children }) => <h5>{children}</h5>,
          h3: ({ children }) => <h6>{children}</h6>,
          h4: ({ children }) => <h6>{children}</h6>,
          h5: ({ children }) => <h6>{children}</h6>,
          img({ src, alt }) {
            const image =
              typeof src === "string" ? screenshotUrl(release, src) : null;
            return image ? (
              <Image
                src={image}
                alt={alt || "Release screenshot"}
                width={1280}
                height={800}
                unoptimized
                className="my-7 h-auto w-full rounded-xl border border-edge"
              />
            ) : (
              <span>{alt || "Screenshot unavailable"}</span>
            );
          },
          a({ href, children }) {
            return (
              <a
                href={href}
                rel={
                  href?.startsWith("https://")
                    ? "noreferrer noopener"
                    : undefined
                }
              >
                {children}
              </a>
            );
          },
        }}
      >
        {release.markdown}
      </Markdown>
    </div>
  );
}
