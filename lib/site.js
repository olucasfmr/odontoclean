// Dados da clínica usados em todo o site. Itens marcados "placeholder" ainda precisam ser confirmados.

const whatsappNumber = "5571997203836";
const whatsappMessage = "Olá! Gostaria de agendar uma avaliação na Odontoclean.";

export const site = {
  name: "Odontoclean",
  tagline: "Odontologia especializada em Lauro de Freitas",
  yearsActive: "9",
  whatsapp: {
    display: "(71) 99720-3836",
    url: `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`,
  },
  phone: { display: "(71) 3027-2056", url: "tel:+557130272056" },
  instagram: { handle: "@odontocleanlauro", url: "https://www.instagram.com/odontocleanlauro/" },
  address: {
    street: "Praça João Thiago dos Santos, 59",
    district: "Centro, Lauro de Freitas - BA",
    zip: "42702-710",
    reference: "Próximo ao Bradesco do Centro",
  },
  // Placeholder: confirmar horários completos com a clínica (Google mostra fechamento às 17h).
  hours: [
    { days: "Segunda a sexta", time: "08h às 17h" },
    { days: "Sábado", time: "A confirmar" },
  ],
  maps: {
    url: "https://maps.app.goo.gl/YUPJcA1euEriE6AWA",
    embed: "https://www.google.com/maps?q=Odontoclean+Lauro+de+Freitas&ll=-12.8968139,-38.3243995&z=16&output=embed",
  },
  rating: { value: "4,8", count: 236 },
};

export const nav = [
  { label: "Início", href: "#inicio" },
  { label: "Sobre", href: "#sobre" },
  { label: "Tratamentos", href: "#tratamentos" },
  { label: "Resultados", href: "#resultados" },
  { label: "Avaliações", href: "#avaliacoes" },
  { label: "Equipe", href: "#equipe" },
  { label: "Contato", href: "#contato" },
];

export const treatments = [
  { title: "Implantes dentários", image: "/imagens/radiografia.png", alt: "Dentista mostrando uma radiografia panorâmica ao paciente", summary: "Substituição permanente de dentes perdidos, com aparência e mastigação naturais." },
  { title: "Estética dental", summary: "Clareamento, lentes e facetas para um sorriso mais harmônico." },
  { title: "Próteses", image: "/imagens/Consulta-2.png", alt: "Dentista explicando o tratamento com um modelo de arcada", summary: "Próteses fixas e removíveis feitas sob medida para o seu sorriso." },
  { title: "Ortodontia", image: "/imagens/Consulta-3.png", alt: "Dentista mostrando o escaneamento 3D da arcada na tela", summary: "Aparelhos fixos e alinhadores para corrigir a posição dos dentes." },
  { title: "Clínica geral", image: "/imagens/Exame-2.png", alt: "Dentista examinando uma paciente", summary: "Limpeza, restaurações e check-ups para manter a saúde bucal em dia." },
  { title: "Cirurgias", image: "/imagens/Exame.jpg", alt: "Dentista e auxiliar atendendo um paciente", summary: "Extração de siso e outros procedimentos com cuidado e sem pressa." },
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
