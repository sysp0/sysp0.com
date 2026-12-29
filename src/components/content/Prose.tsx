import { MDXRemote } from "next-mdx-remote/rsc";

const components = {
  h1: (props: React.ComponentProps<"h1">) => <h2 className="mt-12 mb-4 font-display text-3xl leading-tight font-bold text-carbon" {...props} />,
  h2: (props: React.ComponentProps<"h2">) => (
    <h2 className="mt-12 mb-4 font-display text-2xl leading-tight font-bold text-carbon sm:text-3xl" {...props} />
  ),
  h3: (props: React.ComponentProps<"h3">) => <h3 className="mt-9 mb-3 font-display text-xl leading-snug font-bold text-carbon" {...props} />,
  p: (props: React.ComponentProps<"p">) => <p className="my-4 text-lg leading-8 text-ink" {...props} />,
  ul: (props: React.ComponentProps<"ul">) => <ul className="my-4 flex flex-col gap-3 text-lg leading-8 text-ink" {...props} />,
  li: (props: React.ComponentProps<"li">) => (
    <li className="relative ps-6 before:absolute before:top-[14px] before:start-0 before:size-1.5 before:rounded-full before:bg-orange" {...props} />
  ),
  ol: (props: React.ComponentProps<"ol">) => <ol className="numbered my-4 flex flex-col gap-3 text-lg leading-8 text-ink" {...props} />,
  blockquote: (props: React.ComponentProps<"blockquote">) => <blockquote className="my-6 border-s-[3px] border-orange ps-5" {...props} />,
  pre: (props: React.ComponentProps<"pre">) => <pre dir="ltr" className="my-6 overflow-x-auto rounded-2xl bg-carbon p-5 font-mono text-[15px] leading-7 text-white" {...props} />,
  table: (props: React.ComponentProps<"table">) => <div className="my-6 overflow-x-auto"><table className="prose-table" {...props} /></div>,
  strong: (props: React.ComponentProps<"strong">) => <strong className="font-semibold text-carbon" {...props} />,
  a: (props: React.ComponentProps<"a">) => (
    <a className="text-carbon underline decoration-orange decoration-2 underline-offset-4 hover:text-orange-ink" {...props} />
  ),
  code: (props: React.ComponentProps<"code">) => (
    <code className="inline-code" {...props} />
  ),
};

// Renders an MDX body with the site's typography.
export function Prose({ source }: { source: string }) {
  return (
    <div className="max-w-[720px]">
      <MDXRemote source={source} components={components} />
    </div>
  );
}
