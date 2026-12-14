import React from "react";

type ButtonVariant = "primary" | "secondary" | "tertiary" | "tertiary-light";
type ButtonSurface = "light" | "dark";
type ButtonSize = "xs" | "sm" | "md" | "lg" | "icon" | "icon-sm";

interface BaseProps {
  variant?: ButtonVariant;
  surface?: ButtonSurface;
  size?: ButtonSize;
  className?: string;
  children: React.ReactNode;
}

type ButtonAsButton = BaseProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type ButtonAsLink = BaseProps &
  React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

const surfaceVariantClasses: Record<
  ButtonSurface,
  Record<"primary" | "secondary" | "tertiary", string>
> = {
  light: {
    primary:
      "bg-gradient-to-r from-brand-deep to-brand-blue text-white border-2 border-brand-deep hover:from-brand-blue hover:to-brand-deep",
    secondary:
      "bg-brand-paper text-brand-deep border-2 border-brand-blue/50 hover:bg-brand-blue hover:text-white hover:border-brand-blue",
    tertiary:
      "bg-transparent text-brand-deep border border-brand-blue/25 hover:bg-brand-blue/10",
  },
  dark: {
    primary:
      "bg-gradient-to-r from-white to-brand-cream text-brand-deep border-2 border-white hover:from-brand-cream hover:to-white",
    secondary:
      "bg-white/10 text-white border-2 border-white/60 hover:bg-white hover:text-brand-deep hover:border-white",
    tertiary:
      "bg-transparent text-white border border-white/30 hover:bg-white/10",
  },
};

const sizeClasses: Record<ButtonSize, string> = {
  xs: "px-3 py-1.5 text-xs",
  sm: "px-4 py-2 text-xs",
  md: "px-5 py-2.5 text-sm sm:px-6 sm:py-3",
  lg: "px-6 py-3 text-sm sm:px-7 sm:py-3.5 sm:text-base",
  "icon-sm": "h-9 w-9 p-0",
  icon: "h-10 w-10 p-0 sm:h-11 sm:w-11",
};

export function Button({
  variant = "primary",
  surface = "light",
  size = "md",
  className = "",
  children,
  ...props
}: ButtonProps) {
  const resolvedSurface: ButtonSurface =
    variant === "tertiary-light" ? "dark" : surface;
  const resolvedVariant: "primary" | "secondary" | "tertiary" =
    variant === "tertiary-light" ? "tertiary" : variant;

  const classes = `inline-flex items-center justify-center gap-2.5 rounded-xl font-semibold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange disabled:pointer-events-none disabled:opacity-50 ${surfaceVariantClasses[resolvedSurface][resolvedVariant]} ${sizeClasses[size]} ${className}`;

  if ("href" in props && props.href !== undefined) {
    const { href, ...rest } = props;
    return (
      <a href={href} className={classes} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <button
      className={classes}
      {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {children}
    </button>
  );
}
