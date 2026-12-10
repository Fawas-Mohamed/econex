import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { images, pageHead } from "../data/content";
import { PageHero } from "../components/site";
import { BookingWizard } from "../components/booking-wizard";
export const Route = createFileRoute("/book-service")({
  validateSearch: z.object({ service: z.string().catch("").default("") }),
  head: () =>
    pageHead(
      "Book a Service",
      "Prepare and review a frontend demonstration service request. No appointment is reserved or sent.",
    ),
  component: Book,
});
function Book() {
  const { service } = Route.useSearch();
  return (
    <>
      <PageHero
        label="PREPARE A SERVICE REQUEST"
        title={
          <>
            Better care.
            <br />
            <em>One clear step at a time.</em>
          </>
        }
        description="Tell us about your requirement through this seven-step demonstration. Nothing is sent and no appointment is reserved."
        image={images.maintenance}
      />
      <section className="section">
        <div className="container">
          <BookingWizard initialService={service} />
        </div>
      </section>
    </>
  );
}
