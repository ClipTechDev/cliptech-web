"use client";

import * as React from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  BadgeCheck,
  Banknote,
  Bell,
  CircleDollarSign,
  Link2,
  Megaphone,
  Monitor,
  Smartphone,
  Timer,
  type LucideIcon,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { Reveal } from "@/components/marketing/reveal";
import { SectionIntro } from "@/components/marketing/section";

const UPDATES: {
  id: string;
  chip: string;
  name: string;
  title: string;
  quote: string;
  icon: LucideIcon;
}[] = [
  {
    id: "campaign",
    chip: "New campaign",
    name: "New campaign",
    title: "Campaigns",
    quote:
      "A new campaign is open for submissions. Check the rules and get your clip in early.",
    icon: Megaphone,
  },
  {
    id: "approved",
    chip: "Post approved",
    name: "Your post was approved",
    title: "Submissions",
    quote:
      "Your post is now being tracked for the campaign. Earnings update as it gains views.",
    icon: BadgeCheck,
  },
  {
    id: "ending",
    chip: "Ending soon",
    name: "Campaign ending soon",
    title: "Campaigns",
    quote:
      "Submissions close shortly. Anything already approved keeps tracking until the campaign closes.",
    icon: Timer,
  },
  {
    id: "earned",
    chip: "You earned",
    name: "You earned",
    title: "Earnings",
    quote:
      "Earnings from a campaign have been added to your available balance and are ready to withdraw.",
    icon: CircleDollarSign,
  },
  {
    id: "paid",
    chip: "Withdrawal paid",
    name: "Withdrawal paid",
    title: "Withdrawals",
    quote: "Your withdrawal has been sent to your payout method.",
    icon: Banknote,
  },
  {
    id: "reconnect",
    chip: "Reconnect",
    name: "Reconnect your account",
    title: "Accounts",
    quote:
      "We tell you when a connected account needs attention, so your posts keep earning.",
    icon: Link2,
  },
];

type Update = (typeof UPDATES)[number];
type Device = "desktop" | "mobile";

const DEVICES: { id: Device; label: string; icon: LucideIcon }[] = [
  { id: "desktop", label: "Desktop", icon: Monitor },
  { id: "mobile", label: "Mobile app", icon: Smartphone },
];

const enter = { opacity: 0, y: -12, scale: 0.97 };
const shown = { opacity: 1, y: 0, scale: 1 };
const leave = { opacity: 0, y: 8, scale: 0.97 };

function Notification({
  update,
  className,
}: {
  update: Update;
  className?: string;
}) {
  const Icon = update.icon;
  return (
    <motion.div
      key={update.id}
      initial={enter}
      animate={shown}
      exit={leave}
      transition={{ duration: 0.25 }}
      className={cn(
        "flex gap-3 rounded-2xl border bg-card/95 p-3.5 text-left shadow-lg shadow-black/10 backdrop-blur-sm",
        className,
      )}
    >
      <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
        <Icon className="size-5" />
      </span>
      <div className="min-w-0">
        <p className="flex items-center justify-between gap-2 text-[11px] text-muted-foreground">
          <span className="font-medium tracking-wide uppercase">
            {update.title}
          </span>
          <span>now</span>
        </p>
        <p className="mt-0.5 text-sm font-semibold">{update.name}</p>
        <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
          {update.quote}
        </p>
      </div>
    </motion.div>
  );
}

function DesktopPreview({ update }: { update: Update }) {
  return (
    <div className="mx-auto w-full max-w-xl overflow-hidden rounded-xl border bg-background shadow-2xl shadow-black/15">
      <div className="flex items-center gap-1.5 border-b bg-muted/60 px-3 py-2.5">
        <span className="size-2.5 rounded-full bg-red-400/80" />
        <span className="size-2.5 rounded-full bg-amber-400/80" />
        <span className="size-2.5 rounded-full bg-green-400/80" />
        <span className="ml-3 h-5 flex-1 rounded-md bg-background/80" />
      </div>
      <div className="relative h-72 bg-muted/30 p-3 sm:h-64 sm:p-4">
        <div className="space-y-2 opacity-50">
          <div className="h-3 w-1/3 rounded bg-foreground/10" />
          <div className="h-3 w-1/2 rounded bg-foreground/10" />
          <div className="h-3 w-2/5 rounded bg-foreground/10" />
        </div>
        <div className="absolute inset-x-3 top-3 sm:left-auto sm:w-80">
          <AnimatePresence mode="wait" initial={false}>
            <Notification update={update} />
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

function MobilePreview({ update }: { update: Update }) {
  return (
    <div className="relative mx-auto w-full max-w-[22rem] min-w-0 rounded-[2.25rem] border-[6px] border-neutral-900 bg-background shadow-2xl shadow-black/20 dark:border-neutral-700">
      <div className="absolute top-2.5 left-1/2 h-4 w-16 -translate-x-1/2 rounded-full bg-neutral-900" />
      <div className="flex h-80 flex-col overflow-hidden rounded-[1.8rem] bg-gradient-to-b from-primary/15 to-muted px-3 pt-12">
        <p className="text-center font-heading text-4xl font-semibold tabular-nums">
          9:41
        </p>
        <p className="mt-0.5 text-center text-xs text-muted-foreground">
          Tuesday
        </p>
        <div className="mt-6">
          <AnimatePresence mode="wait" initial={false}>
            <Notification update={update} />
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

export function Updates() {
  const [activeId, setActiveId] = React.useState(UPDATES[0].id);
  const [device, setDevice] = React.useState<Device>("desktop");
  const update = UPDATES.find((item) => item.id === activeId) ?? UPDATES[0];

  return (
    <section className="border-t py-20 sm:py-28">
      <div className="px-card sm:px-6">
        <div className="mx-auto max-w-6xl">
          <SectionIntro
            eyebrow="Notifications"
            title="You hear about it when it happens."
            description="Every update is emailed to you, and sent as a push notification if you turn those on."
          />

          <Reveal delay={0.1}>
            <div className="mt-10 flex flex-col items-center gap-6 sm:mt-14">
              <div
                role="tablist"
                aria-label="Device"
                className="inline-flex rounded-full border bg-muted/60 p-1"
              >
                {DEVICES.map(({ id, label, icon: Icon }) => (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    aria-selected={device === id}
                    onClick={() => setDevice(id)}
                    className={cn(
                      "flex h-9 items-center gap-2 rounded-full px-4 text-sm font-medium transition-colors",
                      device === id
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    <Icon className="size-4" />
                    {label}
                  </button>
                ))}
              </div>

              <div className="w-full">
                {device === "desktop" ? (
                  <DesktopPreview update={update} />
                ) : (
                  <MobilePreview update={update} />
                )}
              </div>

              <div
                role="tablist"
                aria-label="Notification type"
                className="flex max-w-2xl flex-wrap justify-center gap-2"
              >
                {UPDATES.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={activeId === item.id}
                    onClick={() => setActiveId(item.id)}
                    className={cn(
                      "flex h-9 items-center gap-1.5 rounded-full border px-3.5 text-xs font-medium transition-colors",
                      activeId === item.id
                        ? "border-primary bg-primary text-primary-foreground"
                        : "bg-background text-muted-foreground hover:text-foreground",
                    )}
                  >
                    <Bell className="size-3.5" />
                    {item.chip}
                  </button>
                ))}
              </div>
              <p className="text-sm text-muted-foreground">
                Tap a notification type to see how it looks.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
