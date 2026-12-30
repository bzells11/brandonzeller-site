import Link from "next/link";
import { site } from "@/content/site";
import { contents } from "./contents";
import { MobileMenu } from "./MobileMenu";
import { NavReveal } from "./NavReveal";
import { Container, LinkedInIcon } from "./ui";

const link = "group flex h-9 items-center gap-1.5";

// Resume is always here. The other links fade in once the cover's contact strip scrolls away (see NavReveal).
export function Nav() {
  return (
    <header className="paper sticky top-0 z-50 border-b border-ink bg-paper">
      <Container className="flex h-12 items-center justify-between gap-4">
        <a href="#top" aria-label="Back to top" className="flex items-baseline gap-2">
          <span className="font-display text-xl font-bold tracking-tight">ZELLER</span>
          <span className="hidden font-sans text-kicker font-semibold uppercase text-muted sm:inline">No. {site.issue.number}</span>
        </a>
        <nav aria-label="Primary" className="font-sans text-sm font-medium">
          <ul className="flex items-center gap-4 md:gap-7">
            <li className="nav-late">
              <a
                href={site.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={`${link} font-bold`}
              >
                <LinkedInIcon />
                {/* Icon only on the very smallest phones, so everything fits. */}
                <span className="underline-swipe max-[359px]:sr-only">LinkedIn</span>
              </a>
            </li>
            {/* On phones, Contact and the section links live in the menu. */}
            <li className="nav-late hidden md:block">
              <a href={`#${contents.contact.id}`} className={link}>
                <span className="underline-swipe">{contents.contact.label}</span>
              </a>
            </li>
            <li>
              <Link href="/resume" className={link}>
                <span className="underline-swipe">Resume</span>
              </Link>
            </li>
            <li className="md:hidden">
              <MobileMenu />
            </li>
          </ul>
        </nav>
      </Container>
      <span aria-hidden="true" className="scroll-progress absolute inset-x-0 -bottom-px h-[3px] bg-marker" />
      <NavReveal />
    </header>
  );
}
