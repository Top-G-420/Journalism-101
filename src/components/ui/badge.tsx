import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default: "border-transparent bg-primary text-primary-foreground hover:bg-primary/80",
        secondary: "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80",
        destructive: "border-transparent bg-destructive text-destructive-foreground hover:bg-destructive/80",
        outline: "text-foreground",
        // Journalism-specific variants
        verified: "border-verified/30 bg-verified/10 text-verified",
        "in-review": "border-in-review/30 bg-in-review/10 text-in-review",
        opinion: "border-opinion/30 bg-opinion/10 text-opinion",
        breaking: "border-breaking/30 bg-breaking/10 text-breaking animate-pulse",
        category: "border-transparent bg-accent/10 text-category uppercase tracking-wider",
        premium: "border-accent/30 bg-gradient-to-r from-accent/20 to-accent/10 text-accent",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
