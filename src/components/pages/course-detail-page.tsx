import { useState } from "react";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ArrowLeft, ArrowRight, CheckCircle2, Clock3, UsersRound } from "lucide-react";
import { Link } from "@tanstack/react-router";

import { SmartImage } from "@/components/editorial/smart-image";
import { Button } from "@/components/ui/button";
import { courseProgramQueryOptions } from "@/lib/content.queries";
import { siteAssets } from "@/lib/site-assets";

type ProgramMode = "training" | "courses";
type ProgramTab = "objectives" | "outcomes" | "syllabus" | "guidelines" | "optional";

export function CourseDetailPage({ sourceId, mode }: { sourceId: string; mode: ProgramMode }) {
  const { data: result } = useSuspenseQuery(courseProgramQueryOptions(sourceId));
  const [activeTab, setActiveTab] = useState<ProgramTab>("objectives");
  const program = result.data;
  const backPath = mode === "training" ? "/training" : "/courses";

  if (!program) {
    return (
      <section className="site-container site-section text-center">
        <p className="site-eyebrow">Program details</p>
        <h1 className="mt-3 text-3xl font-semibold">{result.error ?? "Program not found"}</h1>
        <Button asChild variant="outline" className="mt-6">
          {mode === "training" ? <Link to="/training"><ArrowLeft aria-hidden="true" /> Back to programs</Link> : <Link to="/courses"><ArrowLeft aria-hidden="true" /> Back to courses</Link>}
        </Button>
      </section>
    );
  }

  const tabs: { id: ProgramTab; label: string }[] = [
    { id: "objectives", label: "Objectives" },
    { id: "outcomes", label: "Outcomes" },
    { id: "syllabus", label: "Syllabus" },
    { id: "guidelines", label: "Guidelines" },
  ];
  if (program.optionalContent) tabs.push({ id: "optional", label: program.optionalContent.title ?? "Optional" });

  return (
    <section className="site-container site-section">
      <div className="mb-8">
        {mode === "training" ? (
          <Link to="/training" className="inline-flex items-center gap-2 text-sm font-medium text-brand-green hover:underline"><ArrowLeft size={16} aria-hidden="true" /> All training programs</Link>
        ) : (
          <Link to="/courses" className="inline-flex items-center gap-2 text-sm font-medium text-brand-green hover:underline"><ArrowLeft size={16} aria-hidden="true" /> All courses</Link>
        )}
      </div>

      <div className="grid gap-8 lg:grid-cols-[minmax(17rem,0.8fr)_minmax(0,1.4fr)]">
        <aside>
          <div className="site-card">
            <div className="site-image-frame aspect-[4/3]">
              <SmartImage
                src={program.image ?? siteAssets.iotTraining}
                alt={program.title}
                fallbackLabel={program.title}
              />
            </div>
            <div className="p-6">
              <p className="site-eyebrow">{mode === "training" ? "Training program" : "Course details"}</p>
              <h1 className="mt-2 text-2xl font-semibold">{program.title}</h1>
              {program.author || program.instructor ? <p className="mt-2 text-sm text-muted-foreground">By {program.author ?? program.instructor}</p> : null}
              <div className="mt-5 flex flex-wrap gap-2 text-xs">
                {program.duration ? <span className="inline-flex items-center gap-1.5 rounded-sm bg-secondary px-2 py-1 text-secondary-foreground"><Clock3 size={13} aria-hidden="true" />{program.duration}</span> : null}
                {program.seatsAvailable !== null ? <span className="inline-flex items-center gap-1.5 rounded-sm bg-secondary px-2 py-1 text-secondary-foreground"><UsersRound size={13} aria-hidden="true" />{program.seatsAvailable} seats</span> : null}
                {program.timeToRead ? <span className="rounded-sm bg-muted px-2 py-1 text-muted-foreground">{program.timeToRead} min read</span> : null}
              </div>
              {mode === "courses" && program.price !== null ? <p className="mt-5 text-xl font-semibold">${program.price.toFixed(2)}</p> : null}
              <Button asChild className="mt-6 w-full">
                <Link to="/" hash="contact">Ask about enrollment <ArrowRight aria-hidden="true" /></Link>
              </Button>
            </div>
          </div>
        </aside>

        <div className="site-card">
          <div className="flex flex-wrap gap-1 border-b border-border p-2" role="tablist" aria-label="Program information">
            {tabs.map((tab) => (
              <Button
                key={tab.id}
                variant={activeTab === tab.id ? "default" : "ghost"}
                size="sm"
                role="tab"
                aria-selected={activeTab === tab.id}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </Button>
            ))}
          </div>
          <div className="p-5 sm:p-7" role="tabpanel">
            {activeTab === "objectives" ? (
              <>
                <h2 className="text-xl font-semibold">Course objectives</h2>
                {program.courseObjectives.length > 0 ? (
                  <ul className="mt-5 space-y-3">
                    {program.courseObjectives.map((objective) => <li className="flex gap-3 leading-7" key={objective}><CheckCircle2 className="mt-1 shrink-0 text-brand-green" size={18} aria-hidden="true" />{objective}</li>)}
                  </ul>
                ) : <p className="mt-4 text-muted-foreground">Program details are being updated.</p>}
              </>
            ) : null}
            {activeTab === "outcomes" ? (
              <>
                <h2 className="text-xl font-semibold">Course outcomes</h2>
                {program.courseOutcomes.length > 0 ? (
                  <ul className="mt-5 space-y-3">
                    {program.courseOutcomes.map((outcome) => <li className="flex gap-3 leading-7" key={outcome}><CheckCircle2 className="mt-1 shrink-0 text-brand-green" size={18} aria-hidden="true" />{outcome}</li>)}
                  </ul>
                ) : <p className="mt-4 text-muted-foreground">Program outcomes are being updated.</p>}
              </>
            ) : null}
            {activeTab === "syllabus" ? (
              <>
                <h2 className="text-xl font-semibold">Course syllabus</h2>
                {program.courseSyllabus.length > 0 ? (
                  <div className="mt-5 space-y-6">
                    {program.courseSyllabus.map((unit) => (
                      <section className="border-l-2 border-brand-orange pl-4" key={`${unit.unit}-${unit.title}`}>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h3 className="font-semibold">Unit {unit.unit}: {unit.title}</h3>
                          {unit.duration ? <span className="text-sm text-muted-foreground">{unit.duration}</span> : null}
                        </div>
                        <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                          {unit.topics.map((topic) => <li key={topic}>• {topic}</li>)}
                        </ul>
                      </section>
                    ))}
                  </div>
                ) : <p className="mt-4 text-muted-foreground">The syllabus is being updated.</p>}
              </>
            ) : null}
            {activeTab === "guidelines" ? (
              <>
                <h2 className="text-xl font-semibold">Guidelines</h2>
                {program.guidelines ? (
                  <div className="mt-5 grid gap-6 sm:grid-cols-2">
                    <section>
                      <h3 className="font-semibold text-brand-green">Do’s</h3>
                      <ul className="mt-3 space-y-2 text-sm leading-6 text-muted-foreground">{program.guidelines.dos.map((item) => <li key={item}>{item}</li>)}</ul>
                    </section>
                    <section>
                      <h3 className="font-semibold text-destructive">Don’ts</h3>
                      <ul className="mt-3 space-y-2 text-sm leading-6 text-muted-foreground">{program.guidelines.donts.map((item) => <li key={item}>{item}</li>)}</ul>
                    </section>
                  </div>
                ) : <p className="mt-4 text-muted-foreground">Guidelines are being updated.</p>}
              </>
            ) : null}
            {activeTab === "optional" ? (
              <>
                <h2 className="text-xl font-semibold">{program.optionalContent?.title ?? "Optional content"}</h2>
                {program.optionalContent?.topics.length ? (
                  <ul className="mt-5 space-y-3">{program.optionalContent.topics.map((topic) => <li className="flex gap-3 leading-7" key={topic}><CheckCircle2 className="mt-1 shrink-0 text-brand-green" size={18} aria-hidden="true" />{topic}</li>)}</ul>
                ) : <p className="mt-4 text-muted-foreground">Optional material is being updated.</p>}
              </>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}