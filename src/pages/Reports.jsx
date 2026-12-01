import { Link } from "react-router-dom";
import { FileText, Download, ArrowLeft } from "lucide-react";
import { ButtonLink } from "../components/ui/Button";
import { PageHero, Section } from "../components/ui/Page";
import { motion, stagger, scaleIn, useViewport } from "../components/ui/Motion";
import { REPORTS, BRAND, BOOK_A_CALL } from "../data/content";
import { useFileSize } from "../hooks/useFileSize";
import { Seo } from "../components/Seo";

function formatDate(isoDate) {
  return new Date(`${isoDate}T00:00:00`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function ReportCard({ report }) {
  const size = useFileSize(report.file);
  return (
    <motion.article
      variants={scaleIn}
      className="flex flex-col gap-6 rounded-4xl border border-white/10 bg-panel p-7 sm:flex-row sm:items-start sm:p-8"
    >
      <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-yellow text-ink">
        <FileText size={26} aria-hidden="true" />
      </span>
      <div className="flex-1">
        <h3 className="mb-3 font-cherry text-h3">{report.title}</h3>
        <dl className="mb-4 grid gap-x-8 gap-y-1 font-body text-sm sm:grid-cols-2">
          <div>
            <dt className="inline font-bold text-white/65">Reporting period: </dt>
            <dd className="inline font-bold">{report.period}</dd>
          </div>
          {report.published && (
            <div>
              <dt className="inline font-bold text-white/65">Published: </dt>
              <dd className="inline font-bold">{formatDate(report.published)}</dd>
            </div>
          )}
        </dl>
        <p className="mb-6 font-body leading-relaxed text-white/80">{report.description}</p>
        {report.file ? (
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={report.file}
              download={report.downloadName}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full border-2 border-ink bg-yellow px-6 py-3 font-body font-extrabold text-ink shadow-press transition-[transform,box-shadow] duration-150 hover:-translate-y-px active:translate-y-1 active:shadow-none"
            >
              <Download size={18} aria-hidden="true" /> Download report
            </a>
            <span className="font-body text-sm font-semibold text-white/70">
              PDF{size ? `, ${size}` : ""}
            </span>
          </div>
        ) : (
          <span className="inline-block rounded-full bg-white/10 px-4 py-2 font-body text-sm font-extrabold">
            Coming soon
          </span>
        )}
      </div>
    </motion.article>
  );
}

export default function Reports() {
  const reports = [...REPORTS].sort((a, b) =>
    (b.published || "").localeCompare(a.published || ""),
  );

  return (
    <>
      <Seo
        title="Reports"
        description="Read available Discovery Haven reports and reflections on our programmes."
        path="/impact/reports"
      />

      <PageHero
        label="Reports"
        title="Our learning, in writing."
        intro="Read available Discovery Haven reports and reflections on our programmes."
      >
        <Link
          to="/impact"
          className="inline-flex min-h-[44px] items-center gap-2 font-body font-bold text-yellow hover:underline"
        >
          <ArrowLeft size={16} aria-hidden="true" /> Back to Impact
        </Link>
      </PageHero>

      <Section>
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-8 font-cherry text-h2">Available reports</h2>
          <motion.div
            className="flex flex-col gap-5"
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={useViewport}
          >
            {reports.map((r) => (
              <ReportCard key={r.title} report={r} />
            ))}
          </motion.div>
          <h2 className="mb-3 mt-16 font-cherry text-h3">Coming next</h2>
          <p className="font-body text-lead text-white/80">
            New reports will be added here when they are ready.
          </p>
        </div>
      </Section>

      <Section tone="yellow" className="text-center">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-5 font-cherry text-h2">Want to discuss the work?</h2>
          <p className="mx-auto mb-9 max-w-prose font-body text-lead text-ink/85">
            Contact us about the programme approach, available evidence or
            collaboration.
          </p>
          <div className="flex flex-col justify-center gap-4 sm:flex-row">
            <ButtonLink to={`mailto:${BRAND.email}`} variant="ink" size="lg">
              Email us
            </ButtonLink>
            <ButtonLink to={BOOK_A_CALL.href} variant="outline" size="lg" className="border-ink text-ink hover:bg-ink hover:text-white">
              Book a call
            </ButtonLink>
          </div>
        </div>
      </Section>
    </>
  );
}
