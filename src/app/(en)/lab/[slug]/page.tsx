import { getLab } from "@/lib/content";
import { labMetadata } from "@/lib/metadata";
import { LabEntryPage } from "@/components/pages/LabEntryPage";

export const dynamicParams = false;
export const generateStaticParams = () => getLab().map((entry) => ({ slug: entry.slug }));

type Props = { params: Promise<{ slug: string }> };
const find = async ({ params }: Props) => { const { slug } = await params; return getLab().find((entry) => entry.slug === slug)!; };

export const generateMetadata = async (props: Props) => labMetadata("en", await find(props));

export default async function Page(props: Props) {
  return <LabEntryPage locale="en" entry={await find(props)} />;
}
