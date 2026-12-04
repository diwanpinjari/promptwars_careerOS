export interface TabItem<T extends string> {
  id: T;
  label: string;
}

interface TabsProps<T extends string> {
  ariaLabel: string;
  items: Array<TabItem<T>>;
  activeId: T;
  onChange: (id: T) => void;
}

export function Tabs<T extends string>({
  ariaLabel,
  items,
  activeId,
  onChange,
}: TabsProps<T>) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className="flex flex-wrap lg:flex-nowrap items-center gap-1 p-1 bg-zinc-950 rounded-lg border border-zinc-800 self-start lg:self-center shrink-0 max-w-full"
    >
      {items.map((item) => {
        const selected = activeId === item.id;
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={selected}
            onClick={() => onChange(item.id)}
            className={`min-h-[36px] px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 ${
              selected
                ? "bg-indigo-600 text-white"
                : "text-zinc-300 hover:text-zinc-100"
            }`}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}
