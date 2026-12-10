import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  CheckCircle,
  Info,
  LockSimple,
  MagnifyingGlass,
  UserCheck,
} from "@phosphor-icons/react/dist/ssr";
import { imageForUseCase } from "@/content/images";
import { getLocation } from "@/content/locations";
import { postsForPage } from "@/content/posts";
import { getService } from "@/content/services";
import { USE_CASES, getUseCase, siblingUseCase } from "@/content/use-cases";
import { scenarioJsonLd } from "@/lib/schema";
import { pageMetadata } from "@/lib/site";
import AreaBand from "../../components/area-band";
import Breadcrumbs, { type Crumb } from "../../components/breadcrumbs";
import ContactBlock from "../../components/contact-block";
import { ClosingCta, PrimaryCta } from "../../components/cta";
import FaqSection from "../../components/faq-section";
import GuideList from "../../components/guide-list";
import JsonLd from "../../components/json-ld";
import KeyFacts from "../../components/key-facts";
import LastUpdated from "../../components/last-updated";
import { FromTheBlog } from "../../components/post-list";
import RevealObserver from "../../components/reveal-observer";
import ScopeList from "../../components/scope-list";
import Scene, { HERO_SIZES } from "../../components/scene";
import SiteFooter from "../../components/site-footer";
import SiteHeader from "../../components/site-header";
import ToolPromo from "../../components/tool-promo";
import Words, { order } from "../../components/words";

