import { DashedLine } from "@/components/dashed-line";

const stats = [
  {
    value: "1",
    label: "Install script",
  },
  {
    value: "1",
    label: "Simple inbox",
  },
  {
    value: "24/7",
    label: "Offline messages",
  },
  {
    value: "Free",
    label: "To install and use",
  },
];

export function AboutHero() {
  return (
    <section className="">
      <div className="container flex max-w-5xl flex-col justify-between gap-8 md:gap-20 lg:flex-row lg:items-center lg:gap-24 xl:gap-24">
        <div className="flex-[1.5]">
          <h1 className="text-3xl tracking-tight sm:text-4xl md:text-5xl lg:text-6xl">
            Useful conversations, simply delivered
          </h1>

          <p className="text-muted-foreground mt-5 text-2xl md:text-3xl lg:text-4xl">
            MirrorExport helps websites talk to visitors.
          </p>

          <p className="text-muted-foreground mt-8 hidden max-w-lg space-y-6 text-lg text-balance md:block lg:mt-12">
            We make support easier by pairing a lightweight website chat widget
            with one clear inbox. Add a script, publish your site, and visitors
            can ask questions without leaving the page.
            <br />
            <br />
            Every website gets its own widget and inbox. Visitors can leave
            offline messages, and the website owner can reply when available.
          </p>
        </div>

        <div
          className={`relative flex flex-1 flex-col justify-center gap-3 pt-10 lg:pt-0 lg:pl-10`}
        >
          <DashedLine
            orientation="vertical"
            className="absolute top-0 left-0 max-lg:hidden"
          />
          <DashedLine
            orientation="horizontal"
            className="absolute top-0 lg:hidden"
          />
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col gap-1">
              <div className="font-display text-4xl tracking-wide md:text-5xl">
                {stat.value}
              </div>
              <div className="text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
