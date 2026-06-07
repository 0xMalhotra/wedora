import AnimatedSection from "./AnimatedSection";
import GoldDivider from "./GoldDivider";

interface SectionHeadingProps {
  label?: string;
  title: string;
  description?: string;
  className?: string;
}

export default function SectionHeading({ label, title, description, className = "" }: SectionHeadingProps) {
  return (
    <AnimatedSection className={`text-center max-w-2xl mx-auto ${className}`}>
      {label && (
        <p className="text-gold text-xs font-semibold tracking-[0.3em] uppercase mb-3">
          {label}
        </p>
      )}
      <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-semibold text-charcoal leading-tight">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-warm-gray text-base md:text-lg leading-relaxed">
          {description}
        </p>
      )}
      <GoldDivider className="mt-6" />
    </AnimatedSection>
  );
}
