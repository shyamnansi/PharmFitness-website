import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Pharm Fitness (Magna Heath LTD) collects, uses, stores and protects your personal data under UK data protection law.",
  alternates: { canonical: "/privacy" },
};

export default function Privacy() {
  return <LegalPage doc="privacy" />;
}
