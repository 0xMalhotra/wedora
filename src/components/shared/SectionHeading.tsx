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
        <p className="text-muted-foreground text-[10px] font-semibold tracking-[0.3em] uppercase mb-4">
          {label}
        </p>
      )}
      <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-light text-foreground leading-[1.1] tracking-tighter">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-muted-foreground text-base md:text-lg leading-relaxed">
          {description}
        </p>
      )}
      <GoldDivider className="mt-6" />
    </AnimatedSection>
  );
}
