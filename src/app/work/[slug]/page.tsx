import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BiteOpsMvp } from "@/components/mvps/BiteOpsMvp";
import { FinSightMvp } from "@/components/mvps/FinSightMvp";
import { MetroCastMvp } from "@/components/mvps/MetroCastMvp";
import { OpsAutomationMvp } from "@/components/mvps/OpsAutomationMvp";
import { SaharaMvp } from "@/components/mvps/SaharaMvp";
import { WorkPageShell } from "@/components/mvps/WorkPageShell";
import { CASE_STUDIES } from "@/data/portfolio";

export const dynamicParams = false;

export function generateStaticParams() {
  return CASE_STUDIES.map((study) => ({ slug: study.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = CASE_STUDIES.find((c) => c.id === slug);
  if (!study) return {};

  return {
    title: `${study.name} — Live Interactive MVP`,
    description: study.subtitle,
    alternates: { canonical: `/work/${study.id}` },
    openGraph: {
      title: `${study.title} | Sohail Sarwar`,
      description: study.subtitle,
      url: `https://agentic-liahos.netlify.app/work/${study.id}`,
    },
  };
}

export default async function WorkProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = CASE_STUDIES.find((c) => c.id === slug);
  if (!study) notFound();

  return (
    <WorkPageShell study={study}>
      {study.id === "sahara" && <SaharaMvp />}
      {study.id === "biteops" && <BiteOpsMvp />}
      {study.id === "finsight-ai" && <FinSightMvp />}
      {study.id === "metrocast" && <MetroCastMvp />}
      {study.id === "ops-automation" && <OpsAutomationMvp />}
    </WorkPageShell>
  );
}
