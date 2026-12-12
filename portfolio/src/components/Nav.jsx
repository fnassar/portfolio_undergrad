import { useState } from "react";
import { email, profiles, resumeUrl } from "../data/socials.js";
import useActiveSection from "../hooks/useActiveSection.js";
import { ui } from "../i18n/ui.js";
import Bi from "./Bi.jsx";
import ExternalLink from "./ExternalLink.jsx";
import Icon from "./Icon.jsx";
import styles from "./Nav.module.css";

const sectionIds = ["about", "projects", "experience", "contact"];
const iconLinks = [
  { label: ui("nav.email").en, href: `mailto:${email}`, icon: "mail" },
  ...profiles,
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const current = useActiveSection(sectionIds);

  return (
    <nav className={styles.nav} data-open={open}>
      <a className={styles.brand} href="#top">
        <Bi text={ui("brand.first")} />
      </a>

      <button
        type="button"
        className={styles.toggle}
        aria-expanded={open}
        aria-controls="nav-menu"
        onClick={() => setOpen(!open)}
      >
        <Bi text={ui(open ? "nav.close" : "nav.menu")} />
      </button>

      <div id="nav-menu" className={styles.menu}>
        <ul className={styles.links}>
          {sectionIds.map((id) => (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={id === current ? "location" : undefined}
                onClick={() => setOpen(false)}
              >
                <Bi text={ui(`nav.${id}`)} />
              </a>
            </li>
          ))}
          <li>
            <ExternalLink href={resumeUrl}>
              <Bi text={ui("nav.resume")} /> <span aria-hidden="true">↗</span>
            </ExternalLink>
          </li>
        </ul>

        <ul className={styles.socials}>
          {iconLinks.map((link) => (
            <li key={link.icon}>
              <ExternalLink href={link.href} label={link.label}>
                <Icon name={link.icon} />
              </ExternalLink>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
