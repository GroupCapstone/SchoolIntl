type IconName = "question" | "form" | "check" | "school" | "calendar" | "pin";

// Outline only, no fill. Primary Green stroke, glyph only, transparent.
const paths: Record<IconName, React.ReactNode> = {
  question: (<><circle cx="12" cy="12" r="9" /><path d="M9.6 9.4a2.6 2.6 0 1 1 3.5 2.4c-.8.3-1.1.8-1.1 1.7" /><path d="M12 17.2h.01" /></>),
  form: (<><rect x="5" y="3" width="14" height="18" rx="2" /><path d="M8.5 8h7M8.5 12h7M8.5 16h4" /></>),
  check: (<><path d="M6 3h8l4 4v14H6z" /><path d="M14 3v4h4" /><path d="m9 14.5 2 2 4-4.5" /></>),
  school: (<><path d="m3 10 9-6 9 6" /><path d="M5 10v10h14V10" /><path d="M10 20v-5h4v5" /><circle cx="12" cy="11" r="1.6" /></>),
  calendar: (<><rect x="3.5" y="5" width="17" height="16" rx="2" /><path d="M3.5 10h17M8 3v4M16 3v4" /><path d="M8 14h.01M12 14h.01M16 14h.01M8 17.5h.01M12 17.5h.01" /></>),
  pin: (<><path d="M12 21s-6.5-5.6-6.5-10.5a6.5 6.5 0 0 1 13 0C18.5 15.4 12 21 12 21z" /><circle cx="12" cy="10.2" r="2.6" /></>),
};

function OutlineIcon({ name }: { name: IconName }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="#14663A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {paths[name]}
    </svg>
  );
}

export function QuickIcon({ name }: { name: IconName }) {
  return <OutlineIcon name={name} />;
}

export function CalendarIcon() {
  return <OutlineIcon name="calendar" />;
}
