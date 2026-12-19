import type { ReactNode } from "react";
import { buildMetadata } from "@/lib/seo";

// Server layout so this client-rendered route gets its own title, description and canonical.
export const metadata = buildMetadata({
  title: "Founders, Doctors and Medical Educators",
  description:
    "Meet GalenAI founders Dr. Arun Biju Oommen (MD Medicine, faculty at St. John's Medical College) and Varun Jagannathan, plus our advisors in medical education.",
  path: "/team",
  image: "/og/team.png",
});

export default function Layout({ children }: { children: ReactNode }) {
  return children;
}
