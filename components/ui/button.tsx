import { cn } from "@/lib/utils";
import { type ReactNode, cloneElement, isValidElement } from "react";

type ButtonVariant = "primary" | "secondary" | "tertiary" | "text";
type ButtonSize = "lg" | "md";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
  asChild?: boolean;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary: [
    "bg-primary-500 text-white",
    "hover:bg-primary-600",
    "disabled:bg-primary-100 disabled:text-primary-300",
  ].join(" "),
  secondary: [
    "border border-primary-500 text-primary-500 bg-transparent",
    "hover:bg-primary-100",
  ].join(" "),
  tertiary: [
    "border border-neutral-200 text-neutral-900 bg-white",
    "hover:bg-neutral-50",
  ].join(" "),
  text: "text-primary-500 bg-transparent",
};

const sizeStyles: Record<ButtonSize, string> = {
  lg: "h-11 px-4 text-body font-medium rounded-md",
  md: "h-11 px-3 text-body font-medium rounded-md",
};

export function Button({
  variant = "primary",
  size = "lg",
  className,
  disabled,
  children,
  asChild = false,
  ...props
}: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2",
    "transition-colors duration-150",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2",
    "disabled:cursor-not-allowed disabled:pointer-events-none",
    variantStyles[variant],
    sizeStyles[size],
    className
  );

  if (asChild && isValidElement(children)) {
    const child = children as React.ReactElement<{ className?: string }>;
    return cloneElement(children, {
      className: cn(classes, child.props.className),
      ...(disabled && { "aria-disabled": true, tabIndex: -1 }),
      ...(props as object),
    } as never);
  }

  return (
    <button
      className={classes}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
}
