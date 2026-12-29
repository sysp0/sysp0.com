import { SkillsPage } from "@/components/pages/SkillsPage";
import { skillsMetadata } from "@/lib/metadata";

export const metadata = skillsMetadata("fa");

export default function Page() {
  return <SkillsPage locale="fa" />;
}
