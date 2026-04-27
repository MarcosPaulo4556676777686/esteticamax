import { MessageCircle } from "lucide-react";
import { cn } from "../lib/utils";

export function whatsappUrl(number, text) {
  const base = `https://wa.me/${number}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export function WhatsAppButton({
  number,
  text,
  children,
  className,
  variant = "solid",
  size = "md",
}) {
  const variants = {
    solid: "bg-wine text-white shadow-glow hover:bg-wineDeep",
    outline: "border border-gold/70 bg-white/70 text-wine hover:bg-white",
    soft: "bg-[#f3e3d7] text-wine hover:bg-[#edd7c8]",
  };

  const sizes = {
    md: "h-12 px-6 text-sm",
    lg: "h-14 px-7 text-base",
  };

  return (
    <a
      href={whatsappUrl(number, text)}
      target="_blank"
      rel="noreferrer"
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-300 hover:-translate-y-0.5",
        variants[variant],
        sizes[size],
        className,
      )}
    >
      <MessageCircle className="h-4 w-4" />
      <span>{children}</span>
    </a>
  );
}
