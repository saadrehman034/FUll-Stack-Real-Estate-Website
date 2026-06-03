import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";

interface ButtonColorfulProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  label?: string;
  /** Use "gold" for champagne gradient, "forest" for green gradient, or "vivid" (default) for indigo→purple→pink */
  variant?: "vivid" | "gold" | "forest";
}

const gradients: Record<string, string> = {
  vivid: "from-indigo-500 via-purple-500 to-pink-500",
  gold: "from-amber-400 via-yellow-300 to-amber-500",
  forest: "from-emerald-500 via-teal-400 to-green-400",
};

export function ButtonColorful({
  className,
  label = "Explore Properties",
  variant = "vivid",
  ...props
}: ButtonColorfulProps) {
  return (
    <Button
      className={cn(
        "relative h-10 px-4 overflow-hidden",
        "bg-zinc-900",
        "transition-all duration-200",
        "group",
        className
      )}
      {...props}
    >
      {/* Animated gradient glow */}
      <div
        className={cn(
          "absolute inset-0",
          "bg-gradient-to-r",
          gradients[variant],
          "opacity-40 group-hover:opacity-90",
          "blur transition-opacity duration-500"
        )}
      />

      {/* Content */}
      <div className="relative flex items-center justify-center gap-2">
        <span className="text-white font-semibold">{label}</span>
        <ArrowUpRight className="w-3.5 h-3.5 text-white/90" />
      </div>
    </Button>
  );
}

