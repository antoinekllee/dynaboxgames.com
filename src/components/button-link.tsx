import type { ComponentProps } from "react";

const variants = {
  coral: "bg-coral text-white hover:bg-coral-deep",
  "coral-outline":
    "border border-coral text-coral hover:bg-coral hover:text-white",
  /** For use on photos and dark backgrounds. */
  glass:
    "border border-white/70 bg-white/10 text-white backdrop-blur-sm hover:bg-white hover:text-ink",
} as const;

const sizes = {
  sm: "h-10 gap-2 px-4 text-sm",
  md: "h-12 gap-2.5 px-6 text-base",
  lg: "h-14 gap-3 px-8 text-lg",
} as const;

type ButtonLinkProps = ComponentProps<"a"> & {
  variant: keyof typeof variants;
  size?: keyof typeof sizes;
  external?: boolean;
};

/**
 * Link styled as a button. Icons inside can use `group-hover/button:` to
 * react to the hover.
 */
export function ButtonLink({
  variant,
  size = "md",
  external = false,
  className = "",
  ...props
}: ButtonLinkProps) {
  return (
    <a
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...props}
      className={`group/button inline-flex items-center justify-center font-medium whitespace-nowrap transition-[background-color,border-color,color,scale] duration-300 active:scale-[0.97] ${sizes[size]} ${variants[variant]} ${className}`}
    />
  );
}
