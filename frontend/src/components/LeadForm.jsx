import { useState } from "react";
import axios from "axios";
import { LoaderCircle } from "lucide-react";
import { leadDefaults } from "../lib/content";
import { getApiBaseUrl } from "../lib/runtime-config";
import { whatsappUrl } from "./WhatsAppButton";

export function LeadForm({ whatsappNumber }) {
  const [formData, setFormData] = useState(leadDefaults);
  const [status, setStatus] = useState({ type: "idle", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: "idle", message: "" });

    const interesse = formData.interesse?.trim() || "uma avaliacao personalizada";
    const text = `Ola! Meu nome e ${formData.nome}. Gostaria de saber mais sobre ${interesse}. Vim pelo site e quero continuar meu atendimento por aqui.`;

    window.open(whatsappUrl(whatsappNumber, text), "_blank", "noopener,noreferrer");

    try {
      const response = await axios.post(`${getApiBaseUrl()}/lead`, formData);
      setStatus({
        type: "success",
        message: response.data.message || "Solicitacao enviada com sucesso.",
      });
      setFormData(leadDefaults);
    } catch (error) {
      const message = error.response?.data?.message
        ? `${error.response.data.message} A conversa no WhatsApp ja foi aberta para voce continuar por la.`
        : "A conversa no WhatsApp ja foi aberta. Se o cadastro nao concluir no sistema, voce ainda pode continuar o atendimento por la.";
      setStatus({ type: "error", message });
    } finally {
      setIsSubmitting(false);
    }
  }

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  }

  return (
    <form onSubmit={handleSubmit} className="glass-card rounded-[2rem] p-6 shadow-panel sm:p-8">
      <div className="grid gap-4">
        <label className="grid gap-2 text-sm font-medium text-ink">
          Nome
          <input
            required
            name="nome"
            value={formData.nome}
            onChange={handleChange}
            className="h-12 rounded-2xl border border-[#e7d3c3] bg-white px-4 outline-none transition focus:border-gold"
            placeholder="Seu nome"
          />
        </label>
        <label className="grid gap-2 text-sm font-medium text-ink">
          O que voce deseja
          <textarea
            required
            name="interesse"
            value={formData.interesse}
            onChange={handleChange}
            className="min-h-28 rounded-2xl border border-[#e7d3c3] bg-white px-4 py-3 outline-none transition focus:border-gold"
            placeholder="Conte brevemente o tratamento ou resultado que voce procura"
          />
        </label>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-wine px-6 py-3 text-sm font-semibold text-white transition hover:bg-wineDeep disabled:cursor-not-allowed disabled:opacity-75"
      >
        {isSubmitting ? <LoaderCircle className="h-4 w-4 animate-spin" /> : null}
        Enviar para o WhatsApp
      </button>

      {status.message ? (
        <p
          className={`mt-4 text-sm ${
            status.type === "success" ? "text-emerald-700" : "text-wine"
          }`}
        >
          {status.message}
        </p>
      ) : null}
    </form>
  );
}
