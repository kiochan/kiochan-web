import {
  cosplayArchiveCopy as archive,
  cosplayDashboardCopy as copy,
  wordingCopy as wording,
} from "@/content/site";
import type { AuditLabels } from "@/content/tokyo-cosplay-audit";
import {
  positionCopy,
  positionNames,
  readingFor,
  type Subject,
  subjectNames,
  subjects,
  topicNames,
} from "@/content/tokyo-cosplay-positions";
import type sourceIndex from "@/content/tokyo-cosplay-sources.json";
import { PostArgumentLabels } from "./dashboard/discussion-arguments";
import { PostAuditNote } from "./dashboard/discussion-audit";
import { CultureNote } from "./dashboard/discussion-culture";

export type SourcePost = (typeof sourceIndex)[number];
const statusLabels: Record<string, AuditLabels> = wording.evidence;
const reasons: Record<string, AuditLabels> = wording.reasons;
const labels: Record<string, AuditLabels> = copy.groups;
export function SourceRecord({
  post,
  localize,
  compact = false,
  subject,
}: {
  post: SourcePost;
  localize: (labels: AuditLabels) => string;
  compact?: boolean;
  subject?: Subject;
}) {
  const name = (key: string) => localize(labels[key]);
  const reading = readingFor(post.id);
  const positions = subjects.filter(
    (key) => reading.positions[key] || subject === key,
  );
  const analysis = (
    <>
      <CultureNote id={post.id} localize={localize} />
      <PostArgumentLabels id={post.id} localize={localize} />
      <PostAuditNote id={post.id} localize={localize} />
      <p className="mt-2 text-xs text-ink-muted">
        {name(post.likes)}
        {reading.topic.length > 0 && (
          <>
            {" "}
            · {localize(copy.dimensions.topic)} ·{" "}
            {reading.topic.map((key) => localize(topicNames[key])).join(" / ")}
          </>
        )}
      </p>
    </>
  );
  return (
    <li className="min-w-0 py-5 [overflow-wrap:anywhere]">
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
        <p className="font-medium">
          {name(post.language)} · {name(post.postType)} ·{" "}
          <time dateTime={post.date}>{post.date}</time>
        </p>
        <a
          className="text-sm text-brand text-link"
          href={`https://x.com/i/status/${post.id}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          {localize(copy.openSource)} <span aria-hidden="true">↗</span>
          <span className="sr-only"> · {post.id}</span>
        </a>
      </div>
      <div className="mt-2 flex flex-wrap items-center gap-2 text-sm">
        <span className="rounded-full bg-surface-muted px-3 py-1 font-medium">
          {localize(statusLabels[post.evidence])}
        </span>
        {post.mirror && (
          <a
            className="text-link text-brand"
            href={post.mirror}
            target="_blank"
            rel="noopener noreferrer"
          >
            {localize(wording.mirrorLink)} ↗
          </a>
        )}
      </div>
      {post.text.trim() ? (
        <blockquote
          dir="auto"
          translate="no"
          lang={post.language === "in" ? "id" : post.language}
          className="my-3 whitespace-pre-wrap rounded-xl bg-surface-muted p-4 text-base leading-relaxed"
        >
          {post.text}
        </blockquote>
      ) : (
        <p className="my-3 text-sm text-ink-muted">
          {post.reason &&
            reasons[post.reason] &&
            `${localize(reasons[post.reason])} `}
          {localize(wording.noAssessment)}
        </p>
      )}
      {post.text && (
        <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
          {positions.length ? (
            positions.map((key) => (
              <p key={key} className="basis-full">
                <span className="text-ink-muted">
                  {localize(subjectNames[key])} ·{" "}
                </span>
                {localize(positionNames[reading.positions[key] ?? "unrated"])}
              </p>
            ))
          ) : (
            <p>
              {localize(copy.dimensions.stance)} · {localize(positionCopy.none)}
            </p>
          )}
          <p>
            <span className="text-ink-muted">
              {localize(copy.dimensions.tone)} ·{" "}
            </span>
            {localize(copy.toneLabels[post.tone])}
          </p>
        </div>
      )}
      {!post.text ? null : compact ? (
        <details className="mt-2">
          <summary className="cursor-pointer text-sm text-brand">
            {localize(archive.details)}
          </summary>
          {analysis}
        </details>
      ) : (
        analysis
      )}
    </li>
  );
}
