import type { Option } from "@/data/eligibilite";

interface OptionGridProps<T extends string> {
  legend: string;
  options: Option<T>[];
  onSelect: (value: T) => void;
}

/**
 * Grille de réponses du simulateur — boutons larges adaptés au mobile,
 * une seule question visible à la fois (design system du document).
 */
function OptionGrid<T extends string>({
  legend,
  options,
  onSelect,
}: OptionGridProps<T>) {
  return (
    <fieldset>
      <legend className="sr-only">{legend}</legend>
      <div className="grid grid-cols-1 gap-3" role="group" aria-label={legend}>
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            onClick={() => onSelect(option.value)}
            className="w-full rounded-lg border border-border bg-background p-4 text-left transition-colors hover:border-primary hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <span className="block font-medium">{option.label}</span>
            {option.description && (
              <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">
                {option.description}
              </span>
            )}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

export default OptionGrid;