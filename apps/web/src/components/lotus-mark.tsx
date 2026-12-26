export function LotusMark({ className = '', size, stroke = 'currentColor' }: { className?: string; size?: number; stroke?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" stroke={stroke} width={size} height={size}
      strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M16 24C10 18 10 11 16 4c6 7 6 14 0 20Z" />
      <path d="M12 13C10 11 7 9 4 9c.2 8 4 13 12 15 8-2 11.8-7 12-15-3 0-6 2-8 4" />
      <path d="M5.6 16C4 15.8 2.9 16 1.5 16.5c1.7 6 7.3 10.1 14.5 10.1s12.8-4.1 14.5-10.1c-1.4-.5-2.5-.7-4.1-.5" />
    </svg>
  );
}
