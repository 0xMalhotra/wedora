export default function LogoIcon({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Moon */}
      <path d="M 28 35 A 12 12 0 0 0 28 55 A 14 14 0 0 1 28 35 Z" fill="#C9A84C" />
      
      {/* Heart */}
      <path d="M 50 68 C 50 68 30 48 30 36 C 30 26 45 26 50 36 C 55 26 70 26 70 36 C 70 48 50 68 50 68 Z" fill="none" stroke="#C9A84C" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      
      {/* Star */}
      <path d="M 78 24 Q 78 30 84 30 Q 78 30 78 36 Q 78 30 72 30 Q 78 30 78 24 Z" fill="#C9A84C" />
    </svg>
  );
}
