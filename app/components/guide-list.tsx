import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { getUseCase, type UseCaseDetail } from "@/content/use-cases";

type Guides = NonNullable<UseCaseDetail["guides"]>;

/**
 * "Which guide should you read?" on a pillar use case: each sibling page with
 * one "Read this if ..." sentence. An unknown slug fails the build. Renders
 * nothing when a page has none.
 */
export default function GuideList({
  guides,
  from,
}: {
  guides?: Guides;
  from: string;
}) {
  if (!guides) return null;
  const items = guides.items.map((g) => {
    const useCase = getUseCase(g.slug);
    if (!useCase) throw new Error(`Unknown guide "${g.slug}" on "${from}"`);
    return { ...g, title: useCase.title };
  });
  return (
    <section className="block" aria-labelledby="uc-guides-title">
      <div className="wrap">
        <h2 id="uc-guides-title" className="block-title-sm" data-reveal>
          {guides.heading}
        </h2>
        <ul className="nf-links uc-guides">
          {items.map((g) => (
            <li key={g.slug} data-reveal>
              <Link href={`/use-cases/${g.slug}`} className="nf-link">
                <span>
                  <span className="nf-link-label">{g.title}</span>
                  <span className="nf-link-text">{g.readIf}</span>
                </span>
                <ArrowRight size={20} weight="bold" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
