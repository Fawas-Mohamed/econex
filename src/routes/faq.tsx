import { createFileRoute, Link } from "@tanstack/react-router";
import { z } from "zod";
import { useState } from "react";
import { faqs, images, pageHead } from "../data/content";
import { PageHero, FAQList, FinalCTA } from "../components/site";
import { FilterPill } from "../components/motion-blocks";
import { filterFaqItems } from "../lib/faq";
export const Route = createFileRoute("/faq")({
  validateSearch: z.object({
    category: z.string().catch("All questions").default("All questions"),
  }),
  head: () =>
    pageHead(
      "Frequently Asked Questions",
      "Clear answers about EverBreeze Comfort services, maintenance and this website’s demonstration booking flow.",
    ),
  component: FAQs,
});
function FAQs() {
  const [search, setSearch] = useState("");
  const { category } = Route.useSearch();
  const navigate = Route.useNavigate();
  const options = ["All questions", ...new Set(faqs.map((x) => x.category))];
  const selected = options.includes(category) ? category : "All questions";
  const filtered = filterFaqItems(faqs, selected, search);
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
        image={images.why}
      />
      <section className="section">
        <div className="container legal-content">
          <FilterPill
            options={options}
            selected={selected}
            label="Filter questions"
            onSelect={(option) =>
              navigate({ to: ".", search: (p) => ({ ...p, category: option }) })
            }
          />
          <label className="faq-search">
            <span>Search questions</span>
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.currentTarget.value)}
              placeholder="Search by question or answer"
            />
          </label>
          {filtered.length ? (
            <FAQList items={filtered} query={search} />
          ) : (
            <div className="empty-state">
              <h2>No questions match your search.</h2>
              <p>Try a different phrase or category.</p>
            </div>
          )}
          <p className="section-intro">
            Still have a question?{" "}
            <Link to="/contact" className="text-link">
              Contact EverBreeze Comfort →
            </Link>
          </p>
        </div>
      </section>
      <FinalCTA />
    </>
  );
}
