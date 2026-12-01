import { useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { ButtonLink } from "../components/ui/Button";
import { PageHero, Section, SectionHeading, MediaPending } from "../components/ui/Page";
import { findAdventure } from "../data/content";
import { COMMUNITY_HREF } from "../data/site";
import { Seo } from "../components/Seo";
import NotFound from "./NotFound";

// One in-person adventure: /explore/:adventure. Content comes from
// ADVENTURES in data/content.js. Empty sections show a short "coming soon"
// note until approved photos, clips and a verified summary are added.
export default function AdventureGallery() {
  const { adventure: id } = useParams();
  const adventure = findAdventure(id);
  if (!adventure) return <NotFound />;

  const { title, dateLabel, summary, photos, videos } = adventure;

  return (
    <>
      <Seo
        title={title}
        description={`${title}: a Discovery Haven in-person adventure.`}
        path={adventure.href}
      />

      <PageHero
        label={["In-person adventure", dateLabel].filter(Boolean).join(" · ")}
        title={title}
        aside={
          <div className="aspect-[4/3] overflow-hidden rounded-4xl">
            {adventure.cover ? (
              <img src={adventure.cover} alt="" className="h-full w-full object-cover" />
            ) : (
              <MediaPending title={title} tone="yellow" />
            )}
          </div>
        }
      />

      <Section tone="panel">
        <div className="mx-auto max-w-3xl">
          <SectionHeading title="The adventure" />
          <p className="font-body text-lead text-white/80">
            {summary || "The story of this adventure is coming soon."}
          </p>
        </div>
      </Section>

      <Section>
        <div className="mx-auto max-w-7xl">
          <SectionHeading title="Moments worth remembering" />
          {photos.length > 0 ? (
            <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {photos.map((p) => (
                <li key={p.src}>
                  <figure>
                    <img src={p.src} alt={p.alt} loading="lazy" className="aspect-[4/3] w-full rounded-3xl object-cover" />
                    {p.caption && (
                      <figcaption className="mt-2 font-body text-sm text-white/75">{p.caption}</figcaption>
                    )}
                  </figure>
                </li>
              ))}
            </ul>
          ) : (
            <p className="font-body text-lead text-white/75">Photos coming soon.</p>
          )}
        </div>
      </Section>

      {videos.length > 0 && (
        <Section tone="panel">
          <div className="mx-auto max-w-5xl">
            <SectionHeading title="See it in action" />
            <div className="grid gap-6 sm:grid-cols-2">
              {videos.map((v) => (
                <figure key={v.src}>
                  <video controls preload="metadata" className="w-full rounded-3xl bg-ink">
                    <source src={v.src} />
                    {v.captionsSrc && (
                      <track kind="captions" src={v.captionsSrc} srcLang="en" label="English" default />
                    )}
                  </video>
                  {v.caption && (
                    <figcaption className="mt-2 font-body text-sm text-white/75">{v.caption}</figcaption>
                  )}
                </figure>
              ))}
            </div>
          </div>
        </Section>
      )}

      <Section tone="yellow">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-5 text-center">
          <h2 className="font-cherry text-h2">Keep exploring</h2>
          <div className="flex flex-col gap-4 sm:flex-row">
            <ButtonLink to="/explore" variant="ink" size="lg">
              <ArrowLeft size={18} aria-hidden="true" /> Back to all experiences
            </ButtonLink>
            <ButtonLink to={COMMUNITY_HREF} variant="outline" size="lg" className="border-ink text-ink hover:bg-ink hover:text-white">
              Join the parent community
            </ButtonLink>
          </div>
        </div>
      </Section>
    </>
  );
}
