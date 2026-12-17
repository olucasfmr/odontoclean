import { HeartHandshake, House, MapPin, Smile, Star, Toothbrush, Users } from "lucide-react";

// Dados da clínica usados em todo o site. Itens marcados "placeholder" ainda precisam ser confirmados.

const whatsappNumber = "5571997203836";

/** Link do WhatsApp com a mensagem pronta. Com `treatment`, a recepção já sabe o assunto. */
export function whatsappUrl(treatment?: string) {
  const subject = treatment ? ` sobre ${treatment.toLowerCase()}` : "";
  const message = `Olá! Gostaria de agendar uma avaliação${subject} na Odontoclean.`;
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const site = {
  name: "Odontoclean",
  tagline: "Dentista no Centro de Lauro de Freitas",
  // Fonte: Instagram da clínica ("+9 anos").
  yearsActive: "9",
  whatsapp: {
    display: "(71) 99720-3836",
    url: whatsappUrl(),
  },
  phone: { display: "(71) 3027-2056", url: "tel:+557130272056" },
  instagram: { handle: "@odontocleanlauro", url: "https://www.instagram.com/odontocleanlauro/" },
  address: {
    street: "Praça João Thiago dos Santos, 59",
    district: "Centro, Lauro de Freitas - BA",
    zip: "42702-710",
    reference: "Próximo ao Bradesco do Centro",
  },
  // Sem `time`, o site convida a consultar pelo WhatsApp. Sábado: aguardando a clínica confirmar.
  hours: [
    { days: "Segunda a sexta", time: "08h às 17h" },
    { days: "Sábado", time: null },
  ],
  maps: {
    url: "https://maps.app.goo.gl/YUPJcA1euEriE6AWA",
    latitude: -12.8968139,
    longitude: -38.3243995,
  },
  rating: { value: "4,8", count: 236 },
};

// A ordem segue a das seções na página: o menu usa isso para marcar a seção atual.
export const nav = [
  { label: "Início", href: "#inicio", icon: House },
  { label: "Sobre", href: "#sobre", icon: HeartHandshake },
  { label: "Tratamentos", href: "#tratamentos", icon: Toothbrush },
  { label: "Resultados", href: "#resultados", icon: Smile },
  { label: "Avaliações", href: "#avaliacoes", icon: Star },
  { label: "Equipe", href: "#equipe", icon: Users },
  { label: "Contato", href: "#contato", icon: MapPin },
];

// Os dois primeiros aparecem em destaque na seção de tratamentos.
export const treatments = [
  { id: "implantes", title: "Implantes dentários", image: "/imagens/radiografia.png", alt: "Dentista mostrando uma radiografia panorâmica ao paciente", summary: "Repõem dentes perdidos com um pino fixado no osso." },
  { id: "ortodontia", title: "Ortodontia", image: "/imagens/Consulta-3.png", alt: "Dentista mostrando o escaneamento 3D da arcada na tela", summary: "Aparelhos fixos e alinhadores para corrigir a posição dos dentes." },
  { id: "estetica-dental", title: "Estética dental", image: "/imagens/estetica-dental.png", alt: "Paciente sorrindo diante do espelho enquanto a dentista mostra uma escala de cores de dentes", summary: "Clareamento, lentes de contato dental e facetas." },
  { id: "proteses", title: "Próteses", image: "/imagens/Consulta-2.png", alt: "Dentista explicando o tratamento com um modelo de arcada", summary: "Próteses fixas e removíveis, feitas sob medida." },
  { id: "clinica-geral", title: "Clínica geral", image: "/imagens/Exame-2.png", alt: "Dentista examinando uma paciente", summary: "Limpeza, restaurações e check-ups para manter a saúde bucal em dia." },
  { id: "cirurgias", title: "Cirurgias", image: "/imagens/Exame.jpg", alt: "Dentista e auxiliar atendendo um paciente", summary: "Extração de siso e outros procedimentos cirúrgicos." },
];

// Simulações: os "depois" foram gerados por IA. Trocar por casos reais, com autorização dos pacientes, antes de publicar.
// Cada `id` tem duas fotos em public/procedimentos: `id`-antes.webp e `id`-depois.webp, com o mesmo enquadramento.
// `start` é onde a barra começa (% a partir da esquerda), para o problema tratado já aparecer no "antes".
export const cases = [
  { id: "lente", title: "Lentes de contato dental", start: 60, before: "Sorriso com espaço entre os dentes da frente", after: "O mesmo sorriso sem o espaço entre os dentes da frente" },
  { id: "implante", title: "Implante unitário", start: 70, before: "Sorriso com a falta de um dente superior", after: "O mesmo sorriso com o dente superior reposto" },
  { id: "clareamento", title: "Clareamento", start: 50, before: "Sorriso com dentes amarelados", after: "O mesmo sorriso com dentes mais claros" },
  { id: "protese", title: "Prótese protocolo", start: 50, before: "Boca sem os dentes superiores", after: "A mesma boca com prótese na arcada superior" },
];

// Avaliações reais copiadas do Google Maps (dez/2026). Adicione mais conforme quiser.
export const reviews = [
  {
    author: "Luiza Pinheiro Abdala",
    when: "há 3 meses",
    text: "Minha experiência na Odontoclean foi excelente! Fui à clínica para realizar a extração do siso e fiquei muito satisfeita com todo o atendimento. Mesmo estando um pouco nervosa, fui atendida com muita atenção, cuidado e profissionalismo. A dentista foi extremamente tranquila e cuidadosa durante todo o procedimento, que foi rápido e, para minha felicidade, não senti dor.\n\nToda a equipe da clínica está de parabéns pelo atendimento, pela organização e pelo cuidado com o paciente. É muito bom encontrar uma clínica que transmite confiança e demonstra tanta qualidade no que faz. Com certeza recomendo a Odontoclean e voltaria a ser atendida lá! ❤️",
  },
  {
    author: "Emanuelle Carioca",
    when: "há 7 meses",
    text: "Fui atendida pela dra. Andréa, super competente e especialmente habilidosa e compreensiva. Realmente tem o dom e dedicação para a profissão! Destaco também o atendimento da Jade que foi atenciosa e gentil durante o atendimento comercial. Satisfeita!!",
  },
  {
    author: "Maria Eduarda",
    when: "há 8 meses",
    text: "Tive uma experiência excelente nessa clínica! Desde o atendimento na recepção até o procedimento, tudo foi feito com muito cuidado, atenção e profissionalismo. A equipe é extremamente acolhedora e transmite muita confiança, o que faz toda diferença. O ambiente é limpo, organizado e confortável. Fiquei muito satisfeita com o resultado e com certeza voltarei sempre que precisar. Recomendo de olhos fechados!",
  },
];

// Placeholder: substituir pelos logos dos convênios aceitos.
export const insurers = ["Convênio 1", "Convênio 2", "Convênio 3", "Convênio 4", "Convênio 5", "Convênio 6"];
