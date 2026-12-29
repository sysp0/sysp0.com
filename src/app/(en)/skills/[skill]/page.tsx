import type { Metadata } from "next";
import { SkillPage } from "@/components/pages/SkillPage";
import { skillMetadata } from "@/lib/metadata";
import { skillNames } from "@/lib/site";

export const dynamicParams = false;

export const generateStaticParams = () => skillNames.map((skill) => ({ skill }));

type Props = { params: Promise<{ skill: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return skillMetadata("en", (await params).skill);
}

export default async function Page({ params }: Props) {
  return <SkillPage locale="en" name={(await params).skill} />;
}
