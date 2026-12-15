import React from "react";
import { ArrowRight } from "lucide-react";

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
      "bg-[#0284C7] text-white border border-[#0284C7] group-hover:bg-[#0369A1] group-hover:border-[#0369A1]",
    secondary:
      "bg-[#BAE6FD] text-[#0C4A6E] group-hover:bg-[#7DD3FC]",
    tertiary:
      "bg-transparent text-[#1E293B] border border-slate-200 group-hover:bg-[#F8FAFC] group-hover:border-[#0284C7]",
  },
  dark: {
    primary:
      "bg-[#0284C7] text-white border border-[#0284C7] group-hover:bg-[#0369A1] group-hover:border-[#0369A1]",
    secondary:
      "bg-[#BAE6FD] text-[#0C4A6E] group-hover:bg-[#7DD3FC]",
    tertiary:
      "bg-transparent text-white border border-white/30 group-hover:bg-white/10",
  },
};

const sizeClasses: Record<ButtonSize, string> = {
  xs: "px-3.5 py-1.5 text-xs",
  sm: "px-4 py-2 text-xs",
  md: "px-5 py-2.5 text-sm",
  lg: "px-6 py-3 text-sm sm:text-base",
  "icon-sm": "h-9 w-9 p-0",
  icon: "h-10 w-10 p-0",
};

const circleSizeClasses: Record<
  Exclude<ButtonSize, "icon" | "icon-sm">,
  string
> = {
  xs: "h-7 w-7",
  sm: "h-8 w-8",
  md: "h-10 w-10",
  lg: "h-11 w-11 sm:h-12 sm:w-12",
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

  const isIcon = size === "icon" || size === "icon-sm";
  const colorCls = surfaceVariantClasses[resolvedSurface][resolvedVariant];

  const wrapperClasses = `group inline-flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] rounded-full disabled:pointer-events-none disabled:opacity-50 ${className}`;

  const content = isIcon ? (
    <span
      className={`inline-flex items-center justify-center rounded-full font-semibold transition-colors duration-150 ${colorCls} ${sizeClasses[size]}`}
    >
      {children}
    </span>
  ) : (
    <>
      <span
        className={`inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-colors duration-150 ${colorCls} ${sizeClasses[size]}`}
      >
        <span className="relative inline-flex overflow-hidden">
          <span className="inline-flex items-center gap-2 transition-transform duration-300 ease-out group-hover:-translate-y-full">
            {children}
          </span>
          <span
            aria-hidden="true"
            className="absolute inset-0 inline-flex translate-y-full items-center gap-2 transition-transform duration-300 ease-out group-hover:translate-y-0"
          >
            {children}
          </span>
        </span>
      </span>
      <span
        className={`-ml-1 inline-flex shrink-0 items-center justify-center rounded-full transition-all duration-150 group-hover:translate-x-0.5 ${colorCls} ${circleSizeClasses[size]}`}
      >
        <ArrowRight size={size === "xs" || size === "sm" ? 14 : 16} />
      </span>
    </>
  );

  if ("href" in props && props.href !== undefined) {
    const { href, ...rest } = props;
    return (
      <a href={href} className={wrapperClasses} {...rest}>
        {content}
      </a>
    );
  }

  return (
    <button
      className={wrapperClasses}
      {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {content}
    </button>
  );
}
