import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Cpu,
  GraduationCap,
  Hammer,
  HeartHandshake,
  Mail,
  TrendingUp,
} from "lucide-react";

import { MediaFrame } from "@/components/editorial/media-frame";
import { Reveal } from "@/components/editorial/reveal";
import { SectionHeader } from "@/components/editorial/section-header";
import { Button } from "@/components/ui/button";
import { siteAssets } from "@/lib/site-assets";

const contactEmail = "info@prokagno.co.in";

function applyHref(role: string) {
  return `mailto:${contactEmail}?subject=${encodeURIComponent(`Careers — ${role}`)}`;
}

const cultureValues = [
  {
    title: "Own the whole thing",
    description:
      "You scope it, build it, and see it used. Ownership here is real, not a line in a job description.",
    Icon: Hammer,
  },
  {
    title: "Learn next to the work",
    description:
      "Training is part of the job. You will teach what you learn and learn what you teach.",
    Icon: GraduationCap,
  },
  {
    title: "Hardware and software",
    description:
      "Our work crosses the screen and the bench — sensors, drones, interfaces, and the systems that connect them.",
    Icon: Cpu,
  },
  {
    title: "An honest pace",
    description:
      "We plan for sustainable effort. Crunch is a failure of planning, not a badge of commitment.",
    Icon: HeartHandshake,
  },
];

const roleFamilies = [
  {
    title: "Engineering & product",
    description:
      "Design and ship web, mobile, and platform software for clients and for our own products.",
    skills: ["TypeScript", "React", "Node", "Product design"],
    Icon: Code2,
  },
  {
    title: "Hardware & embedded",
    description:
      "Prototype connected devices, aerial systems, and automation kits from schematic to field test.",
    skills: ["Embedded C", "IoT", "Drones", "CAD"],
    Icon: Cpu,
  },
  {
    title: "Learning & training",
    description:
      "Turn working knowledge into programs people can put to use the Monday after they finish.",
    skills: ["Curriculum", "Instruction", "Lab design", "Mentoring"],
    Icon: GraduationCap,
  },
  {
    title: "Growth & operations",
    description:
      "Find the people who need the work, and keep a small studio running calmly and well.",
    skills: ["Partnerships", "Content", "Operations", "Finance"],
    Icon: TrendingUp,
  },
];

const hiringSteps = [
  {
    title: "Introduction",
    meta: "30 minutes",
    description:
      "A conversation about your work, what you want to build, and whether the studio fits.",
  },
  {
    title: "Craft conversation",
    meta: "60 minutes",
    description:
      "Walk us through something you made. We care about decisions, trade-offs, and what you would change.",
  },
  {
    title: "Paid work sample",
    meta: "1–2 weeks",
    description:
      "A small, scoped piece of real work, paid at your rate. No take-home essays and no free labour.",
  },
  {
    title: "Offer & onboarding",
    meta: "1 week",
    description:
      "Terms in writing, a named mentor, and a first project with a clear outcome attached to it.",
  },
];

