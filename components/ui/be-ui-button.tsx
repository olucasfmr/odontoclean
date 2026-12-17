import type { ComponentProps } from "react";
import { ArrowIcon } from "@/components/shared";
import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "light" | "secondary" | "inverse" | "whatsapp";
export type ButtonSize = "md" | "icon";

interface ButtonStyleProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Mostra a seta num quadrado separado, ao lado do texto. */
  arrow?: boolean;
}

type LinkButtonProps = ButtonStyleProps &
  Omit<ComponentProps<"a">, "href"> & {
    href: string;
    /** Abre em nova aba. */
    external?: boolean;
  };

type NativeButtonProps = ButtonStyleProps & ComponentProps<"button"> & { href?: undefined; external?: undefined };

// `group-hover` só vale para a versão com seta, em que o link inteiro é o grupo.
const variantClass: Record<ButtonVariant, string> = {
  primary: "bg-brand-dark text-white hover:bg-brand group-hover:bg-brand",
  light: "bg-white text-brand-dark hover:bg-brand-soft group-hover:bg-brand-soft",
  secondary: "bg-brand-mist text-ink/80 hover:text-brand",
  inverse: "bg-brand-dark/60 text-white hover:bg-white hover:text-brand-dark",
  whatsapp: "bg-[#128C7E] text-white hover:bg-[#0E7A6E]",
};

const sizeClass: Record<ButtonSize, string> = {
  md: "min-h-11 px-5 big-text:px-3",
  icon: "size-11",
};

const pressClass =
  "touch-manipulation select-none [-webkit-tap-highlight-color:transparent] transition-[scale,background-color,color] duration-[160ms] ease-out active:scale-[0.97] motion-reduce:active:scale-100";

/** Botão do site. Com `href` vira um link de verdade; sem `href`, um `<button>`. */
export function Button({
  variant = "primary",
  size = "md",
  arrow = false,
  className,
  children,
  ...props
}: LinkButtonProps | NativeButtonProps) {
  const face = cn("flex items-center justify-center rounded-lg", variantClass[variant]);
  const classes = arrow
    ? cn("group inline-flex items-stretch gap-1 text-sm font-medium", pressClass, className)
    : cn("text-sm font-medium", pressClass, face, "inline-flex", sizeClass[size], className);
  const content = arrow ? (
    <>
      <span className={cn(face, sizeClass.md, "transition-colors")}>{children}</span>
      <span className={cn(face, "w-11 transition-colors")}>
        <ArrowIcon />
      </span>
    </>
  ) : (
    children
  );

  if (props.href !== undefined) {
    const { external, ...link } = props;
    return (
      <a {...(external && { target: "_blank", rel: "noopener noreferrer" })} {...link} className={classes}>
        {content}
      </a>
    );
  }
  return (
    <button type="button" {...props} className={classes}>
      {content}
    </button>
  );
}
