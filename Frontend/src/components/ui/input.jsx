import { cn } from "@/lib/utils";

function Input({ className, type = "text", ...props }) {
	return (
		<input
			type={type}
			className={cn(
				"flex h-10 w-full rounded-lg border border-white/15 bg-[var(--bg-color)] px-3 py-2 text-sm text-[var(--primary-text)] placeholder:text-[var(--secondary-text)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary-color)] disabled:cursor-not-allowed disabled:opacity-50",
				className,
			)}
			{...props}
		/>
	);
}

export { Input };
