import type { SVGProps } from "react";
// Keyline Icons, official source https://keylineicons.com
// Repo https://github.com/keyline-icons/keyline-icons, MIT License.
// Style: two-tone fill inside the glyph only, 24x24 grid.
// No shape, color, circle, square, or round background behind any
// icon. Glyph only, transparent background.
// Per-icon imports keep the Next.js bundle small in Client Components.
import Calendar from "@keyline-icons/react/two-tone/icons/calendar";
import ChevronDown from "@keyline-icons/react/two-tone/icons/chevron-down";
import CircleCheck from "@keyline-icons/react/two-tone/icons/circle-check";
import CirclePlay from "@keyline-icons/react/two-tone/icons/circle-play";
import CircleQuestion from "@keyline-icons/react/two-tone/icons/circle-question";
import ClipboardList from "@keyline-icons/react/two-tone/icons/clipboard-list";
import Mail from "@keyline-icons/react/two-tone/icons/mail";
import MapPin from "@keyline-icons/react/two-tone/icons/map-pin";
import Phone from "@keyline-icons/react/two-tone/icons/phone";
import School from "@keyline-icons/react/two-tone/icons/school";

export type KeylineIconProps = SVGProps<SVGSVGElement> & { size?: number };

export {
  Calendar as CalendarKeylineIcon,
  ChevronDown as ChevronDownIcon,
  CircleCheck as CheckIcon,
  CirclePlay as YoutubePlayIcon,
  CircleQuestion as QuestionIcon,
  ClipboardList as FormIcon,
  Mail as EmailIcon,
  MapPin as PinIcon,
  Phone as CallIcon,
  School as SchoolIcon,
};

// Keyline has no brand glyphs (no Facebook/YouTube logo in the set).
// Facebook keeps a minimal brand "f" glyph only, no circle behind it;
// YouTube uses Keyline CirclePlay above and is only linked once a real
// school channel URL is verified.
export function FacebookIcon({ size = 24, ...props }: KeylineIconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth={2} strokeLinecap="round"
      strokeLinejoin="round" aria-hidden="true" {...props}>
      <path d="M16 21v-7h2.4l.4-3H16V9.1c0-.9.3-1.5 1.6-1.5H19V4.9c-.3 0-1.1-.1-2.1-.1-2.1 0-3.5 1.3-3.5 3.6V11H11v3h2.4v7" />
    </svg>
  );
}

const quick = {
  question: CircleQuestion,
  form: ClipboardList,
  check: CircleCheck,
  school: School,
  calendar: Calendar,
  pin: MapPin,
  mail: Mail,
  email: Mail,
  phone: Phone,
  call: Phone,
  chevron: ChevronDown,
  facebook: FacebookIcon,
  youtube: CirclePlay,
} as const;

export type QuickIconName = keyof typeof quick;

export function QuickIcon({ name, size = 24, ...props }:
  KeylineIconProps & { name: QuickIconName }) {
  const Icon = quick[name];
  return <Icon size={size} aria-hidden="true" {...props} />;
}

export function CalendarIcon(props: KeylineIconProps) {
  return <Calendar size={24} aria-hidden="true" {...props} />;
}
