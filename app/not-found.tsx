import type { Metadata } from "next";
import Link from "next/link";
import { ArrowIcon, LogoMark } from "@/components/icons";
import { BRAND, PAGE_DESCRIPTION } from "@/lib/site";

export const metadata: Metadata = {
  title: `Page not found — ${BRAND}`,
  description: PAGE_DESCRIPTION,
};

export default function NotFound() {
  return (
    <>
      <header className="site-header">
        <div className="page header-inner">
          <Link className="brand" href="/" aria-label={`${BRAND} — home`}>
            <LogoMark />
            <span className="wordmark">{BRAND}</span>
          </Link>
        </div>
      </header>
      <main className="page" id="main">
        <section className="section reading">
          <h1 className="section-title">That page isn&rsquo;t here</h1>
          <p className="section-intro">
            This is a one-page site, so there&rsquo;s only one place to be —
            the offer page.
          </p>
          <p className="section-body">
            <Link className="cta cta--filled" href="/">
              See the offer
              <ArrowIcon />
            </Link>
          </p>
        </section>
      </main>
    </>
  );
}
