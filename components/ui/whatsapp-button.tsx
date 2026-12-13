import { MessageCircle } from "lucide-react";
import { whatsappHref } from "@/lib/whatsapp";

type Variant = "solid" | "outline";
type Size = "lg" | "sm";

const variants: Record<Variant, string> = {
  solid: "bg-whatsapp text-white hover:bg-whatsapp-strong",
  outline: "border-[1.5px] border-line text-ink hover:border-whatsapp-icon [&_svg]:text-whatsapp-icon",
};

const sizes: Record<Size, string> = {
  lg: "min-h-13 px-6 text-button",
  sm: "min-h-11 px-4 text-sm",
};

/**
 * The site's one call to action: opens WhatsApp with a ready-made message.
 * Green is reserved for these buttons (site-design).
 */
export function WhatsAppButton({
  message,
  children = "Chat on WhatsApp",
  variant = "solid",
  size = "lg",
  className = "",
}: {
  message?: string;
  children?: React.ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
}) {
  return (
    <a
      href={whatsappHref(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={`group inline-flex items-center justify-center gap-2.5 rounded-button font-semibold whitespace-nowrap transition-[background-color,border-color,scale] duration-(--duration-quick) active:scale-98 active:duration-(--duration-instant) ${variants[variant]} ${sizes[size]} ${className}`}
    >
      <MessageCircle
        aria-hidden="true"
        strokeWidth={1.8}
        className="size-5 shrink-0 transition-transform duration-(--duration-base) ease-enter group-hover:translate-x-0.5"
      />
      <span>{children}</span>
      <span className="sr-only"> (opens WhatsApp in a new tab)</span>
    </a>
  );
}
