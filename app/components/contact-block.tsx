import {
  EnvelopeSimple,
  FacebookLogo,
  InstagramLogo,
  LinkedinLogo,
} from "@phosphor-icons/react/dist/ssr";
import { CONTACT_EMAIL, FACEBOOK, INSTAGRAM, LINKEDIN } from "@/lib/site";
import { PrimaryCta } from "./cta";

// Every way to get in touch, in one row: the booking button first, then
// email (only when NEXT_PUBLIC_CONTACT_EMAIL is set, never invented), then
// Instagram, Facebook and LinkedIn. A server component with no client code
// of its own. Pass it to ClosingCta as `actions`, or place it on its own.

const profiles = [
  { href: INSTAGRAM, label: "Instagram", Icon: InstagramLogo },
  { href: FACEBOOK, label: "Facebook", Icon: FacebookLogo },
  { href: LINKEDIN, label: "LinkedIn", Icon: LinkedinLogo },
];

export default function ContactBlock({
  note = true,
  className = "",
}: {
  /** Show the short line under the buttons. */
  note?: boolean;
  className?: string;
}) {
  return (
    <div className={`contact-block ${className}`.trim()}>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
        <PrimaryCta />
        <ul className="contact-links" aria-label="Other ways to get in touch">
          {CONTACT_EMAIL ? (
            <li>
              <a href={`mailto:${CONTACT_EMAIL}`} className="btn btn-ghost">
                <EnvelopeSimple size={18} weight="light" aria-hidden="true" />
                <span>{CONTACT_EMAIL}</span>
                <span className="sr-only"> (email)</span>
              </a>
            </li>
          ) : null}
          {profiles.map(({ href, label, Icon }) => (
            <li key={href}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost"
              >
                <Icon size={18} weight="light" aria-hidden="true" />
                <span>{label}</span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      {note ? (
        <p className="mt-7 text-[0.95rem] text-text-2">
          Pick a time that suits you for a free 30 minute discovery call.
          Prefer to write first?{" "}
          {CONTACT_EMAIL
            ? "Send an email, or message me on Instagram, Facebook or LinkedIn."
            : "Message me on Instagram, Facebook or LinkedIn."}
        </p>
      ) : null}
    </div>
  );
}
