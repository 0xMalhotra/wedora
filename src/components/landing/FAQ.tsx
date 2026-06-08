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
      "When you click 'View Demo' on any design, you can enter your names, wedding date, and venue. The invitation updates instantly in real-time — no page reload needed. This helps you visualize exactly how your invitation will look before purchasing.",
  },
  {
    question: "What happens after I make a payment?",
    answer:
      "After successful payment via Razorpay, you'll be redirected to a form where you can submit all your wedding details — couple names, photos, events, venue information, and media. Our team then personalizes your selected design with your details.",
  },
  {
    question: "How long does delivery take?",
    answer:
      "Most designs are delivered within 2-3 business days. Once your invitation is ready, you'll receive a link that you can share with your guests via WhatsApp, email, or any social media platform.",
  },
  {
    question: "Can I request revisions?",
    answer:
      "Absolutely! We offer revisions to ensure your invitation is perfect. You can request changes through your customer dashboard, and our team will update the design accordingly.",
  },
  {
    question: "Is my data secure?",
    answer:
      "Yes, all your personal information, photos, and wedding details are securely stored and encrypted. We use industry-standard security practices to protect your data. Your invitation link is private and only accessible to people you share it with.",
  },
  {
    question: "Can I add more events to my invitation?",
    answer:
      "Yes! You can add unlimited events — Engagement, Haldi, Mehendi, Sangeet, Wedding, Reception, or any custom event. Each event can have its own date, time, venue, and description.",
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
