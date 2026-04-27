import { MessageCircleMore } from "lucide-react";
import { motion } from "framer-motion";
import { whatsappUrl } from "./WhatsAppButton";

export function FloatingWhatsApp({ number, text }) {
  return (
    <motion.a
      href={whatsappUrl(number, text)}
      target="_blank"
      rel="noreferrer"
      initial={{ opacity: 0, scale: 0.8, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 1.2, duration: 0.6 }}
      className="fixed bottom-5 right-5 z-50 inline-flex h-16 w-16 items-center justify-center rounded-full bg-wine text-white shadow-glow transition hover:scale-105 hover:bg-wineDeep"
      aria-label="Conversar no WhatsApp"
    >
      <MessageCircleMore className="h-7 w-7" />
    </motion.a>
  );
}
