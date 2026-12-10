import { useSuspenseQuery } from "@tanstack/react-query";
import { ArrowRight, BookOpen, Clock3, UsersRound } from "lucide-react";
import { Link } from "@tanstack/react-router";

import { SmartImage } from "@/components/editorial/smart-image";
import { Button } from "@/components/ui/button";
import { courseProgramsQueryOptions } from "@/lib/content.queries";
import { trainingHighlights } from "@/lib/company-content";
import { siteAssets } from "@/lib/site-assets";
import type { CourseProgram } from "@/lib/content-types";

type ProgramMode = "training" | "courses";

function ProgramDetailsLink({ mode, id }: { mode: ProgramMode; id: string }) {
  if (mode === "training") {
    return <Link to="/training/$id" params={{ id }}>View details <ArrowRight aria-hidden="true" /></Link>;
  }
  return <Link to="/courses/$id" params={{ id }}>View details <ArrowRight aria-hidden="true" /></Link>;
}

function DatabaseProgramCard({ program, mode }: { program: CourseProgram; mode: ProgramMode }) {
  return (
    <article className="site-card flex flex-col">
      <div className="site-image-frame h-56">
        <SmartImage
          src={program.image ?? siteAssets.iotTraining}
          alt={program.title}
          fallbackLabel={program.title}
          loading="lazy"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap gap-2 text-xs text-muted-foreground">
          {program.duration ? <span className="inline-flex items-center gap-1.5"><Clock3 size={14} aria-hidden="true" />{program.duration}</span> : null}
          {program.seatsAvailable !== null ? <span className="inline-flex items-center gap-1.5"><UsersRound size={14} aria-hidden="true" />{program.seatsAvailable} seats</span> : null}
        </div>
        <h2 className="mt-3 text-xl font-semibold">{program.title}</h2>
        {program.author || program.instructor ? <p className="mt-2 text-sm text-muted-foreground">By {program.author ?? program.instructor}</p> : null}
        <p className="mt-4 flex-1 leading-7 text-muted-foreground">
          {program.courseObjectives[0] ?? program.description ?? "Program details are being updated."}
        </p>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          {mode === "courses" && program.price !== null ? <p className="font-semibold">${program.price.toFixed(2)}</p> : <span />}
          <Button asChild variant="outline"><ProgramDetailsLink mode={mode} id={program.id} /></Button>
        </div>
      </div>
    </article>
  );
}

export function ProgramsPage({ mode }: { mode: ProgramMode }) {
  const { data: result } = useSuspenseQuery(courseProgramsQueryOptions);
  const heading = mode === "training" ? "Training programs" : "Our courses";
  const description = mode === "training"
    ? "Industry-relevant programs designed to help you build practical skills and succeed in a changing workplace."
    : "Explore practical courses designed to help you grow your technology skills.";

  return (
    <section className="site-section">
      <div className="site-container">
        <div className="site-section-heading">
          <p className="site-eyebrow">Learning &amp; development</p>
          <h1 className="mt-3 text-3xl font-semibold sm:text-4xl">{heading}</h1>
          <div className="site-rule" />
          <p className="mt-5 leading-7 text-muted-foreground">{description}</p>
        </div>

        {result.error ? <p className="mt-8 text-center text-sm text-destructive">{result.error}</p> : null}

        {result.data.length > 0 ? (
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {result.data.map((program) => <DatabaseProgramCard key={program.id} program={program} mode={mode} />)}
          </div>
        ) : result.error ? null : (
          <div className="mt-12">
            <div className="mb-6 flex items-center gap-3 border-b border-border pb-4">
              <BookOpen className="text-brand-green" size={21} aria-hidden="true" />
              <h2 className="text-xl font-semibold">Featured learning tracks</h2>
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              {trainingHighlights.map((item) => (
                <article className="site-card grid overflow-hidden sm:grid-cols-[13rem_1fr]" key={item.id}>
                  <div className="site-image-frame min-h-48 sm:min-h-full">
                    <img src={item.image} alt={item.imageAlt} loading="lazy" />
                  </div>
                  <div className="flex flex-col p-5">
                    <p className="site-eyebrow">{item.subtitle}</p>
                    <h3 className="mt-2 text-lg font-semibold">{item.title}</h3>
                    <p className="mt-3 flex-1 text-sm leading-6 text-muted-foreground">{item.description}</p>
                    <Button asChild variant="link" className="mt-3 justify-start px-0">
                      <Link to="/" hash="contact">Ask about this track <ArrowRight aria-hidden="true" /></Link>
                    </Button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}