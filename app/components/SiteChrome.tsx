import Link from "next/link";
import type { ComponentProps } from "react";
import { FaGithub } from "react-icons/fa6";
import { FiExternalLink } from "react-icons/fi";
import ThemeToggle from "./ThemeToggle";

// The Worker serves / directly. Client-side App Router requests for / return a 404.
export function HomeLink({ section, ...props }: Omit<ComponentProps<"a">, "href"> & {
  section?: "revide" | "editor" | "install";
}) {
  return <a href={section ? `/#${section}` : "/"} {...props} />;
}

export function SiteNav({ section }: { section?: { label: string; href: string } }) {
  return <nav className="site-nav">
    <div className="brand-lockup">
      <HomeLink className="brand" aria-label="Red home">red<span className="brand-caret" aria-hidden="true" /></HomeLink>
      {section ? <>
        <span className="brand-divider" aria-hidden="true" />
        <Link className="brand-section" href={section.href}>{section.label}</Link>
      </> : null}
    </div>
    <div className="nav-links">
      <HomeLink className="nav-section" section="revide">Revide</HomeLink>
      <HomeLink className="nav-section" section="editor">Editor</HomeLink>
      <HomeLink className="nav-install" section="install">Install</HomeLink>
      <Link href="/docs">Docs</Link>
      <Link href="/releases">Releases</Link>
      <ThemeToggle />
      <a className="github-button" href="https://github.com/codersauce/red" target="_blank" rel="noreferrer">
        <FaGithub className="button-icon github-icon" aria-hidden="true" /> GitHub
      </a>
    </div>
  </nav>;
}

export function SiteFooter() {
  return <footer className="site-footer page-shell">
    <div><span className="footer-brand">getred.dev</span><span>MIT licensed · built in Rust</span></div>
    <div>
      <a href="https://github.com/codersauce/red" target="_blank" rel="noreferrer">
        <FaGithub className="inline-icon github-icon" aria-hidden="true" /> GitHub
      </a>
      <a href="https://discord.gg/5PWvAUNRHU" target="_blank" rel="noreferrer">
        Discord <FiExternalLink className="inline-icon external-link-icon" aria-hidden="true" />
      </a>
      <Link href="/docs">Docs</Link>
      <Link href="/releases">Releases</Link>
      <a href="/llms.txt" type="text/markdown">For agents: llms.txt</a>
    </div>
  </footer>;
}
