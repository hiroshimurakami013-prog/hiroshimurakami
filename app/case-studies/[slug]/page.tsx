import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle, Info, Quotes } from "@phosphor-icons/react/dist/ssr";
import { CASE_STUDIES, getCaseStudy, type CaseStudy } from "@/content/case-studies";
import { getService } from "@/content/services";
import { breadcrumbJsonLd } from "@/lib/schema";
import { absoluteUrl, pageMetadata } from "@/lib/site";
import Breadcrumbs, { type Crumb } from "../../components/breadcrumbs";
import ContactBlock from "../../components/contact-block";
import { ClosingCta } from "../../components/cta";
import JsonLd from "../../components/json-ld";
import RevealObserver from "../../components/reveal-observer";
import SiteFooter from "../../components/site-footer";
import SiteHeader from "../../components/site-header";
import { order } from "../../components/words";

// A client case study (content/case-studies.ts). A draft (published: false)
// is never linked, listed or in lib/routes.ts, answers 404 in a production
// build and is noindex in `npm run dev`, where it can be previewed. Only a
// published entry, which assertPublishable() has checked, is public.

const IS_PRODUCTION = process.env.NODE_ENV === "production";

// Cache Components needs at least one param, so drafts are listed too. In a
// production build a draft prerenders as the 404 page.
export function generateStaticParams() {
  return CASE_STUDIES.map((c) => ({ slug: c.slug }));
}

/** A case study the public may see, or undefined. */
function visible(slug: string): CaseStudy | undefined {
  const study = getCaseStudy(slug);
  if (!study) return undefined;
  if (!study.published && IS_PRODUCTION) return undefined;
  return study;
}

const NOINDEX: Metadata["robots"] = {
  index: false,
  follow: false,
  noarchive: true,
  googleBot: { index: false, follow: false, noarchive: true },
};

export async function generateMetadata({
  params,
}: PageProps<"/case-studies/[slug]">): Promise<Metadata> {
  const study = visible((await params).slug);
  if (!study) return { robots: NOINDEX };
  const meta = pageMetadata({
    title: study.seoTitle,
    description: study.seoDescription,
    path: `/case-studies/${study.slug}`,
  });
  // A draft is never indexable, whatever INDEXABLE says.
  return study.published ? meta : { ...meta, robots: NOINDEX };
}

export default async function CaseStudyPage({
  params,
}: PageProps<"/case-studies/[slug]">) {
  const study = visible((await params).slug);
  if (!study) notFound();

  const service = getService(study.service);
  const path = `/case-studies/${study.slug}`;
  const crumbs: Crumb[] = [
    { name: "Home", path: "/" },
    { name: study.title, path },
  ];
  const { result, quote } = study;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebPage",
              url: absoluteUrl(path),
              name: study.title,
              description: study.seoDescription,
              inLanguage: "en-US",
            },
            breadcrumbJsonLd(crumbs),
          ],
        }}
      />

      <a href="#main" className="skip-link">
        Skip to content
      </a>

      <SiteHeader />

      <main id="main" tabIndex={-1}>
        <section className="page-hero" aria-labelledby="page-title">
          <div className="legal-glow" aria-hidden="true" />
          <div className="wrap">
            <Breadcrumbs items={crumbs} />
            {!study.published ? (
              <p className="uc-disclaimer uc-notice">
                <Info size={18} weight="light" aria-hidden="true" />
                <strong>
                  Draft preview, not published. This page is noindex and returns
                  404 in a production build. Every field below is a placeholder
                  until the client approves the text and the result.
                </strong>
              </p>
            ) : null}
            <p className="uc-meta uc-hero-meta">
              <span className="case-label">Case study</span>
              {service ? (
                <Link href={`/services/${service.slug}`} className="text-link">
                  {service.name}
                </Link>
              ) : null}
            </p>
            <h1 id="page-title" className="display page-title uc-page-title">
              {study.title}
              <span className="dot">.</span>
            </h1>
            <p className="lead mt-8 max-w-[58ch]">{study.summary}</p>
          </div>
        </section>

        <section className="block" aria-labelledby="client-title">
          <div className="wrap split">
            <div data-reveal>
              <h2 id="client-title" className="block-title-sm">
                The client
              </h2>
              <p className="lead mt-6 max-w-[44ch]">{study.clientType}</p>
            </div>
            <div data-reveal style={order(1)}>
              <h2 className="block-title-sm">The problem</h2>
              <div className="prose mt-7">
                {study.problem.map((p) => (
                  <p key={p.slice(0, 40)}>{p}</p>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="block" aria-labelledby="built-title">
          <div className="wrap">
            <h2 id="built-title" className="block-title" data-reveal>
              What was built
            </h2>
            <ul className="check-list mt-8 max-w-[70ch]">
              {study.built.map((b) => (
                <li key={b.slice(0, 40)} data-reveal>
                  <CheckCircle size={18} weight="fill" aria-hidden="true" />
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="block" aria-labelledby="result-title">
          <div className="wrap">
            <h2 id="result-title" className="block-title" data-reveal>
              The measured result
            </h2>
            <div className="example-panel" data-reveal>
              <div>
                <h3>{result.metric}</h3>
                <dl className="example-facts">
                  <div>
                    <dt>Before</dt>
                    <dd>{result.before}</dd>
                  </div>
                  <div>
                    <dt>After</dt>
                    <dd>{result.after}</dd>
                  </div>
                </dl>
              </div>
              <div>
                <h3>How it was measured</h3>
                <dl className="example-facts">
                  <div>
                    <dt>Period and method</dt>
                    <dd>{result.period}</dd>
                  </div>
                  <div>
                    <dt>Source</dt>
                    <dd>{result.source}</dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </section>

        {quote ? (
          <section className="block" aria-labelledby="quote-title">
            <div className="wrap">
              <h2 id="quote-title" className="block-title-sm" data-reveal>
                In the client&apos;s words
              </h2>
              <figure className="note mt-7 max-w-[62rem]" data-reveal>
                <blockquote>
                  <p>
                    <Quotes size={22} weight="light" aria-hidden="true" />{" "}
                    {quote.text}
                  </p>
                </blockquote>
                <figcaption className="muted mt-4">{quote.attribution}</figcaption>
              </figure>
            </div>
          </section>
        ) : null}

        <ClosingCta
          title="Could this work for your business?"
          text="Book a free AI audit. We look at how the same kind of work is handled in your business today, and whether AI would help, with a person in charge of what matters. No obligation."
          actions={<ContactBlock />}
        />
      </main>

      <SiteFooter />

      <RevealObserver />
    </>
  );
}
