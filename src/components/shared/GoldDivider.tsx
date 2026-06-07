interface GoldDividerProps {
  className?: string;
  icon?: string;
}

export default function GoldDivider({ className = "", icon = "✦" }: GoldDividerProps) {
  return (
    <div className={`gold-divider ${className}`}>
      <span className="text-gold/60 text-xs">{icon}</span>
    </div>
  );
}
