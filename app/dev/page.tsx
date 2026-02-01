export default function DesignSystemPage() {
  return (
    <div className="min-h-screen bg-background text-foreground p-10 space-y-20">
      {/* ================= COLORS ================= */}
      <section>
        <h1 className="text-3xl font-semibold mb-8">🎨 Colors</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            ["background", "bg-background", "text-foreground"],
            ["card", "bg-card", "text-card-foreground"],
            ["popover", "bg-popover", "text-popover-foreground"],
            ["primary", "bg-primary", "text-primary-foreground"],
            ["secondary", "bg-secondary", "text-secondary-foreground"],
            ["accent", "bg-accent", "text-accent-foreground"],
            ["muted", "bg-muted", "text-muted-foreground"],
            ["destructive", "bg-destructive", "text-destructive-foreground"],
          ].map(([name, bg, text]) => (
            <div
              key={name}
              className={`rounded-lg border border-border ${bg} p-6 space-y-3`}
            >
              <p className={`font-medium ${text}`}>{name}</p>
              <p className={`text-sm ${text}`}>Foreground text</p>
              <button className={`px-3 py-1 rounded-md border border-border ${text}`}>
                Button
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* ================= TYPOGRAPHY ================= */}
      <section>
        <h2 className="text-3xl font-semibold mb-8">✍️ Typography</h2>

        <div className="space-y-6 max-w-3xl">
          <h1 className="text-5xl font-semibold">Heading 1 — text-5xl</h1>
          <h2 className="text-4xl font-semibold">Heading 2 — text-4xl</h2>
          <h3 className="text-3xl font-medium">Heading 3 — text-3xl</h3>
          <h4 className="text-xl font-medium">Heading 4 — text-xl</h4>

          <p className="text-base text-muted-foreground">
            Body text — text-base / muted-foreground.  
            The quick brown fox jumps over the lazy dog.
          </p>

          <p className="text-sm text-muted-foreground">
            Small text — text-sm
          </p>

          <div className="flex gap-6">
            <span className="font-normal">font-normal (400)</span>
            <span className="font-medium">font-medium (500)</span>
            <span className="font-semibold">font-semibold (600)</span>
          </div>
        </div>
      </section>

      {/* ================= BORDERS & RADIUS ================= */}
      <section>
        <h2 className="text-3xl font-semibold mb-8">🧱 Borders & Radius</h2>

        <div className="flex flex-wrap gap-6">
          <div className="w-32 h-20 border border-border rounded-sm flex items-center justify-center">
            rounded-sm
          </div>
          <div className="w-32 h-20 border border-border rounded-md flex items-center justify-center">
            rounded-md
          </div>
          <div className="w-32 h-20 border border-border rounded-lg flex items-center justify-center">
            rounded-lg
          </div>
          <div className="w-32 h-20 border border-border rounded-xl flex items-center justify-center">
            rounded-xl
          </div>
        </div>
      </section>

      {/* ================= INPUTS & RING ================= */}
      <section>
        <h2 className="text-3xl font-semibold mb-8">⌨️ Inputs & Focus Ring</h2>

        <div className="max-w-md space-y-4">
          <input
            placeholder="Default input"
            className="w-full px-4 py-2 rounded-md border border-border bg-input-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          />

          <input
            placeholder="Disabled input"
            disabled
            className="w-full px-4 py-2 rounded-md border border-border bg-muted text-muted-foreground"
          />
        </div>
      </section>

      {/* ================= BUTTONS ================= */}
      <section>
        <h2 className="text-3xl font-semibold mb-8">🔘 Buttons</h2>

        <div className="flex flex-wrap gap-4">
          <button className="px-5 py-2 rounded-md bg-primary text-primary-foreground">
            Primary
          </button>

          <button className="px-5 py-2 rounded-md bg-secondary text-secondary-foreground">
            Secondary
          </button>

          <button className="px-5 py-2 rounded-md bg-accent text-accent-foreground">
            Accent
          </button>

          <button className="px-5 py-2 rounded-md bg-destructive text-destructive-foreground">
            Destructive
          </button>

          <button className="px-5 py-2 rounded-md border border-border">
            Outline
          </button>
        </div>
      </section>

   {/* ================= CHART COLORS ================= */}
<section>
  <h2 className="text-3xl font-semibold mb-8">📊 Chart Colors</h2>

  <div className="flex gap-4">
    <div className="w-20 h-20 rounded-lg bg-[var(--chart-1)]" />
    <div className="w-20 h-20 rounded-lg bg-[var(--chart-2)]" />
    <div className="w-20 h-20 rounded-lg bg-[var(--chart-3)]" />
    <div className="w-20 h-20 rounded-lg bg-[var(--chart-4)]" />
    <div className="w-20 h-20 rounded-lg bg-[var(--chart-5)]" />
  </div>
</section>
<div
  className="w-20 h-20"
  style={{ backgroundColor: "var(--chart-1)" }}
/>

    </div>
  );
}

import { Skeleton } from "@/components/ui/skeleton";

export function RoomCardSkeleton() {
  return (
    <div className="rounded-xl overflow-hidden border bg-background">
      {/* Image */}
      <Skeleton className="aspect-[4/3] w-full" />

      {/* Content */}
      <div className="p-4 space-y-3">
        <Skeleton className="h-5 w-3/4" />
        <Skeleton className="h-4 w-1/2" />
        <Skeleton className="h-6 w-1/3" />

        <div className="flex gap-2 pt-2">
          <Skeleton className="h-5 w-16 rounded-full" />
          <Skeleton className="h-5 w-16 rounded-full" />
        </div>
      </div>
    </div>
  );
}

