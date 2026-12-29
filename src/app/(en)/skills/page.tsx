import { SkillsPage } from "@/components/pages/SkillsPage";
import { skillsMetadata } from "@/lib/metadata";

export const metadata = skillsMetadata("en");

export default function Page() {
  return <SkillsPage locale="en" />;
}
