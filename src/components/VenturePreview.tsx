import type { ReactNode } from "react";
import { AtSign, Check, MessageCircle, Play, Star } from "lucide-react";
import type { VentureId } from "@/data/site";
import { cn } from "@/lib/utils";

/*
  Small illustrations of each product, drawn with plain HTML and CSS.
  They are simplified sketches of what the product does, not real screenshots,
  so they are hidden from screen readers (aria-hidden on the frame).
  Each one picks up its company colour from the --tint CSS variable.
*/

const Frame = ({ title, children }: { title: string; children: ReactNode }) => (
  <div
    aria-hidden
    className="overflow-hidden rounded-2xl border border-border bg-background/80 shadow-[0_30px_70px_-35px_hsl(var(--foreground)/0.4)] backdrop-blur"
  >
    <div className="flex items-center gap-2 border-b border-border px-4 py-3">
      <span className="size-2.5 rounded-full bg-border" />
      <span className="size-2.5 rounded-full bg-border" />
      <span className="size-2.5 rounded-full bg-border" />
      <span className="ml-2 font-mono text-[0.7rem] text-muted-foreground">{title}</span>
    </div>
    <div className="p-5">{children}</div>
  </div>
);

/** Grey bars that stand in for lines of text. */
const Lines = ({ widths }: { widths: string[] }) => (
  <div className="space-y-2">
    {widths.map((width, i) => (
      <div key={i} className={cn("h-2 rounded-full bg-foreground/10", width)} />
    ))}
  </div>
);

const studyPlan = [
  { day: 1, title: "How payments move", state: "done" },
  { day: 2, title: "Banks vs. fintechs", state: "done" },
  { day: 3, title: "KYC and compliance", state: "today" },
  { day: 4, title: "Fintech metrics", state: "next" },
  { day: 5, title: "Key players", state: "next" },
];

const EdusprintaPreview = () => (
  <Frame title="edusprinta.com">
    <div className="flex items-baseline justify-between">
      <p className="text-sm font-medium">Fintech basics</p>
      <p className="font-mono text-[0.7rem] text-muted-foreground">5-day plan</p>
    </div>
    <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-foreground/10">
      <div className="h-full w-2/5 rounded-full bg-[hsl(var(--tint))]" />
    </div>
    <ul className="mt-4 space-y-1.5">
      {studyPlan.map((item) => (
        <li
          key={item.day}
          className={cn(
            "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm",
            item.state === "today" && "bg-[hsl(var(--tint)/0.12)]",
          )}
        >
          <span
            className={cn(
              "inline-flex size-6 shrink-0 items-center justify-center rounded-full font-mono text-[0.7rem]",
              item.state === "done" && "bg-[hsl(var(--tint))] text-background",
              item.state === "today" && "border border-[hsl(var(--tint))] text-[hsl(var(--tint))]",
              item.state === "next" && "border border-border text-muted-foreground",
            )}
          >
            {item.state === "done" ? <Check size={13} strokeWidth={3} /> : item.day}
          </span>
          <span className={cn(item.state === "next" && "text-muted-foreground")}>{item.title}</span>
          {item.state === "today" && (
            <span className="ml-auto font-mono text-[0.7rem] text-[hsl(var(--tint))]">~15 min</span>
          )}
        </li>
      ))}
    </ul>
  </Frame>
);

const Stars = () => (
  <div className="flex gap-0.5 text-[hsl(var(--tint))]">
    {Array.from({ length: 5 }, (_, i) => (
      <Star key={i} size={13} fill="currentColor" strokeWidth={0} />
    ))}
  </div>
);

const ProofletPreview = () => (
  <Frame title="prooflet.io">
    <div className="grid grid-cols-2 gap-3">
      {/* A video testimonial */}
      <div className="rounded-xl border border-border bg-card p-3">
        <div className="relative flex aspect-[4/3] items-center justify-center rounded-lg bg-[hsl(var(--tint)/0.16)]">
          <span className="inline-flex size-10 items-center justify-center rounded-full bg-[hsl(var(--tint))] text-background">
            <Play size={16} fill="currentColor" strokeWidth={0} className="ml-0.5" />
          </span>
          <span className="absolute bottom-2 right-2 rounded-md bg-background/80 px-1.5 py-0.5 font-mono text-[0.65rem]">
            0:42
          </span>
        </div>
        <div className="mt-3 flex items-center gap-2">
          <span className="size-6 rounded-full bg-foreground/15" />
          <Lines widths={["w-16"]} />
        </div>
      </div>

      {/* Two text testimonials */}
      <div className="space-y-3">
        <div className="rounded-xl border border-border bg-card p-3">
          <Stars />
          <div className="mt-3">
            <Lines widths={["w-full", "w-11/12", "w-2/3"]} />
          </div>
        </div>
        <div className="rounded-xl border border-border bg-card p-3">
          <Stars />
          <div className="mt-3">
            <Lines widths={["w-full", "w-3/4"]} />
          </div>
        </div>
      </div>
    </div>

    <div className="mt-4 flex flex-wrap gap-2">
      {["Wall of Love", "Carousel", "Grid"].map((widget, i) => (
        <span
          key={widget}
          className={cn(
            "rounded-full border px-3 py-1 text-xs",
            i === 0
              ? "border-[hsl(var(--tint)/0.5)] bg-[hsl(var(--tint)/0.12)] text-[hsl(var(--tint))]"
              : "border-border text-muted-foreground",
          )}
        >
          {widget}
        </span>
      ))}
    </div>
  </Frame>
);

const DmwingPreview = () => (
  <Frame title="dmwing.com">
    <div className="space-y-3 text-sm">
      {/* Someone comments on a post */}
      <div className="flex items-start gap-3">
        <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-foreground/10 text-muted-foreground">
          <AtSign size={14} />
        </span>
        <div>
          <p className="font-mono text-[0.7rem] text-muted-foreground">Comment on your Reel</p>
          <p className="mt-1 inline-block rounded-2xl rounded-tl-sm bg-secondary px-3.5 py-2 font-medium">
            LINK
          </p>
        </div>
      </div>

      {/* The automatic public reply */}
      <div className="ml-11 flex items-center gap-2 text-muted-foreground">
        <MessageCircle size={14} />
        <span>Sent! Check your DMs</span>
      </div>

      {/* The automatic private message */}
      <div className="flex flex-col items-end gap-1.5 pt-1">
        <p className="font-mono text-[0.7rem] text-muted-foreground">Direct message · seconds later</p>
        <p className="rounded-2xl rounded-tr-sm bg-[hsl(var(--tint))] px-3.5 py-2 font-medium text-background">
          Here's your link
        </p>
        <p className="rounded-2xl rounded-tr-sm border border-[hsl(var(--tint)/0.4)] bg-[hsl(var(--tint)/0.1)] px-3.5 py-2 font-mono text-xs text-[hsl(var(--tint))]">
          dmwing.link/x9k2
        </p>
      </div>
    </div>

    <div className="mt-5 flex items-center gap-2 border-t border-border pt-4 text-xs text-muted-foreground">
      <span className="inline-flex size-5 items-center justify-center rounded-full bg-[hsl(var(--tint)/0.16)] text-[hsl(var(--tint))]">
        <Check size={12} strokeWidth={3} />
      </span>
      Lead captured, email saved
    </div>
  </Frame>
);

const previews: Record<VentureId, () => JSX.Element> = {
  edusprinta: EdusprintaPreview,
  prooflet: ProofletPreview,
  dmwing: DmwingPreview,
};

const VenturePreview = ({ id }: { id: VentureId }) => {
  const Preview = previews[id];
  return <Preview />;
};

export default VenturePreview;
