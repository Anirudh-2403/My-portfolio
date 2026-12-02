import { cn } from "@/lib/cn";

type Props = {
  id: string;
  index: string;
  title: string;
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
};

export function Section({ id, index, title, action, children, className }: Props) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      data-section
      className={cn("scroll-mt-6", className)}
    >
      <div className="mb-5 flex items-end justify-between gap-4">
        <div>
          <p className="label-mono mb-1.5 flex items-center gap-2">
            <span className="text-accent">{index}</span>
            <span aria-hidden className="h-px w-6 bg-line-strong" />
            <span>{id}</span>
          </p>
          <h2 id={`${id}-title`} className="text-2xl font-medium tracking-tight sm:text-3xl">
            {title}
          </h2>
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}
