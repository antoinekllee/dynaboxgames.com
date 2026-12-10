import type { ComponentProps } from "react";

const variants = {
  plum: "bg-plum text-white hover:bg-plum/60",
  "plum-outline":
    "border border-plum text-plum hover:border-transparent hover:bg-plum hover:text-mist",
  coral: "bg-coral text-white hover:bg-coral/60",
  "coral-outline":
    "border border-coral text-coral hover:border-transparent hover:bg-coral hover:text-white",
} as const;

type ButtonLinkProps = ComponentProps<"a"> & {
  variant: keyof typeof variants;
  external?: boolean;
};

export function ButtonLink({
  variant,
  external = false,
  className = "",
  ...props
}: ButtonLinkProps) {
  return (
    <a
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...props}
      className={`inline-flex h-[45px] items-center justify-center px-5 whitespace-nowrap transition-colors duration-[400ms] ${variants[variant]} ${className}`}
    />
  );
}
