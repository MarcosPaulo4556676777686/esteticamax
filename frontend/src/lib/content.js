import {
  BadgeCheck,
  Flower2,
  Gem,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
  Star,
  Stethoscope,
  TimerReset,
} from "lucide-react";

export const clinic = {
  name: "Débora Estética Avançada",
  instagram: "@estetic_dt",
  whatsapp: "5527997229547",
  whatsappLabel: "(27) 99722-9547",
  address: "Atendimento com hora marcada e experiência personalizada.",
};

export const authorityItems = [
  {
    icon: HeartHandshake,
    title: "Atendimento personalizado",
    description: "Cada paciente recebe um plano exclusivo, pensado para sua rotina e objetivos.",
  },
  {
    icon: Sparkles,
    title: "Tecnologia avançada",
    description: "Protocolos modernos combinados com ativos de alta performance e segurança clínica.",
  },
  {
    icon: Flower2,
    title: "Resultados naturais",
    description: "Realçamos sua beleza com leveza, equilíbrio e sofisticação estética.",
  },
];

export const services = [
  {
    name: "Protocolo Glow",
    description:
      "Pele hidratada, iluminada e revitalizada com um ritual facial completo para ocasiões especiais ou autocuidado contínuo.",
    price: "Sessão: R$ 120",
    packageInfo: "Pacote: R$ 470",
    extra: "Duração média: 1h20",
    buttonLabel: "Agendar no WhatsApp",
    icon: Sparkles,
    accent: "from-[#f2dccd] via-[#fff8f2] to-[#f7ece6]",
  },
  {
    name: "Microagulhamento com Ativos",
    description:
      "Estímulo inteligente da pele com ativos selecionados para textura, viço e renovação visível com segurança.",
    price: "Pacote: R$ 1100",
    packageInfo: "4x sem juros",
    extra: "Bônus incluso",
    buttonLabel: "Agendar no WhatsApp",
    icon: Stethoscope,
    accent: "from-[#f6e8dc] via-[#fff7ef] to-[#f2d2c9]",
  },
];

export const differentials = [
  {
    icon: ShieldCheck,
    title: "Segurança",
    description: "Protocolos criteriosos, avaliação detalhada e atenção aos mínimos detalhes.",
  },
  {
    icon: HeartHandshake,
    title: "Acolhimento",
    description: "Uma experiência elegante e humana, sem pressa, com escuta real.",
  },
  {
    icon: BadgeCheck,
    title: "Profissional qualificada",
    description: "Formação contínua, atualização constante e olhar clínico refinado.",
  },
  {
    icon: Gem,
    title: "Resultados reais",
    description: "Evolução visível com naturalidade, respeitando a identidade de cada paciente.",
  },
];

export const footerLinks = [
  { label: "Início", href: "#inicio" },
  { label: "Sobre", href: "#sobre" },
  { label: "Tratamentos", href: "#tratamentos" },
  { label: "Contato", href: "#contato" },
];

export const leadDefaults = {
  nome: "",
  interesse: "",
};

export const leadHighlights = [
  { icon: Star, text: "Avaliação estratégica para indicar o melhor protocolo" },
  { icon: TimerReset, text: "Retorno rápido para confirmar disponibilidade" },
  { icon: ShieldCheck, text: "Seus dados tratados com discrição e cuidado" },
];
