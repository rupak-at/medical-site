import { Ripple } from "@/components/ui/ripple";

/** Title block for inner pages: the page's only h1, the brand ripple, and a short lead. */
export function PageHeader({ title, lead }: { title: string; lead?: string }) {
  return (
    <div>
      <h1 className="text-4xl">{title}</h1>
      <Ripple className="mt-5" />
      {lead && <p className="mt-5 max-w-measure text-lg text-stone-600">{lead}</p>}
    </div>
  );
}
