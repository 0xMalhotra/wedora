"use client";

import AnimatedSection from "@/components/shared/AnimatedSection";
import SectionHeading from "@/components/shared/SectionHeading";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What is a digital wedding invitation?",
    answer:
      "A digital wedding invitation is a beautifully designed, interactive website that serves as your wedding invitation. It includes all your wedding details — events, venue, RSVP, countdown, photos, and music — all accessible via a single shareable link.",
  },
  {
    question: "How does the live preview work?",
    answer:
      "Choose a design and type your details. Names, functions, photos and your song all appear in the invitation as you add them, before you pay anything.",
  },
  {
    question: "What happens after I make a payment?",
    answer:
      "Your invitation goes online straight away and you get its link, with your own names in it. You can send it on WhatsApp from the same screen.",
  },
  {
    question: "How long does delivery take?",
    answer:
      "It is instant. You create the invitation yourself, so it is ready the moment your payment goes through.",
  },
  {
    question: "Can I change something after paying?",
    answer:
      "Yes. Open My Orders, press Edit Invitation and save. Guests see the change right away and the link stays the same.",
  },
  {
    question: "Is my data secure?",
    answer:
      "Yes, all your personal information, photos, and wedding details are securely stored and encrypted. We use industry-standard security practices to protect your data. Your invitation link is private and only accessible to people you share it with.",
  },
  {
    question: "Can I add more events to my invitation?",
    answer:
      "Yes! You can add up to 10 functions, such as Engagement, Haldi, Mehendi, Sangeet, Wedding and Reception, or name your own. Each has its own date, time, venue and dress code.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept all major payment methods through Razorpay — credit/debit cards, UPI, net banking, wallets, and more. All transactions are secure and encrypted.",
  },
];

export default function FAQ() {
  return (
    <section className="section-padding bg-background" id="faq">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Questions"
          title="Frequently Asked"
          description="Everything you need to know about our digital wedding invitations."
        />

        <AnimatedSection className="mt-12">
          <Accordion className="space-y-3">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`faq-${i}`}
                className="bg-muted/40 border border-gold/10 rounded-xl px-6 data-[state=open]:border-gold/25 transition-colors"
              >
                <AccordionTrigger className="text-left font-heading text-base font-medium text-foreground hover:text-gold py-5 [&[data-state=open]]:text-gold">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-sm leading-relaxed pb-5">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </AnimatedSection>
      </div>
    </section>
  );
}
