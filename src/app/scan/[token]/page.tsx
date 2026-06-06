import { notFound } from "next/navigation";
import { groupClues, groups } from "@/lib/hidden-group-data";
import { ScanSession } from "./scan-session";

type ScanPageProps = {
  params: Promise<{
    token: string;
  }>;
};

export default async function ScanPage({ params }: ScanPageProps) {
  const { token } = await params;
  const group = groups.find((item) => item.slug === token.toLowerCase());

  if (!group) {
    notFound();
  }

  const clue = groupClues.find((item) => item.title.toLowerCase().includes(group.theme.toLowerCase())) ?? groupClues[0];

  return <ScanSession group={group} clue={clue} />;
}
