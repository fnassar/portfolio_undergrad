import { useState } from "react";
import Bi from "../../components/Bi.jsx";
import LinkButton from "../../components/LinkButton.jsx";
import Section from "../../components/Section.jsx";
import { email, profiles, resumeUrl } from "../../data/socials.js";
import { ui } from "../../i18n/ui.js";
import styles from "./Contact.module.css";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    await navigator.clipboard.writeText(email);
    setCopied(true);
  }

  return (
    <Section id="contact" title={ui("contact.title")} className={styles.contactSection}>
      <div className={styles.center}>
        {/* The address opens a new email; copying is the small button under it. */}
        <a className={styles.email} href={`mailto:${email}`} translate="no">
          {email}
        </a>
        <button type="button" className={styles.copy} onClick={copyEmail}>
          <span aria-live="polite">
            <Bi text={ui(copied ? "contact.copied" : "contact.copy")} />
          </span>
        </button>
        <div className={styles.links}>
          {profiles.map((profile) => (
            <LinkButton key={profile.label} href={profile.href}>
              {profile.label}
            </LinkButton>
          ))}
          <LinkButton href={resumeUrl}>
            <Bi text={ui("contact.resume")} />
          </LinkButton>
        </div>
      </div>
      <p className={styles.footer}>
        © {new Date().getFullYear()} <Bi text={ui("contact.name")} />
      </p>
    </Section>
  );
}
