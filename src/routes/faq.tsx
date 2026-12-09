import { createFileRoute, Link } from "@tanstack/react-router";
import { z } from "zod";
import { faqs, pageHead } from "../data/content";
import { PageHero, FAQList, FinalCTA } from "../components/site";
export const Route = createFileRoute("/faq")({
  validateSearch: z.object({
    category: z.string().catch("All questions").default("All questions"),
  }),
  head: () =>
    pageHead(
      "Frequently Asked Questions",
      "Clear answers about EcoNex services, maintenance and this website’s demonstration booking flow.",
    ),
  component: FAQs,
});
function FAQs() {
  const { category } = Route.useSearch();
  const navigate = Route.useNavigate();
  const options = ["All questions", ...new Set(faqs.map((x) => x.category))];
  const selected = options.includes(category) ? category : "All questions";
  return (
    <>
      <PageHero
        label="FREQUENTLY ASKED QUESTIONS"
        title={
          <>
            Good questions.
            <br />
            <em>Clear answers.</em>
          </>
        }
        description="A little clarity about our services, your property and preparing a request."
      />
      <section className="section">
        <div className="container legal-content">
          <div className="filters" aria-label="Filter questions">
            {options.map((o) => (
              <button
                key={o}
                className={selected === o ? "active" : ""}
                aria-pressed={selected === o}
                onClick={() => navigate({ to: ".", search: (p) => ({ ...p, category: o }) })}
              >
                {o}
              </button>
            ))}
          </div>
          <FAQList
            items={faqs.filter((x) => selected === "All questions" || x.category === selected)}
          />
          <p className="section-intro">
            Still have a question?{" "}
            <Link to="/contact" className="text-link">
              Contact EcoNex →
            </Link>
          </p>
        </div>
      </section>
      <FinalCTA />
    </>
  );
}
