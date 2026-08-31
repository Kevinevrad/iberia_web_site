import type { ReactNode } from "react";
import { AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";

const DEFAULT_MESSAGE =
  "Information générale à caractère pédagogique. Elle ne constitue pas un conseil fiscal individualisé. Chaque situation doit être analysée avec un professionnel.";

interface DisclaimerBoxProps {
  children?: ReactNode;
  className?: string;
}

/**
 * Encart d'avertissement — obligatoire en haut et en bas de la page
 * fiscalité, et sur les articles fiscaux du blog (Prompt 4).
 */
function DisclaimerBox({ children, className }: DisclaimerBoxProps) {
  return (
    <div
      role="note"
      className={cn(
        "rounded-lg border border-border bg-muted p-4",
        className,
      )}
    >
      <p className="flex items-start gap-2 text-sm leading-relaxed text-muted-foreground">
        <AlertTriangle
          aria-hidden="true"
          className="mt-0.5 size-4 shrink-0 text-foreground/70"
          strokeWidth={1.5}
        />
        <span>{children ?? DEFAULT_MESSAGE}</span>
      </p>
    </div>
  );
}

export default DisclaimerBox;