export function generateStaticParams() {
  return USE_CASES.map((u) => ({ slug: u.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/use-cases/[slug]">): Promise<Metadata> {
  const useCase = getUseCase((await params).slug);
  if (!useCase) return {};
  return pageMetadata({
    title: useCase.detail.seoTitle,
    description: useCase.detail.seoDescription,
    path: `/use-cases/${useCase.slug}`,
  });
}

/** "A, B, C and D" */
const listOf = (names: string[]) =>
  names.length < 2
    ? names.join("")
    : `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;

export default async function UseCasePage({
  params,
}: PageProps<"/use-cases/[slug]">) {
  const useCase = getUseCase((await params).slug);
  if (!useCase) notFound();

  const { detail } = useCase;
  const service = getService(useCase.service);
  const related = getService(useCase.relatedService);
  if (!service || !related) notFound();
  const sibling = siblingUseCase(useCase);
  // A lead link must point at a real use case, or the build fails.
  const leadLink = detail.leadLink ? getUseCase(detail.leadLink.slug) : undefined;
  if (detail.leadLink && !leadLink) {
    throw new Error(`Unknown leadLink "${detail.leadLink.slug}" on "${useCase.slug}"`);
  }
  const places = useCase.locations
    .map((slug) => getLocation(slug))
    .filter((l) => l !== undefined);
  const cities = listOf(places.map((l) => l.name));
  const crumbs: Crumb[] = [
    { name: "Home", path: "/" },
    { name: "Use cases", path: "/use-cases" },
    { name: useCase.title, path: `/use-cases/${useCase.slug}` },
  ];

  const next = [
    {
      href: `/services/${service.slug}`,
      label: service.name,
      text: `The service behind this use case. ${service.summary}`,
    },
    {
      href: `/use-cases/${sibling.slug}`,
      label: sibling.title,
      text: `Another ${service.name} use case. ${sibling.summary}`,
    },
    {
      href: `/services/${related.slug}`,
      label: related.name,
      text: `A related service. ${related.summary}`,
    },
    ...(useCase.seeAlso ?? []).flatMap((slug) => {
      const u = getUseCase(slug);
      return u && u.slug !== sibling.slug
        ? [
            {
              href: `/use-cases/${u.slug}`,
              label: u.title,
              text: `A closely related use case. ${u.summary}`,
            },
          ]
        : [];
    }),
    ...(detail.readNext ?? []),
    {
      href: "/use-cases",
      label: "All use cases",
      text: "Every scenario, grouped by service.",
    },
  ];
  // The calculator fits the accounting scenarios and the accounting firm one.
  const showTool =
    useCase.service === "ai-accounting" ||
    useCase.relatedService === "ai-accounting";

  return (
    <>
      <JsonLd data={scenarioJsonLd(useCase, crumbs)} />

      <a href="#main" className="skip-link">
        Skip to content
      </a>

      <SiteHeader current="/use-cases" />

      <main id="main" tabIndex={-1}>
        <section className="page-hero" aria-labelledby="page-title">
          <div className="legal-glow" aria-hidden="true" />
          <div className="wrap">
            <Breadcrumbs items={crumbs} />
            <p className="uc-meta uc-hero-meta">
              <span className="case-label">Use case</span>
              <Link href={`/services/${service.slug}`} className="text-link">
                {service.name}
              </Link>
            </p>
            <h1 id="page-title" className="display page-title uc-page-title">
              {useCase.title.replace(/\?$/, "")}
              <span className="dot">{useCase.title.endsWith("?") ? "?" : "."}</span>
            </h1>
            <p className="lead mt-8 max-w-[58ch]">{detail.lead}</p>
            {detail.leadLink && leadLink ? (
              <p className="muted mt-5 max-w-[58ch]">
                {detail.leadLink.text}{" "}
                <Link
                  href={`/use-cases/${leadLink.slug}`}
                  className="text-link font-medium"
                >
                  {detail.leadLink.label}
                </Link>
                .
              </p>
            ) : null}
            <ScopeList scope={detail.scope} />
            {detail.notice ? (
              <p className="uc-disclaimer uc-notice">
                <Info size={18} weight="light" aria-hidden="true" />
                <strong>{detail.notice}</strong>
              </p>
            ) : null}
            <LastUpdated path={`/use-cases/${useCase.slug}`} />
            <p className="uc-disclaimer">
              <Info size={18} weight="light" aria-hidden="true" />
              <span>
                An illustrative scenario, not a client case study. It describes
                a common situation and how the system would handle it, with no
                client names and no promised results.
              </span>
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4">
              <PrimaryCta />
              <a href="#how-it-works" className="text-link font-medium">
                {detail.stepsHeading ?? "How the AI handles it"}
              </a>
            </div>
            <KeyFacts facts={detail.keyFacts} />
            <Scene
              image={imageForUseCase(useCase.slug)}
              sizes={HERO_SIZES}
              className="page-hero-media"
              hero
            />
          </div>
        </section>

        {/* Optional reading guide to the sibling pages, on a pillar page */}
        <GuideList guides={detail.guides} from={useCase.slug} />

        {/* The problem, and why the usual tools fall short */}
        <section className="block" aria-label="The problem">
          <div className="wrap split">
            <div data-reveal>
              <h2 className="block-title">The problem</h2>
              <div className="prose mt-7">
                {detail.problem.map((p) => (
                  <p key={p.slice(0, 40)}>{p}</p>
                ))}
              </div>
            </div>
            <div data-reveal style={order(1)}>
              <h2 className="block-title-sm">Why the usual tools fall short</h2>
              <div className="prose mt-7">
                {detail.usualTools.map((p) => (
                  <p key={p.slice(0, 40)}>{p}</p>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section
          id="how-it-works"
          className="block"
          aria-labelledby="how-it-works-title"
        >
          <div className="wrap">
            <h2
              id="how-it-works-title"
              className="h2 words max-w-[20ch]"
              data-reveal
            >
              <Words text={detail.stepsHeading ?? "How the AI solution works"} />
            </h2>
            <ol className="steps">
              {detail.steps.map((s, i) => (
                <li key={s.title} data-reveal style={order(i % 3)}>
                  <div>
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Optional list after the steps, such as common causes */}
        {detail.causes ? (
          <section className="block" aria-labelledby="causes-title">
            <div className="wrap">
              <h2 id="causes-title" className="h2 words max-w-[20ch]" data-reveal>
                <Words text={detail.causes.heading} />
              </h2>
              {detail.causes.intro ? (
                <p className="muted mt-6 max-w-[62ch]" data-reveal>
                  {detail.causes.intro}
                </p>
              ) : null}
              <ul className="check-list mt-8 max-w-[70ch]">
                {detail.causes.items.map((c) => (
                  <li key={c.title} data-reveal>
                    <MagnifyingGlass size={18} weight="bold" aria-hidden="true" />
                    <span>
                      <strong className="text-[var(--text)]">{c.title}.</strong>{" "}
                      {c.text}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ) : null}

        {/* What changes, and what is needed */}
        <section className="block" aria-label="What changes and what is needed">
          <div className="wrap split">
            <div data-reveal>
              <h2 className="block-title">What changes</h2>
              <ul className="check-list">
                {detail.outcomes.map((o) => (
                  <li key={o}>
                    <CheckCircle size={18} weight="fill" aria-hidden="true" />
                    {o}
                  </li>
                ))}
              </ul>
            </div>
            <div data-reveal style={order(1)}>
              <h2 className="block-title-sm">What is needed to start</h2>
              <ul className="check-list">
                {detail.requirements.map((r) => (
                  <li key={r}>
                    <CheckCircle size={18} weight="fill" aria-hidden="true" />
                    {r}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Worked example with assumed figures, when there is one */}
        {detail.example ? (
          <section className="block" aria-labelledby="example-title">
            <div className="wrap">
              <h2 id="example-title" className="h2 words max-w-[20ch]" data-reveal>
                <Words text={detail.example.title} />
              </h2>
              <p className="lead mt-6 max-w-[56ch]" data-reveal="blur">
                {detail.example.intro}
              </p>
              <div className="example-panel" data-reveal>
                <div>
                  <h3>Assumptions</h3>
                  <dl className="example-facts">
                    {detail.example.assumptions.map((a) => (
                      <div key={a.label}>
                        <dt>{a.label}</dt>
                        <dd>{a.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
                <div>
                  <h3>What happens</h3>
                  <ol className="example-steps">
                    {detail.example.steps.map((s) => (
                      <li key={s.slice(0, 40)}>{s}</li>
                    ))}
                  </ol>
                  <p className="example-result">{detail.example.result}</p>
                </div>
              </div>
            </div>
          </section>
        ) : null}

        {showTool ? <ToolPromo /> : null}

        {/* Safeguards, and where to read next */}
        <section className="block" aria-label="Safeguards and related pages">
          <div className="wrap split">
            <div data-reveal>
              <h2 className="block-title-sm">Human review and privacy</h2>
              <div className="mt-7">
                <div className="note">
                  <h3>
                    <UserCheck size={22} weight="light" aria-hidden="true" />
                    A person stays in the loop
                  </h3>
                  <p>{detail.humanInTheLoop}</p>
                </div>
                <div className="note">
                  <h3>
                    <LockSimple size={22} weight="light" aria-hidden="true" />
                    Your data
                  </h3>
                  <p>{detail.privacy}</p>
                </div>
              </div>
            </div>
            <div data-reveal style={order(1)}>
              <h2 className="block-title-sm">Keep reading</h2>
              <ul className="nf-links mt-7">
                {next.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="nf-link">
                      <span>
                        <span className="nf-link-label">{l.label}</span>
                        <span className="nf-link-text">{l.text}</span>
                      </span>
                      <ArrowRight size={20} weight="bold" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Posts about this use case's service, when there are any */}
        <FromTheBlog
          posts={postsForPage(`/use-cases/${useCase.slug}`, service.slug, 2)}
          text={`Recent posts on ${service.name} that bear on this scenario, with every source credited and my own opinion labelled.`}
        />

        {/* Los Angeles area */}
        <AreaBand
          title="Common across Los Angeles County"
          text={`This scenario comes up often for businesses in ${cities}. Audits, setup and check-ins happen online, so I work with teams anywhere in the county, and with clients worldwide.`}
          cities={places}
        />

        {detail.faqs ? (
          <FaqSection
            title="Questions about this use case"
            faqs={detail.faqs}
            className="block border-t-0"
          />
        ) : null}

        <ClosingCta
          title="Does this sound like your business?"
          text={`Book a free AI audit. We look at how this work is handled today and whether ${service.name} would help, with a person in charge of what matters. No obligation.`}
          actions={detail.contactBlock ? <ContactBlock /> : undefined}
        />
      </main>

      <SiteFooter />

      <RevealObserver />
    </>
  );
}
