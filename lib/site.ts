// Dados da Oak Dress, tirados do Linktree, do site e do Instagram em 12/12/2026.

export const SITE_URL = "https://www.oakdress.com.br";

export const site = {
  name: "Oak Dress",
  tagline: "Vista-se com conforto e estilo",
  cnpj: "49.570.881/0001-75",
  email: "oakdress@gmail.com",
  instagram: {
    handle: "@oakdress.oficial",
    url: "https://www.instagram.com/oakdress.oficial/",
  },
  // Números do Linktree atual. O da Raquel tem 8 dígitos depois do DDD (sem o 9): confirmar com a cliente.
  consultoras: {
    raquel: { nome: "Raquel", number: "553398420115" },
    andressa: { nome: "Andressa", number: "5533998524473" },
  },
  grupo: "https://chat.whatsapp.com/I1t98wcnIB05vgjIIgV5zB",
  trocas: "https://oakdress.troque.app.br/",
  privacidade: `${SITE_URL}/politica-de-privacidade/`,
  cupom: "BEMVINDA",
  horario: "Seg a sex 9h–18h · Sáb 9h–13h",
  address: {
    street: "Rua Belo Horizonte, 471",
    district: "Centro",
    city: "Governador Valadares",
    state: "MG",
  },
} as const;

export type Consultora = keyof typeof site.consultoras;

export const mapsQuery = encodeURIComponent(
  `${site.address.street}, ${site.address.district}, ${site.address.city} - ${site.address.state}`,
);

/** Abre a conversa com a consultora e a mensagem já escrita. */
export function whatsappUrl(consultora: Consultora, text: string) {
  return `https://wa.me/${site.consultoras[consultora].number}?text=${encodeURIComponent(text)}`;
}
