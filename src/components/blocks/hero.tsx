import Image from "next/image";

import {
  ArrowRight,
  Blend,
  ChartNoAxesColumn,
  CircleDot,
  Diamond,
} from "lucide-react";

import { DashedLine } from "@/components/dashed-line";
import SupportWidget from "@/components/support-preview/SupportWidget";
import { Button } from "@/components/ui/button";

const features = [
  {
    title: "One simple inbox",
    description: "See every visitor conversation in one place.",
    icon: CircleDot,
  },
  {
    title: "One-line install",
    description: "Paste a single script into your website and publish.",
    icon: Blend,
  },
  {
    title: "Offline messages",
    description: "Visitors can leave a message when you are away.",
    icon: Diamond,
  },
  {
    title: "Free to start",
    description: "No subscription or credit card required.",
    icon: ChartNoAxesColumn,
  },
];

export const Hero = () => {
  return (
    <section id="add-to-site" className="py-28 lg:py-32 lg:pt-44">
      <div className="container flex flex-col justify-between gap-8 md:gap-14 lg:flex-row lg:gap-20">
        {/* Left side - Main content */}
        <div className="flex-1">
          <h1 className="text-foreground max-w-160 text-3xl tracking-tight md:text-4xl lg:text-5xl xl:whitespace-nowrap">
            Answer visitors before they leave.
          </h1>

          <p className="text-muted-foreground text-1xl mt-5 md:text-3xl">
            Turn questions into conversations. Add live chat with one line of
            code and manage every message from one simple inbox.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4 lg:flex-nowrap">
            <Button asChild>
              <a href="/support">Add chat to your site</a>
            </Button>
            <Button
              variant="outline"
              className="from-background h-auto gap-2 bg-linear-to-r to-transparent shadow-md"
              asChild
            >
              <a
                href="#how-it-works"
                className="max-w-56 truncate text-start md:max-w-none"
              >
                See how it works
                <ArrowRight className="stroke-3" />
              </a>
            </Button>
          </div>
          <p className="text-muted-foreground mt-4 text-sm">
            <span>No credit card needed</span>
            <span className="mx-2" aria-hidden="true">
              ·
            </span>
            <span>Secure email sign-in</span>
          </p>
        </div>

        {/* Right side - Features */}
        <div className="relative flex flex-1 flex-col justify-center space-y-5 max-lg:pt-10 lg:pl-10">
          <DashedLine
            orientation="vertical"
            className="absolute top-0 left-0 max-lg:hidden"
          />
          <DashedLine
            orientation="horizontal"
            className="absolute top-0 lg:hidden"
          />
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div key={feature.title} className="flex gap-2.5 lg:gap-5">
                <Icon className="text-foreground mt-1 size-4 shrink-0 lg:size-5" />
                <div>
                  <h2 className="font-text text-foreground font-semibold">
                    {feature.title}
                  </h2>
                  <p className="text-muted-foreground max-w-76 text-sm">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="container mt-12 md:mt-16 lg:mt-20">
        <div className="relative mx-auto h-[640px] max-w-5xl overflow-hidden rounded-2xl shadow-lg sm:h-[660px] lg:h-[680px]">
          <Image
            src="/hero.webp"
            alt="People using a website on a laptop"
            fill
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-black/5" />
          <div className="hero-support-preview absolute right-4 bottom-4 h-[calc(100%-2rem)] max-h-[600px] w-[min(320px,calc(100%-2rem))] sm:right-7 sm:bottom-7 sm:h-[calc(100%-3.5rem)]">
            <SupportWidget preview />
          </div>
        </div>
      </div>
    </section>
  );
};
