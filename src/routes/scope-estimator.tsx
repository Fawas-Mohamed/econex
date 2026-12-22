import { createFileRoute } from "@tanstack/react-router";
import { pageHead } from "../data/content";
import { PageHero } from "../components/site";
import { ScopeEstimator } from "../components/scope-estimator";

export const Route = createFileRoute("/scope-estimator")({
  head: () =>
    pageHead(
      "Scope Estimator",
      "Explore the EverBreeze Comfort condominium HVAC enquiry process and prepare a local demonstration scope.",
    ),
  component: ScopeEstimatorPage,
});

function ScopeEstimatorPage() {
  return (
    <>
      <PageHero
        label="SCOPE ESTIMATOR"
        title={
          <>
            A clearer view of your <em>project scope.</em>
          </>
        }
        description="Answer a few guided questions to identify a service category and prepare useful property details for an enquiry."
      />
      <section className="section">
        <div className="container scope-estimator-container">
          <div className="draft-notice">
            Demonstration only. Your information stays in this page and is not sent or saved.
          </div>
          <ScopeEstimator />
        </div>
      </section>
    </>
  );
}
