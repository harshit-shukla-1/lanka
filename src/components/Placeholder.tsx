import { cn } from "@/lib/utils";
import type { Text } from "@/content/site";

// Shows text. If it is still a placeholder, it gets a dashed outline and a
// small "To confirm" label so it is obvious on the preview what needs filling in.
const T = ({ value, className }: { value: Text; className?: string }) => {
  if (!value.placeholder) return <span className={className}>{value.text}</span>;
  return (
    <span
      className={cn(
        "relative inline rounded-md border border-dashed border-primary/60 bg-primary/5 px-1.5 py-0.5 text-foreground/80",
        className,
      )}
      title="Placeholder: to be confirmed"
    >
      {value.text}
      <span className="ml-2 align-middle text-[10px] font-semibold uppercase tracking-widest text-primary">To confirm</span>
    </span>
  );
};

export default T;
