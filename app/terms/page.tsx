import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "The terms that govern use of the Pharm Fitness website and its coaching services.",
  alternates: { canonical: "/terms" },
};

export default function Terms() {
  return <LegalPage doc="terms" />;
}
