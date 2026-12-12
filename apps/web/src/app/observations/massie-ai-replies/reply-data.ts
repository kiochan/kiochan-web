import type { massieObservation } from "@/content/site";

type Labels = typeof massieObservation.filters;
export type Topic = keyof Labels["topic"]["labels"];
export type Stance = keyof Labels["stance"]["labels"];
export type Tone = keyof Labels["tone"]["labels"];

type ReplySource = {
  id: string;
  handle: string;
  date: string;
  capture: "relevant" | "recent";
};
export type CodedReply = ReplySource & {
  status: "readable" | "partial";
  topics: Topic[];
  stance: Stance;
  tone: Tone;
  excerpt?: string;
  language?: string;
  summary?: string;
};
export type ReplyRecord =
  | CodedReply
  | (ReplySource & { status: "unavailable" });

const localDay = new Intl.DateTimeFormat("sv-SE", {
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  timeZone: "Europe/Berlin",
});

export function replyDay(date: string) {
  return localDay.format(new Date(date));
}

export function replyUrl({ handle, id }: ReplySource) {
  return `https://x.com/${handle}/status/${id}`;
}

export function hasUsableText(reply: ReplyRecord): reply is CodedReply {
  return reply.status !== "unavailable";
}
