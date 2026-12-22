import Link from "next/link";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

const categories = [
  {
    title: "Installation",
    questions: [
      {
        question: "Do I need a developer?",
        answer:
          "You only need access to your website code or custom-code settings. Paste the script before the closing body tag.",
      },
      {
        question: "How do I install the widget?",
        answer:
          "Create a website in the support dashboard, copy its install script, and paste it into your site.",
      },
      {
        question: "Can I use it on multiple websites?",
        answer:
          "Yes. Each website gets its own widget script and inbox.",
      },
    ],
  },
  {
    title: "Conversations",
    questions: [
      {
        question: "Is this an AI chatbot?",
        answer:
          "No. Visitors send messages to your inbox, and you or your team respond directly.",
      },
      {
        question: "What happens when I am offline?",
        answer:
          "Visitors can leave a message and it remains in your inbox until you reply.",
      },
    ],
  },
  {
    title: "Account",
    questions: [
      {
        question: "Does it require a subscription?",
        answer:
          "No. Live chat is free to install and use.",
      },
      {
        question: "Do I need a password?",
        answer:
          "No. MirrorExport sends a secure sign-in link to your email address.",
      },
    ],
  },
];

export const FAQ = ({
  headerTag = "h2",
  className,
  className2,
}: {
  headerTag?: "h1" | "h2";
  className?: string;
  className2?: string;
}) => {
  return (
    <section className={cn("py-28 lg:py-32", className)}>
      <div className="container max-w-5xl">
        <div className={cn("mx-auto grid gap-16 lg:grid-cols-2", className2)}>
          <div className="space-y-4">
            {headerTag === "h1" ? (
              <h1 className="text-2xl tracking-tight md:text-4xl lg:text-5xl">
                Got Questions?
              </h1>
            ) : (
              <h2 className="text-2xl tracking-tight md:text-4xl lg:text-5xl">
                Got Questions?
              </h2>
            )}
            <p className="text-muted-foreground max-w-md leading-snug lg:mx-auto">
              If you can't find what you're looking for,{" "}
              <Link href="/contact" className="underline underline-offset-4">
                get in touch
              </Link>
              .
            </p>
          </div>

          <div className="grid gap-6 text-start">
            {categories.map((category, categoryIndex) => (
              <div key={category.title} className="">
                <h3 className="text-muted-foreground border-b py-4">
                  {category.title}
                </h3>
                <Accordion type="single" collapsible className="w-full">
                  {category.questions.map((item, i) => (
                    <AccordionItem key={i} value={`${categoryIndex}-${i}`}>
                      <AccordionTrigger>{item.question}</AccordionTrigger>
                      <AccordionContent className="text-muted-foreground">
                        {item.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
