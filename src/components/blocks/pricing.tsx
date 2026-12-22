"use client";

import { Check } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const plans = [
  {
    name: "Live chat",
    monthlyPrice: "$0",
    yearlyPrice: "$0",
    description: "Free to install and use",
    features: [
      "One-line install",
      "One visitor inbox",
      "Multiple websites",
      "No credit card",
    ],
  },
  {
    name: "For your team",
    monthlyPrice: "$0",
    yearlyPrice: "$0",
    features: [
      "Visitor conversations",
      "Reply history",
      "Email notifications",
      "No subscription",
    ],
  },
  {
    name: "While you are away",
    monthlyPrice: "$0",
    yearlyPrice: "$0",
    features: [
      "Offline messages",
      "Saved in your inbox",
      "Reply when available",
      "One website or many",
    ],
  },
];

export const Pricing = ({ className }: { className?: string }) => {
  return (
    <section className={cn("py-28 lg:py-32", className)}>
      <div className="container max-w-5xl">
        <div className="space-y-4 text-center">
          <h2 className="text-2xl tracking-tight md:text-4xl lg:text-5xl">
            Pricing
          </h2>
          <p className="text-muted-foreground mx-auto max-w-xl leading-snug text-balance">
            Add live chat for free. No subscription, credit card, or setup fee.
          </p>
        </div>

        <div className="mt-8 grid items-start gap-5 text-start md:mt-12 md:grid-cols-3 lg:mt-20">
          {plans.map((plan) => (
            <Card
              key={plan.name}
              className={`${
                plan.name === "Live chat"
                  ? "outline-primary origin-top outline-4"
                  : ""
              }`}
            >
              <CardContent className="flex flex-col gap-7 px-6 py-5">
                <div className="space-y-2">
                  <h3 className="text-foreground font-semibold">{plan.name}</h3>
                  <div className="space-y-1">
                    <div className="text-muted-foreground text-lg font-medium">
                      {plan.yearlyPrice}{" "}
                      <span className="text-muted-foreground">always</span>
                    </div>
                  </div>
                </div>

                <span className="text-muted-foreground text-sm">
                  {plan.description ?? "Free for every website"}
                </span>

                <div className="space-y-3">
                  {plan.features.map((feature) => (
                    <div
                      key={feature}
                      className="text-muted-foreground flex items-center gap-1.5"
                    >
                      <Check className="size-5 shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}
                </div>

                <Button
                  className="w-fit"
                  variant={plan.name === "Live chat" ? "default" : "outline"}
                >
                  <a href="/support">Start free</a>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