function CareersHero() {
  return (
    <section
      className="careers-hero"
      aria-label="Careers at KanProkaGno Innovation Private Limited"
    >
      <div className="site-container careers-hero__inner">
        <div className="careers-hero__copy">
          <p className="site-eyebrow">Careers · Join the bench</p>
          <h1 className="careers-hero__title">
            Build things that <em>leave the desk.</em>
          </h1>
          <p className="careers-hero__lead">
            We are a small team turning emerging technology into working products, practical
            training, and services people actually use. If you like seeing your work in the field,
            there is room here.
          </p>

          <div className="careers-hero__actions">
            <Button asChild size="lg">
              <a href="#role-families">
                Explore role families
                <ArrowRight aria-hidden="true" />
              </a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href={applyHref("Introduction")}>
                Send an introduction
                <ArrowUpRight aria-hidden="true" />
              </a>
            </Button>
          </div>
        </div>

        <div className="careers-hero__media">
          <MediaFrame
            src={siteAssets.team}
            alt="The team at KanProkaGno Innovation Private Limited collaborating in the studio"
            aspect="4 / 5"
            priority
            fallbackLabel="The studio"
          />
          <div className="site-board careers-hero__board">
            <p className="site-eyebrow">Work board</p>
            <dl>
              <div>
                <dt>Teams</dt>
                <dd>Four craft families</dd>
              </div>
              <div>
                <dt>Model</dt>
                <dd>Studio + field work</dd>
              </div>
              <div>
                <dt>Base</dt>
                <dd>Mangalagiri, Andhra Pradesh</dd>
              </div>
              <div>
                <dt>Applications</dt>
                <dd>Rolling, year-round</dd>
              </div>
            </dl>
            <p className="site-board__note">No vacancy countdown. If a family fits, write to us.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function CultureSection() {
  return (
    <section className="site-section careers-culture" id="culture">
      <div className="site-container">
        <div className="careers-culture__head">
          <SectionHeader
            eyebrow="How we work"
            title={
              <>
                Small teams, long <em>attention spans.</em>
              </>
            }
            description="We keep the group small enough that nobody can hide, and the work varied enough that nobody gets bored. The standard is simple: make it real, then make it better."
          />
          <p className="careers-culture__note">
            Five people today. Growing deliberately, not quickly.
          </p>
        </div>

        <div className="careers-culture__grid">
          {cultureValues.map((value, index) => (
            <Reveal key={value.title} delay={index * 70}>
              <article className="careers-value">
                <span className="careers-value__icon" aria-hidden="true">
                  <value.Icon size={18} />
                </span>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function RoleFamiliesSection() {
  return (
    <section className="site-section careers-roles" id="role-families">
      <div className="site-container">
        <div className="careers-roles__head">
          <SectionHeader
            eyebrow="Role families"
            title={
              <>
                Where you might <em>fit.</em>
              </>
            }
            description="We hire by craft family rather than by keyword. Tell us the family that matches your work, and show us something you have made."
          />
          <p className="careers-roles__note">
            Applications are rolling. A role does not have to be posted for a good conversation to
            start.
          </p>
        </div>

        <div className="careers-role-grid">
          {roleFamilies.map((role, index) => (
            <Reveal key={role.title} delay={index * 60}>
              <article className="careers-role">
                <div className="careers-role__top">
                  <span className="careers-role__index" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="careers-role__icon" aria-hidden="true">
                    <role.Icon size={18} />
                  </span>
                </div>
                <h3>{role.title}</h3>
                <p>{role.description}</p>
                <ul className="careers-role__skills" aria-label={`${role.title} skills`}>
                  {role.skills.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
                <a className="careers-role__link" href={applyHref(role.title)}>
                  Introduce yourself
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function InternshipSection() {
  return (
    <section className="site-section careers-internships" id="internships">
      <div className="site-container careers-internships__inner">
        <SectionHeader
          eyebrow="Internships"
          title={
            <>
              Learn on live <em>hardware.</em>
            </>
          }
          description="Three internship tracks run alongside the studio: PCB Design, IoT & Robotics, and AIoT. You get a named mentor, real boards, and a bench task instead of a take-home essay."
        />

        <div className="site-board careers-internships__board">
          <p className="site-eyebrow">Open tracks</p>
          <ul className="careers-internships__tracks">
            <li>PCB Design</li>
            <li>IoT &amp; Robotics</li>
            <li>AIoT</li>
          </ul>
          <p className="careers-internships__note">
            Apply with your resume in one form. Applications are reviewed on a rolling basis.
          </p>
          <Button asChild size="lg">
            <Link to="/internships">
              Apply for an internship
              <ArrowRight aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

function HiringProcessSection() {
  return (
    <section className="site-section careers-process" aria-label="Hiring process">
      <div className="site-container">
        <SectionHeader
          eyebrow="Hiring process"
          title={
            <>
              Four conversations, <em>no theatre.</em>
            </>
          }
          description="A short, transparent process that respects your time and pays you for the work we ask you to do."
        />

        <ol className="careers-process__grid">
          {hiringSteps.map((step, index) => (
            <li className="careers-step" key={step.title}>
              <div className="careers-step__top">
                <span className="careers-step__index" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="careers-step__meta">{step.meta}</span>
              </div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function CareersCta() {
  return (
    <section className="careers-cta" aria-label="Contact the team about careers">
      <div className="site-container careers-cta__inner">
        <div>
          <p className="site-eyebrow">Always open</p>
          <h2>
            No perfect role? <em>Write anyway.</em>
          </h2>
          <p>
            Tell us what you are good at and what you want to get better at. A thoughtful note goes
            further here than a polished résumé.
          </p>
        </div>
        <div className="careers-cta__actions">
          <Button asChild variant="glass" size="lg">
            <a href={applyHref("General introduction")}>
              <Mail aria-hidden="true" />
              Send an introduction
            </a>
          </Button>
          <Button asChild variant="footer" size="lg">
            <Link to="/about">Meet the team</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

export function CareersPage() {
  return (
    <>
      <CareersHero />
      <CultureSection />
      <RoleFamiliesSection />
      <InternshipSection />
      <HiringProcessSection />
      <CareersCta />
    </>
  );
}
