import { Slot } from "@radix-ui/react-slot";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
	"inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-color)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-color)] disabled:pointer-events-none disabled:opacity-50",
	{
		variants: {
			variant: {
				default: "bg-[var(--primary-color)] text-[var(--black-color)] hover:brightness-95",
				secondary: "bg-[var(--secondary-color)] text-[var(--primary-text)] hover:brightness-110",
				outline: "border border-[var(--primary-color)] text-[var(--primary-color)] hover:bg-[var(--primary-color)]/10",
				ghost: "text-[var(--primary-text)] hover:bg-white/10",
				destructive: "bg-[#cc4444] text-white hover:bg-[#b83b3b]",
			},
			size: {
				default: "h-10 px-4 py-2",
				sm: "h-9 rounded-lg px-3",
				lg: "h-11 rounded-xl px-6 text-base",
				icon: "size-10",
			},
		},
		defaultVariants: { variant: "default", size: "default" },
	},
);

function Button({ className, variant, size, asChild = false, ...props }) {
	const Comp = asChild ? Slot : "button";
	return <Comp className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}

export { Button, buttonVariants };
