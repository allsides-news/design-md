import { useState } from "react";
import type { LucideIcon } from "lucide-react";
import {
  AlertTriangle,
  Check,
  ChevronDown,
  Info,
  Newspaper,
  Share2,
} from "lucide-react";
import { BiasBadge, BiasRatingIcon } from "./BiasRatingIcon";
import { AllSidesLogo } from "./AllSidesLogo";
import { ComponentRow, Section, ShowcaseGrid, Subsection } from "./Section";
import { TextLink } from "./TextLink";

const UNSPLASH = {
  capitol:
    "https://images.unsplash.com/photo-1587897780216-5069db50f563?w=800&q=80&auto=format&fit=crop",
  newspaper:
    "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&q=80&auto=format&fit=crop",
  classroom:
    "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800&q=80&auto=format&fit=crop",
  debate:
    "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?w=800&q=80&auto=format&fit=crop",
  globe:
    "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80&auto=format&fit=crop",
};

export function DesignSystemShowcase() {
  const [openAccordion, setOpenAccordion] = useState<number | null>(0);
  const [selectedPlan, setSelectedPlan] = useState("classroom");

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-neutral-50 dark:bg-neutral-900">
        <div
          className="absolute inset-0 opacity-20 dark:opacity-10"
          style={{
            backgroundImage: `url(${UNSPLASH.capitol})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-screen-lg px-4 py-16 md:px-6 md:py-24">
          <p className="mb-3 text-sm font-semibold tracking-widest text-neutral-500 uppercase">
            Design system reference
          </p>
          <h1 className="mb-4 max-w-2xl text-3xl font-medium text-balance text-neutral-900 dark:text-neutral-50">
            AllSides digital product components
          </h1>
          <p className="mb-8 max-w-[680px] text-base text-neutral-700 dark:text-neutral-300">
            A living reference for building media literacy tools that help students
            compare sources, notice bias, and check credibility — without taking sides.
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              className="rounded bg-neutral-900 px-4 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-neutral-700 focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-neutral-900 dark:focus:outline-neutral-50"
            >
              Start lesson
            </button>
            <button
              type="button"
              className="rounded border border-neutral-300 bg-white px-4 py-2 text-sm font-medium text-neutral-900 transition-colors duration-150 hover:bg-neutral-100 focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-neutral-900 dark:border-neutral-600 dark:bg-neutral-800 dark:text-neutral-50 dark:hover:bg-neutral-700"
            >
              View guidelines
            </button>
          </div>
          <div className="mt-8 h-[3px] w-full max-w-md" style={{ background: "linear-gradient(90deg, #2E64A0, #96659E, #CB2127)" }} />
        </div>
      </section>

      <div className="mx-auto max-w-screen-lg px-4 md:px-6">
        {/* Typography */}
        <Section
          id="typography"
          title="Typography"
          description="Helvetica Neue for UI and headings. Georgia is reserved for original opinion and analysis headlines only."
        >
          <Subsection title="Type scale">
            <div className="space-y-6">
              <div>
                <p className="mb-1 text-sm text-neutral-500">Page title — text-3xl font-medium</p>
                <h1 className="text-3xl font-medium text-neutral-900 dark:text-neutral-50">
                  Compare how sources cover the same story
                </h1>
              </div>
              <div>
                <p className="mb-1 text-sm text-neutral-500">Section heading — text-2xl font-medium</p>
                <h2 className="text-2xl font-medium text-neutral-900 dark:text-neutral-50">
                  Media literacy for grades 7–12
                </h2>
              </div>
              <div>
                <p className="mb-1 text-sm text-neutral-500">Subsection — text-xl font-medium</p>
                <h3 className="text-xl font-medium text-neutral-900 dark:text-neutral-50">
                  Check credibility before you share
                </h3>
              </div>
              <div>
                <p className="mb-1 text-sm text-neutral-500">Card title — text-base font-semibold</p>
                <h4 className="text-base font-semibold text-neutral-900 dark:text-neutral-50">
                  Senate passes bipartisan infrastructure bill
                </h4>
              </div>
              <div>
                <p className="mb-1 text-sm text-neutral-500">Body — text-base font-normal</p>
                <p className="max-w-[680px] text-base text-neutral-700 dark:text-neutral-300">
                  Students read two articles on the same topic and note which details each
                  source emphasizes. The goal is to practice critical thinking, not pick a
                  winning side.
                </p>
              </div>
              <div>
                <p className="mb-1 text-sm text-neutral-500">Secondary — text-sm text-neutral-500</p>
                <p className="text-sm text-neutral-500">Updated Mar 12 · 8 min read · 3 sources</p>
              </div>
              <div>
                <p className="mb-1 text-sm text-neutral-500">Fine print — text-xs text-neutral-400</p>
                <p className="text-xs text-neutral-400">
                  Bias ratings reflect editorial lean, not factual accuracy.
                </p>
              </div>
            </div>
          </Subsection>

          <Subsection title="Opinion headline (Georgia only)">
            <h1
              className="max-w-[680px] text-3xl font-normal text-balance text-neutral-900 dark:text-neutral-50"
              style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}
            >
              Why balanced news coverage matters more than ever
            </h1>
            <p className="mt-2 text-sm text-neutral-500">
              Georgia is used only for original AllSides opinion and analysis headlines.
            </p>
          </Subsection>

          <Subsection title="Links">
            <div className="space-y-4">
              <p className="text-base text-neutral-700 dark:text-neutral-300">
                Read the full{" "}
                <TextLink href="#">lesson on source comparison</TextLink> or browse{" "}
                <a href="#" className="text-neutral-700 transition-colors duration-150 hover:text-neutral-900 hover:underline dark:text-neutral-300 dark:hover:text-neutral-50">
                  all assignments
                </a>
                .
              </p>
              <TextLink href="#" variant="arrow">
                Read full comparison
              </TextLink>
            </div>
          </Subsection>
        </Section>

        {/* Colors */}
        <Section
          id="colors"
          title="Colors"
          description="Bias colors communicate political lean. Neutral grays handle all UI chrome."
        >
          <Subsection title="Bias spectrum">
            <ShowcaseGrid>
              {[
                { name: "Left", var: "--color-left", hex: "#2E64A0" },
                { name: "Lean Left", var: "--color-lean-left", hex: "#9DC8EB" },
                { name: "Center", var: "--color-center", hex: "#9766A0" },
                { name: "Lean Right", var: "--color-lean-right", hex: "#CA9A98" },
                { name: "Right", var: "--color-right", hex: "#CA2127" },
                { name: "Not rated", var: "--color-not-rated", hex: "#4A4A4A" },
              ].map((c) => (
                <div key={c.name} className="border border-neutral-200 dark:border-neutral-700">
                  <div className="h-16" style={{ backgroundColor: `var(${c.var})` }} />
                  <div className="p-3">
                    <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-50">{c.name}</p>
                    <p className="text-xs text-neutral-500">{c.hex}</p>
                  </div>
                </div>
              ))}
            </ShowcaseGrid>
          </Subsection>

          <Subsection title="Accent colors">
            <div className="flex flex-wrap gap-4">
              {[
                { name: "Gold", var: "--color-gold" },
                { name: "Teal", var: "--color-teal" },
                { name: "Link", var: "--color-link" },
              ].map((c) => (
                <div key={c.name} className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded" style={{ backgroundColor: `var(${c.var})` }} />
                  <span className="text-sm text-neutral-700 dark:text-neutral-300">{c.name}</span>
                </div>
              ))}
            </div>
          </Subsection>

          <Subsection title="Spectrum gradient divider">
            <div className="spectrum-border max-w-md bg-white p-4 dark:bg-neutral-900">
              <p className="text-sm text-neutral-700 dark:text-neutral-300">
                Use gradient accents in contained ways — borders, dividers, small stripes.
              </p>
            </div>
          </Subsection>
        </Section>

        {/* Buttons */}
        <Section id="buttons" title="Buttons" description="Solid fills preferred. Bias colors only when semantically appropriate.">
          <ComponentRow label="Primary">
            <button
              type="button"
              className="rounded bg-neutral-900 px-4 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-neutral-700 focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-neutral-900"
            >
              Create assignment
            </button>
          </ComponentRow>
          <ComponentRow label="Secondary">
            <button
              type="button"
              className="rounded border border-neutral-300 bg-white px-4 py-2 text-sm font-medium text-neutral-900 transition-colors duration-150 hover:bg-neutral-100 focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-neutral-900 dark:border-neutral-600 dark:bg-neutral-800 dark:text-neutral-50 dark:hover:bg-neutral-700"
            >
              Save draft
            </button>
          </ComponentRow>
          <ComponentRow label="Disabled">
            <button
              type="button"
              disabled
              className="cursor-not-allowed rounded bg-neutral-200 px-4 py-2 text-sm font-medium text-neutral-400"
            >
              Submit
            </button>
          </ComponentRow>
          <ComponentRow label="Icon button">
            <button
              type="button"
              aria-label="Share article"
              className="rounded border border-neutral-300 bg-white px-3 py-2 text-neutral-700 transition-colors duration-150 hover:bg-neutral-100 focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-neutral-900 dark:border-neutral-600 dark:bg-neutral-800 dark:text-neutral-300"
            >
              <Share2 className="h-4 w-4" aria-hidden="true" strokeWidth={1.5} />
            </button>
          </ComponentRow>
          <ComponentRow label="Bias-colored (semantic)">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                className="rounded px-4 py-2 text-sm font-medium text-white transition-colors duration-150"
                style={{ backgroundColor: "var(--color-left)" }}
              >
                Filter: Left
              </button>
              <button
                type="button"
                className="rounded px-4 py-2 text-sm font-medium text-white transition-colors duration-150"
                style={{ backgroundColor: "var(--color-center)" }}
              >
                Filter: Center
              </button>
              <button
                type="button"
                className="rounded px-4 py-2 text-sm font-medium text-white transition-colors duration-150"
                style={{ backgroundColor: "var(--color-right)" }}
              >
                Filter: Right
              </button>
            </div>
          </ComponentRow>
          <ComponentRow label="Button group">
            <div className="inline-flex rounded border border-neutral-200 dark:border-neutral-700">
              {["All", "Left", "Center", "Right"].map((label, i) => (
                <button
                  key={label}
                  type="button"
                  className={`px-4 py-2 text-sm font-medium transition-colors duration-150 focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-neutral-900 ${
                    i === 0
                      ? "bg-neutral-900 text-white"
                      : "bg-white text-neutral-700 hover:bg-neutral-100 dark:bg-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-700"
                  } ${i > 0 ? "border-l border-neutral-200 dark:border-neutral-700" : ""}`}
                >
                  {label}
                </button>
              ))}
            </div>
          </ComponentRow>
        </Section>

        {/* Forms */}
        <Section id="forms" title="Form elements" description="Clear labels, visible focus states, and helpful error messages.">
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <Subsection title="Text fields">
                <div className="space-y-4">
                  <div>
                    <label htmlFor="assignment-title" className="mb-1 block text-sm font-medium text-neutral-900 dark:text-neutral-50">
                      Title
                    </label>
                    <input
                      id="assignment-title"
                      type="text"
                      placeholder="Compare coverage of the climate bill"
                      className="w-full rounded border border-neutral-300 bg-white px-3 py-2 text-base text-neutral-900 transition-colors duration-150 focus:border-neutral-900 focus:outline focus:outline-2 focus:outline-offset-0 focus:outline-neutral-900 dark:border-neutral-600 dark:bg-neutral-800 dark:text-neutral-50"
                    />
                  </div>
                  <div>
                    <label htmlFor="class-code" className="mb-1 block text-sm font-medium text-neutral-900 dark:text-neutral-50">
                      Class code
                    </label>
                    <input
                      id="class-code"
                      type="text"
                      defaultValue="ABC123"
                      aria-describedby="class-code-error"
                      aria-invalid="true"
                      className="w-full rounded border border-red-600 bg-white px-3 py-2 text-base text-neutral-900 focus:outline focus:outline-2 focus:outline-offset-0 focus:outline-red-600 dark:bg-neutral-800 dark:text-neutral-50"
                    />
                    <p id="class-code-error" className="mt-1 text-sm text-red-700 dark:text-red-400">
                      Enter a class code to continue.
                    </p>
                  </div>
                  <div>
                    <label htmlFor="notes" className="mb-1 block text-sm font-medium text-neutral-900 dark:text-neutral-50">
                      Notes for students
                    </label>
                    <textarea
                      id="notes"
                      rows={3}
                      placeholder="Focus on headline wording and which quotes each source includes."
                      className="w-full rounded border border-neutral-300 bg-white px-3 py-2 text-base text-neutral-900 focus:border-neutral-900 focus:outline focus:outline-2 focus:outline-offset-0 focus:outline-neutral-900 dark:border-neutral-600 dark:bg-neutral-800 dark:text-neutral-50"
                    />
                  </div>
                </div>
              </Subsection>

              <Subsection title="Dropdown">
                <label htmlFor="lesson-select" className="mb-1 block text-sm font-medium text-neutral-900 dark:text-neutral-50">
                  Lesson
                </label>
                <select
                  id="lesson-select"
                  className="w-full rounded border border-neutral-300 bg-white px-3 py-2 text-base text-neutral-900 focus:outline focus:outline-2 focus:outline-offset-0 focus:outline-neutral-900 dark:border-neutral-600 dark:bg-neutral-800 dark:text-neutral-50"
                >
                  <option>Spotting bias in headlines</option>
                  <option>Checking source credibility</option>
                  <option>Comparing left, center, and right coverage</option>
                  <option>Identifying missing context</option>
                </select>
              </Subsection>
            </div>

            <div>
              <Subsection title="Checkboxes">
                <fieldset>
                  <legend className="mb-3 text-sm font-medium text-neutral-900 dark:text-neutral-50">
                    Include in this assignment
                  </legend>
                  <div className="space-y-3">
                    {[
                      "Bias rating icons",
                      "Side-by-side source comparison",
                      "Reflection questions",
                      "Teacher answer key",
                    ].map((label) => (
                      <label key={label} className="flex items-center gap-3 text-sm text-neutral-700 dark:text-neutral-300">
                        <input
                          type="checkbox"
                          defaultChecked={label !== "Teacher answer key"}
                          className="h-4 w-4 rounded border-neutral-300 text-neutral-900 focus:ring-2 focus:ring-neutral-900 focus:ring-offset-2"
                        />
                        {label}
                      </label>
                    ))}
                  </div>
                </fieldset>
              </Subsection>

              <Subsection title="Radio buttons">
                <fieldset>
                  <legend className="mb-3 text-sm font-medium text-neutral-900 dark:text-neutral-50">
                    Due date reminder
                  </legend>
                  <div className="space-y-3">
                    {["1 day before", "3 days before", "No reminder"].map((label) => (
                      <label key={label} className="flex items-center gap-3 text-sm text-neutral-700 dark:text-neutral-300">
                        <input
                          type="radio"
                          name="reminder"
                          defaultChecked={label === "3 days before"}
                          className="h-4 w-4 border-neutral-300 text-neutral-900 focus:ring-2 focus:ring-neutral-900 focus:ring-offset-2"
                        />
                        {label}
                      </label>
                    ))}
                  </div>
                </fieldset>
              </Subsection>

              <Subsection title="Toggle">
                <label className="flex items-center justify-between gap-4 rounded border border-neutral-200 p-4 dark:border-neutral-700">
                  <div>
                    <p className="text-sm font-medium text-neutral-900 dark:text-neutral-50">
                      Show bias ratings to students
                    </p>
                    <p className="text-sm text-neutral-500">
                      Helps students notice lean without judging accuracy.
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    defaultChecked
                    role="switch"
                    aria-label="Show bias ratings to students"
                    className="h-5 w-9 appearance-none rounded-full bg-neutral-300 checked:bg-neutral-900 focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-neutral-900 dark:bg-neutral-600"
                  />
                </label>
              </Subsection>
            </div>
          </div>
        </Section>

        {/* Cards */}
        <Section id="cards" title="Cards" description="News cards use hard edges. Product cards use rounded corners.">
          <ShowcaseGrid>
            <article className="border border-neutral-200 bg-white p-4 dark:border-neutral-700 dark:bg-neutral-900">
              <p className="mb-1 text-sm text-neutral-500">Congress</p>
              <h3 className="mb-2 text-base font-semibold text-neutral-900 dark:text-neutral-50">
                House committee advances election security bill
              </h3>
              <p className="mb-3 text-sm text-neutral-700 dark:text-neutral-300">
                Lawmakers debate federal standards vs. state control over voting systems.
              </p>
              <BiasRatingIcon rating="center" />
            </article>

            <article className="overflow-hidden rounded-2xl border border-neutral-200 bg-white dark:border-neutral-700 dark:bg-neutral-900">
              <img
                src={UNSPLASH.newspaper}
                alt="Stack of newspapers on a desk"
                className="h-40 w-full object-cover"
              />
              <div className="p-4">
                <p className="mb-1 text-sm text-neutral-500">Lesson</p>
                <h3 className="mb-2 text-base font-semibold text-neutral-900 dark:text-neutral-50">
                  Compare three headlines on the same event
                </h3>
                <p className="mb-3 text-sm text-neutral-700 dark:text-neutral-300">
                  12 min · 3 sources · Grades 8–10
                </p>
                <button
                  type="button"
                  className="rounded bg-neutral-900 px-4 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-neutral-700"
                >
                  Start lesson
                </button>
              </div>
            </article>

            <article className="overflow-hidden rounded-2xl border border-neutral-200 bg-white dark:border-neutral-700 dark:bg-neutral-900">
              <img
                src={UNSPLASH.classroom}
                alt="Students working together in a classroom"
                className="h-40 w-full object-cover"
              />
              <div className="p-4">
                <p className="mb-1 text-sm text-neutral-500">Class activity</p>
                <h3 className="mb-2 text-base font-semibold text-neutral-900 dark:text-neutral-50">
                  Rate source credibility as a group
                </h3>
                <p className="text-sm text-neutral-700 dark:text-neutral-300">
                  Students discuss what makes a source trustworthy before reading.
                </p>
              </div>
            </article>
          </ShowcaseGrid>

          <Subsection title="Horizontal media card">
            <article className="flex flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white sm:flex-row dark:border-neutral-700 dark:bg-neutral-900">
              <img
                src={UNSPLASH.debate}
                alt="People engaged in discussion at a town hall"
                className="h-48 w-full object-cover sm:h-auto sm:w-48"
              />
              <div className="flex flex-1 flex-col justify-center p-4">
                <p className="mb-1 text-sm text-neutral-500">Featured analysis</p>
                <h3 className="mb-2 text-base font-semibold text-neutral-900 dark:text-neutral-50">
                  How different outlets framed the State of the Union
                </h3>
                <p className="mb-3 text-sm text-neutral-700 dark:text-neutral-300">
                  Left-leaning sources emphasized social programs. Right-leaning sources
                  focused on border policy. Center outlets led with bipartisan moments.
                </p>
                <TextLink href="#" variant="arrow">
                  Read full comparison
                </TextLink>
              </div>
            </article>
          </Subsection>
        </Section>

        {/* Bias */}
        <Section
          id="bias"
          title="Bias ratings"
          description="Icons, badges, and the Left / Center / Right column pattern."
        >
          <Subsection title="Bias rating icons">
            <div className="space-y-4">
              {(
                [
                  "left",
                  "lean-left",
                  "center",
                  "lean-right",
                  "right",
                  "not-rated",
                  "allsides",
                ] as const
              ).map((rating) => (
                <div key={rating} className="flex items-center gap-4">
                  <BiasRatingIcon rating={rating} />
                  <BiasBadge rating={rating} />
                </div>
              ))}
            </div>
          </Subsection>

          <Subsection title="Light and dark variants">
            <div className="grid gap-6 md:grid-cols-2">
              <div className="border border-neutral-200 bg-white p-4 dark:border-neutral-700">
                <p className="mb-3 text-sm text-neutral-500">Light mode icon on white</p>
                <BiasRatingIcon rating="center" variant="light" />
              </div>
              <div className="bg-neutral-900 p-4">
                <p className="mb-3 text-sm text-neutral-400">Dark mode icon on neutral-900</p>
                <BiasRatingIcon rating="center" variant="dark" />
              </div>
            </div>
          </Subsection>

          <Subsection title="Brand logos">
            <div className="grid gap-6 md:grid-cols-2">
              <div className="border border-neutral-200 bg-white p-6 dark:border-neutral-700">
                <p className="mb-4 text-sm text-neutral-500">Light background</p>
                <AllSidesLogo variant="light" className="h-10" />
              </div>
              <div className="bg-neutral-900 p-6">
                <p className="mb-4 text-sm text-neutral-400">Dark background (nav header)</p>
                <AllSidesLogo variant="dark" className="h-10" />
              </div>
            </div>
          </Subsection>

          <Subsection title="Left / Center / Right columns">
            <div className="flex flex-wrap gap-5">
              {[
                {
                  side: "What the Left says",
                  color: "var(--color-left)",
                  text: "The bill invests in clean energy jobs and protects communities most affected by climate change. Supporters call it a necessary step toward meeting emissions goals.",
                },
                {
                  side: "What the Center says",
                  color: "var(--color-center)",
                  text: "The legislation balances environmental targets with economic concerns. Analysts note bipartisan support for some provisions but disagreement on funding and timelines.",
                },
                {
                  side: "What the Right says",
                  color: "var(--color-right)",
                  text: "Critics argue the bill raises energy costs for families and gives too much authority to federal agencies. Opponents favor market-based solutions over new regulations.",
                },
              ].map((col) => (
                <div key={col.side} className="min-w-[200px] flex-1">
                  <div
                    className="mb-3 border-b-[3px] pb-1 text-xl font-medium"
                    style={{ color: col.color, borderColor: col.color }}
                  >
                    {col.side}
                  </div>
                  <p className="text-sm text-neutral-700 dark:text-neutral-300">{col.text}</p>
                </div>
              ))}
            </div>
          </Subsection>
        </Section>

        {/* Feedback */}
        <Section id="feedback" title="Feedback & status" description="Info boxes, alerts, toasts, empty states, and loading patterns.">
          <Subsection title="Info boxes">
            <div className="space-y-4">
              <div className="border-l-4 border-[var(--color-link)] bg-neutral-50 p-4 dark:bg-neutral-800" style={{ borderLeftColor: "var(--color-link)" }}>
                <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-50">Tip</p>
                <p className="text-sm text-neutral-700 dark:text-neutral-300">
                  Read the headline and first paragraph of each source before comparing details.
                </p>
              </div>
              <div className="border-l-4 bg-neutral-50 p-4 dark:bg-neutral-800" style={{ borderLeftColor: "var(--color-teal)" }}>
                <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-50">Assignment created</p>
                <p className="text-sm text-neutral-700 dark:text-neutral-300">
                  Share it with your class when you&apos;re ready.
                </p>
              </div>
              <div className="border-l-4 bg-neutral-50 p-4 dark:bg-neutral-800" style={{ borderLeftColor: "var(--color-gold)" }}>
                <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-50">Needs review</p>
                <p className="text-sm text-neutral-700 dark:text-neutral-300">
                  4 students submitted work that needs your feedback.
                </p>
              </div>
            </div>
          </Subsection>

          <Subsection title="Toast notifications">
            <div className="flex flex-wrap gap-3">
              {(
                [
                  { icon: Check, text: "Draft saved." },
                  { icon: Info, text: "Loading lesson…" },
                  {
                    icon: AlertTriangle,
                    text: "We couldn't save your work. Check your connection and try again.",
                  },
                ] satisfies { icon: LucideIcon; text: string }[]
              ).map((toast) => {
                const Icon = toast.icon;
                return (
                <div
                  key={toast.text}
                  className="flex max-w-xs items-start gap-3 rounded border border-neutral-200 bg-white p-3 shadow-sm dark:border-neutral-700 dark:bg-neutral-900"
                >
                  <Icon className="mt-0.5 h-4 w-4 shrink-0 text-neutral-500" aria-hidden="true" strokeWidth={1.5} />
                  <p className="text-sm text-neutral-700 dark:text-neutral-300">{toast.text}</p>
                </div>
              );
              })}
            </div>
          </Subsection>

          <Subsection title="Empty state">
            <div className="rounded-2xl border border-dashed border-neutral-300 bg-neutral-50 p-8 text-center dark:border-neutral-600 dark:bg-neutral-800">
              <Newspaper className="mx-auto mb-3 h-8 w-8 text-neutral-400" aria-hidden="true" strokeWidth={1.5} />
              <p className="mb-1 text-base font-semibold text-neutral-900 dark:text-neutral-50">
                No assignments yet
              </p>
              <p className="mb-4 text-sm text-neutral-500">
                Create one to get your class started.
              </p>
              <button
                type="button"
                className="rounded bg-neutral-900 px-4 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-neutral-700"
              >
                Create assignment
              </button>
            </div>
          </Subsection>

          <Subsection title="Loading skeleton">
            <div className="max-w-sm space-y-3">
              <div className="h-4 w-3/4 animate-pulse rounded bg-neutral-200 dark:bg-neutral-700" />
              <div className="h-4 w-full animate-pulse rounded bg-neutral-200 dark:bg-neutral-700" />
              <div className="h-4 w-5/6 animate-pulse rounded bg-neutral-200 dark:bg-neutral-700" />
            </div>
          </Subsection>

          <Subsection title="Confirmation dialog">
            <div
              role="dialog"
              aria-labelledby="dialog-title"
              aria-describedby="dialog-desc"
              className="max-w-md rounded-2xl border border-neutral-200 bg-white p-6 shadow-lg dark:border-neutral-700 dark:bg-neutral-900"
            >
              <h3 id="dialog-title" className="mb-2 text-base font-semibold text-neutral-900 dark:text-neutral-50">
                Delete this assignment?
              </h3>
              <p id="dialog-desc" className="mb-6 text-sm text-neutral-700 dark:text-neutral-300">
                Students will lose access to this work. This can&apos;t be undone.
              </p>
              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  className="rounded border border-neutral-300 px-4 py-2 text-sm font-medium text-neutral-900 transition-colors duration-150 hover:bg-neutral-100 dark:border-neutral-600 dark:text-neutral-50"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className="rounded bg-neutral-900 px-4 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-neutral-700"
                >
                  Delete assignment
                </button>
              </div>
            </div>
          </Subsection>
        </Section>

        {/* Layout */}
        <Section id="layout" title="Layout & patterns" description="Accordions, tabs, tables, avatars, and navigation patterns.">
          <Subsection title="Accordion">
            <div className="divide-y divide-neutral-200 border border-neutral-200 dark:divide-neutral-700 dark:border-neutral-700">
              {[
                {
                  q: "What is media bias?",
                  a: "Bias is when coverage leans toward one viewpoint. It doesn't always mean a source is wrong — it means you should read multiple perspectives.",
                },
                {
                  q: "How do students use bias ratings?",
                  a: "Ratings help students notice lean in headlines and framing. They practice comparing sources, not picking a side.",
                },
                {
                  q: "Can teachers hide ratings?",
                  a: "Yes. Turn off bias ratings in assignment settings if you want students to analyze sources without that cue first.",
                },
              ].map((item, i) => (
                <div key={item.q}>
                  <button
                    type="button"
                    id={`accordion-${i}`}
                    aria-expanded={openAccordion === i}
                    aria-controls={`panel-${i}`}
                    onClick={() => setOpenAccordion(openAccordion === i ? null : i)}
                    className="flex w-full items-center justify-between px-4 py-3 text-left text-base font-semibold text-neutral-900 transition-colors duration-150 hover:bg-neutral-50 focus:outline focus:outline-2 focus:outline-offset-[-2px] focus:outline-neutral-900 dark:text-neutral-50 dark:hover:bg-neutral-800"
                  >
                    {item.q}
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 transition-transform duration-150 ${openAccordion === i ? "rotate-180" : ""}`}
                      aria-hidden="true"
                      strokeWidth={1.5}
                    />
                  </button>
                  {openAccordion === i && (
                    <div id={`panel-${i}`} role="region" aria-labelledby={`accordion-${i}`} className="px-4 pb-4">
                      <p className="text-sm text-neutral-700 dark:text-neutral-300">{item.a}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </Subsection>

          <Subsection title="Tabs">
            <div>
              <div role="tablist" aria-label="Source filters" className="flex border-b border-neutral-200 dark:border-neutral-700">
                {["All sources", "News", "Opinion", "Analysis"].map((tab, i) => (
                  <button
                    key={tab}
                    role="tab"
                    aria-selected={i === 0}
                    className={`px-4 py-2 text-sm font-medium transition-colors duration-150 focus:outline focus:outline-2 focus:outline-offset-[-2px] focus:outline-neutral-900 ${
                      i === 0
                        ? "border-b-2 border-neutral-900 text-neutral-900 dark:border-neutral-50 dark:text-neutral-50"
                        : "text-neutral-500 hover:text-neutral-700 dark:hover:text-neutral-300"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
              <div className="py-4">
                <p className="text-sm text-neutral-700 dark:text-neutral-300">
                  Showing 24 sources across the political spectrum on the federal budget debate.
                </p>
              </div>
            </div>
          </Subsection>

          <Subsection title="Data table">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[500px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-neutral-200 dark:border-neutral-700">
                    <th className="py-2 pr-4 font-semibold text-neutral-900 dark:text-neutral-50">Source</th>
                    <th className="py-2 pr-4 font-semibold text-neutral-900 dark:text-neutral-50">Bias</th>
                    <th className="py-2 pr-4 font-semibold text-neutral-900 dark:text-neutral-50">Topic</th>
                    <th className="py-2 font-semibold text-neutral-900 dark:text-neutral-50">Updated</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { source: "The Daily Chronicle", bias: "lean-left" as const, topic: "Healthcare reform", date: "Mar 10" },
                    { source: "National Review Daily", bias: "right" as const, topic: "Border policy", date: "Mar 11" },
                    { source: "Central News Wire", bias: "center" as const, topic: "Federal budget", date: "Mar 12" },
                    { source: "Metro Tribune", bias: "left" as const, topic: "Climate legislation", date: "Mar 12" },
                  ].map((row) => (
                    <tr key={row.source} className="border-b border-neutral-200 dark:border-neutral-700">
                      <td className="py-3 pr-4 text-neutral-900 dark:text-neutral-50">{row.source}</td>
                      <td className="py-3 pr-4">
                        <BiasBadge rating={row.bias} />
                      </td>
                      <td className="py-3 pr-4 text-neutral-700 dark:text-neutral-300">{row.topic}</td>
                      <td className="py-3 text-neutral-500">{row.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Subsection>

          <Subsection title="Avatars">
            <div className="flex items-center gap-4">
              {[
                { initials: "MR", name: "Ms. Rivera" },
                { initials: "JK", name: "Jordan K." },
                { initials: "AL", name: "Alex L." },
              ].map((person) => (
                <div key={person.initials} className="flex items-center gap-2">
                  <div
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-neutral-200 text-sm font-semibold text-neutral-700 dark:bg-neutral-700 dark:text-neutral-200"
                    aria-hidden="true"
                  >
                    {person.initials}
                  </div>
                  <span className="text-sm text-neutral-700 dark:text-neutral-300">{person.name}</span>
                </div>
              ))}
            </div>
          </Subsection>

          <Subsection title="Breadcrumb">
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-2 text-sm text-neutral-500">
                <li>
                  <a href="#" className="hover:text-neutral-900 hover:underline dark:hover:text-neutral-50">Your classes</a>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <a href="#" className="hover:text-neutral-900 hover:underline dark:hover:text-neutral-50">Period 3 Civics</a>
                </li>
                <li aria-hidden="true">/</li>
                <li className="text-neutral-900 dark:text-neutral-50" aria-current="page">
                  Compare election coverage
                </li>
              </ol>
            </nav>
          </Subsection>

          <Subsection title="Progress">
            <div>
              <div className="mb-1 flex justify-between text-sm">
                <span className="text-neutral-700 dark:text-neutral-300">Lesson progress</span>
                <span className="text-neutral-500">3 of 5 activities</span>
              </div>
              <div className="h-2 w-full bg-neutral-200 dark:bg-neutral-700">
                <div className="h-2 bg-neutral-900 dark:bg-neutral-50" style={{ width: "60%" }} />
              </div>
            </div>
          </Subsection>

          <Subsection title="Tags">
            <div className="flex flex-wrap gap-2">
              {["Civics", "Bias", "Headlines", "Grades 9–12", "25 min"].map((tag) => (
                <span
                  key={tag}
                  className="rounded border border-neutral-200 px-2 py-0.5 text-xs text-neutral-700 dark:border-neutral-600 dark:text-neutral-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </Subsection>
        </Section>

        {/* Pricing */}
        <Section
          id="pricing"
          title="Pricing tables"
          description="Plans for schools and districts adopting the media literacy platform."
        >
          <div className="grid gap-6 md:grid-cols-3 md:grid-rows-[auto_auto_auto_1fr_auto]">
            {[
              {
                id: "classroom",
                name: "Classroom",
                price: "$0",
                period: "per teacher, forever",
                features: ["Up to 35 students", "5 lessons", "Basic progress tracking", "Email support"],
                cta: "Get started",
              },
              {
                id: "school",
                name: "School",
                price: "$499",
                period: "per school / year",
                features: ["Unlimited teachers", "Full lesson library", "Assignment analytics", "Priority support"],
                cta: "Contact sales",
                featured: true,
              },
              {
                id: "district",
                name: "District",
                price: "Custom",
                period: "volume pricing",
                features: ["District-wide rollout", "SSO integration", "Custom lessons", "Dedicated success manager"],
                cta: "Request demo",
              },
            ].map((plan) => (
              <div
                key={plan.id}
                className={`flex flex-col rounded-2xl border p-6 md:row-span-5 md:grid md:grid-rows-subgrid ${
                  plan.featured
                    ? "border-neutral-900 bg-neutral-900 text-white dark:border-neutral-50"
                    : "border-neutral-200 bg-white dark:border-neutral-700 dark:bg-neutral-900"
                }`}
              >
                <div>
                  {plan.featured && (
                    <p className="text-xs font-semibold tracking-widest text-neutral-400 uppercase">
                      Most popular
                    </p>
                  )}
                </div>
                <h3 className={`text-xl font-medium ${plan.featured ? "text-white" : "text-neutral-900 dark:text-neutral-50"}`}>
                  {plan.name}
                </h3>
                <p className="mt-2 md:mt-0">
                  <span className={`text-3xl font-medium ${plan.featured ? "text-white" : "text-neutral-900 dark:text-neutral-50"}`}>
                    {plan.price}
                  </span>
                  <span className={`ml-1 text-sm ${plan.featured ? "text-neutral-400" : "text-neutral-500"}`}>
                    {plan.period}
                  </span>
                </p>
                <ul className={`mt-6 flex-1 space-y-2 self-start text-sm md:mt-0 md:flex-none ${plan.featured ? "text-neutral-300" : "text-neutral-700 dark:text-neutral-300"}`}>
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" strokeWidth={1.5} />
                      {f}
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => setSelectedPlan(plan.id)}
                  aria-pressed={selectedPlan === plan.id}
                  className={`mt-6 w-full rounded px-4 py-2 text-sm font-medium transition-colors duration-150 focus:outline focus:outline-2 focus:outline-offset-2 md:mt-0 ${
                    plan.featured
                      ? "bg-white text-neutral-900 hover:bg-neutral-100 focus:outline-white"
                      : "bg-neutral-900 text-white hover:bg-neutral-700 focus:outline-neutral-900"
                  }`}
                >
                  {plan.cta}
                </button>
              </div>
            ))}
          </div>
        </Section>

        {/* Footer CTA */}
        <section className="py-16">
          <div className="overflow-hidden rounded-2xl bg-neutral-100 dark:bg-neutral-800">
            <div className="grid md:grid-cols-2 md:items-stretch">
              <div className="p-8 md:p-12">
                <h2 className="mb-3 text-2xl font-medium text-balance text-neutral-900 dark:text-neutral-50">
                  Help students see the full picture
                </h2>
                <p className="mb-6 max-w-[680px] text-base text-neutral-700 dark:text-neutral-300">
                  AllSides media literacy tools teach students to compare sources, notice
                  bias, and check credibility — skills they&apos;ll use long after class ends.
                </p>
                <button
                  type="button"
                  className="rounded bg-neutral-900 px-4 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-neutral-700"
                >
                  Invite students
                </button>
              </div>
              <img
                src={UNSPLASH.globe}
                alt=""
                className="h-64 w-full object-cover md:h-full"
              />
            </div>
          </div>
          <p className="mt-8 text-center text-xs text-neutral-400">
            Press <kbd className="rounded border border-neutral-300 px-1.5 py-0.5 font-sans dark:border-neutral-600">d</kbd> to toggle dark mode
          </p>
        </section>
      </div>
    </>
  );
}
