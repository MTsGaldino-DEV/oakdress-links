import { existsSync } from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import { Mrs_Saint_Delafield } from "next/font/google";
import Image from "next/image";
import { ArrowUpRight, Camera, Clock, Globe, MapPin, Percent, Ruler, Shirt, Sparkles, RefreshCw, Truck, Users } from "lucide-react";
import { CopyCoupon } from "@/components/copy-coupon";
import { InstagramIcon, WhatsappIcon } from "@/components/icons";
import heroPoster from "@/public/images/oakdress-hero-poster.webp";
import logo from "@/public/images/logo-oak.webp";
import logoWhite from "@/public/images/logo-oak-white.webp";
import { mapsQuery, site, SITE_URL, whatsappUrl, type Consultora } from "@/lib/site";

/*
  Link da bio do Instagram da Oak Dress: só direciona. Coluna de celular (480px), provador em vídeo no topo
  e, logo abaixo, o site e as situações que levam a cliente a chamar uma consultora.
  Sem GSAP/Lenis: só CSS (e um botão de copiar), para abrir na hora vindo do Instagram.
*/

export const metadata: Metadata = {
  title: "Oak Dress · Links",
  description:
    "Moda feminina em Governador Valadares/MG. Compre pelo site, fale com uma consultora ou visite a loja física.",
  alternates: { canonical: "/links" },
};

/*
  Vídeo do hero: loop de 12,6 s editado no EffectCraft (configuração em _work/hero.json) a partir dos dois
  vídeos de provador. Ordem: jeans e regata preta, vestido azul acetinado, conjunto jeans tomara que caia,
  vestido azul com bolsa caramelo. Grade levemente quente e um pouco mais escura numa camada de ajuste, para
  o nome em branco ler bem; flash em tom linho nas trocas de look, fusão na volta ao jeans, entra e sai do preto.
  Por baixo fica um quadro do próprio vídeo, que aparece na hora. Sem o arquivo, fica só o quadro.
*/
const HERO_VIDEO = "/video/oakdress-hero.mp4";
const hasHeroVideo = existsSync(path.join(process.cwd(), "public", HERO_VIDEO));

// UTM: no Analytics da loja, a visita vinda da bio aparece separada.
const utm = "utm_source=instagram&utm_medium=bio&utm_campaign=links";
const SITE = `${SITE_URL}/?${utm}`;
const SITE_NOVIDADES = `${SITE_URL}/novidades/?${utm}`;

const MSG_BIO = "Oi, Andressa! Vim pelo Instagram da Oak Dress e queria ajuda com uma peça.";

/*
  A cliente toca na própria situação e a conversa já começa com contexto, em vez do ciclo
  "clicou, perguntou o preço e sumiu". Poucas opções, alvos grandes.
  ponytail: cada situação vai para uma consultora fixa. Se a loja quiser dividir os contatos de outro jeito
  (rodízio, por horário), trocar aqui.
*/
const look = {
  titulo: "Me ajuda a montar um look",
  sub: "Evento, trabalho ou dia a dia. A consultora escolhe com você.",
  msg: (nome: string) =>
    `Oi, ${nome}! Vim pelo Instagram da Oak Dress e queria ajuda para montar um look.`,
};

const situacoes: {
  icon: typeof Camera;
  titulo: string;
  sub: string;
  href: string;
  acao: string;
}[] = [
  {
    icon: Camera,
    titulo: "Vi uma peça no Instagram",
    sub: "Mande o print: confirmamos cor e tamanho",
    href: whatsappUrl(
      "raquel",
      "Oi, Raquel! Vi uma peça no Instagram da Oak Dress e queria saber se tem no meu tamanho. Vou mandar o print.",
    ),
    acao: "Raquel",
  },
  {
    icon: Ruler,
    titulo: "Qual é o meu tamanho?",
    sub: "Medidas e caimento de cada peça",
    href: whatsappUrl(
      "andressa",
      "Oi, Andressa! Vim pelo Instagram da Oak Dress e queria ajuda para escolher o tamanho certo de uma peça.",
    ),
    acao: "Andressa",
  },
];

// A oferta exclusiva é o título do card; estes são os bônus.
const grupoPerks = ["Novidades primeiro", "Aviso das lives"];

const vantagens = [
  { icon: Sparkles, texto: "Pix ou até 4x sem juros" },
  { icon: Truck, texto: "Envio para todo o Brasil e exterior" },
  { icon: RefreshCw, texto: "Troca garantida" },
];

// Fontes públicas (Instagram e site, 12/12/2026). Seguidoras mudam com o tempo: revisar de vez em quando.
const METRICAS_CONFIRMADAS = true;
const metricas = [
  { valor: "38 mil", rotulo: "seguidoras no Instagram" },
  { valor: "4x", rotulo: "sem juros no site" },
  { valor: "Seg–Sáb", rotulo: "loja física aberta" },
];

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;
const NEW_TAB = <span className="sr-only"> (abre em nova aba)</span>;

const signature = Mrs_Saint_Delafield({ weight: "400", subsets: ["latin"], display: "swap" });

const label = "text-[0.68rem] font-semibold tracking-[0.26em] text-caramel uppercase";
const row =
  "group flex min-h-[72px] items-center gap-4 rounded-[20px] bg-cream px-5 py-4 ring-1 ring-oak/10 shadow-[0_8px_24px_-18px_rgb(74_52_32/0.5)] transition-[box-shadow,scale] duration-300 hover:ring-caramel/50 active:scale-[0.98]";
const rowIcon =
  "flex size-10 shrink-0 items-center justify-center rounded-full bg-sand/70 text-oak ring-1 ring-oak/10 transition-colors group-hover:bg-oak group-hover:text-cream";

function Row({ href, titulo, sub, icon }: { href: string; titulo: string; sub: string; icon: React.ReactNode }) {
  return (
    <a href={href} {...ext} className={row}>
      <span className="flex-1">
        <span className="block text-[1rem] font-semibold text-espresso">{titulo}</span>
        <span className="mt-0.5 block text-[0.82rem] text-mute">{sub}</span>
      </span>
      <span className={rowIcon}>{icon}</span>
      {NEW_TAB}
    </a>
  );
}

function ConsultoraBtn({ id }: { id: Consultora }) {
  const { nome } = site.consultoras[id];
  return (
    <a
      href={whatsappUrl(id, look.msg(nome))}
      {...ext}
      className="flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-cream text-[0.9rem] font-semibold text-espresso ring-1 ring-cream/40 transition-[opacity,scale] duration-300 hover:opacity-90 active:scale-[0.97]"
    >
      <WhatsappIcon className="size-4 text-caramel" />
      {nome}
      {NEW_TAB}
    </a>
  );
}

export default function Links() {
  return (
    <>
      {/* Desktop: o provador desfocado atrás do "celular". */}
      <div aria-hidden="true" className="fixed inset-0 -z-10 hidden sm:block">
        <Image src={heroPoster} alt="" fill sizes="100vw" className="scale-110 object-cover opacity-40 blur-2xl" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_30%,transparent,#f6f0e7_75%)]" />
      </div>

      <main
        id="conteudo-principal"
        className="mx-auto max-w-[480px] overflow-x-clip bg-linen sm:my-8 sm:overflow-clip sm:rounded-[32px] sm:shadow-[0_40px_120px_-40px_rgb(74_52_32/0.45)] sm:ring-1 sm:ring-oak/10"
      >
        {/* Curto de propósito: o site e as situações começam a aparecer na primeira tela. */}
        <header className="relative isolate flex min-h-[min(74svh,620px)] flex-col justify-end overflow-hidden rounded-b-[36px] px-5 pb-8">
          <div className="absolute inset-0 -z-10 animate-[hero-fade_1.6s_ease-out_both] motion-reduce:animate-none">
            <Image
              src={heroPoster}
              alt="Cliente experimentando calça jeans e regata preta no provador da Oak Dress"
              fill
              loading="eager"
              fetchPriority="high"
              sizes="(max-width: 480px) 100vw, 480px"
              className="object-cover object-top"
            />
            {hasHeroVideo && (
              // Decorativo e mudo; some com prefers-reduced-motion (fica o quadro).
              <video
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                poster={heroPoster.src}
                aria-hidden="true"
                className="absolute inset-0 size-full object-cover object-top motion-reduce:hidden"
              >
                <source src={HERO_VIDEO} type="video/mp4" />
              </video>
            )}
          </div>
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(42_29_19/0.55)_0%,transparent_22%,transparent_45%,rgb(42_29_19/0.7)_74%,rgb(42_29_19/0.92)_100%)]"
          />

          <div className="absolute inset-x-5 top-5 flex items-center justify-between">
            <Image src={logoWhite} alt="Oak Dress" className="h-11 w-auto drop-shadow-[0_2px_10px_rgb(42_29_19/0.5)]" priority />
            <a
              href={site.instagram.url}
              {...ext}
              className="flex size-10 items-center justify-center rounded-full bg-espresso/30 text-cream ring-1 ring-cream/25 backdrop-blur-md"
            >
              <InstagramIcon className="size-[18px]" />
              <span className="sr-only">Instagram {site.instagram.handle} (abre em nova aba)</span>
            </a>
          </div>

          <h1
            className={`${signature.className} signature text-center text-[clamp(3rem,14vw,3.8rem)] leading-none font-normal text-cream`}
          >
            Oak Dress
          </h1>
          <p className="mt-1 animate-[hero-rise_0.9s_ease-out_1.2s_both] text-center text-[0.7rem] font-medium tracking-[0.3em] text-caramel-soft uppercase motion-reduce:animate-none">
            Moda feminina
          </p>
          <p className="mx-auto mt-3 flex animate-[hero-rise_0.9s_ease-out_1.4s_both] items-center gap-2 rounded-full bg-cream/10 px-4 py-2 text-[0.82rem] font-semibold text-cream ring-1 ring-cream/30 backdrop-blur-sm motion-reduce:animate-none">
            <Truck aria-hidden="true" className="size-4 text-caramel-soft" />
            Enviamos para todo o Brasil e exterior
          </p>
        </header>

        <div className="px-5 pt-5">
          <dl className="grid grid-cols-3 divide-x divide-oak/10 border-y border-oak/10 py-4 text-center">
            {metricas.map(({ valor, rotulo }) => (
              <div key={rotulo} className="flex flex-col-reverse justify-end gap-1 px-2">
                <dt className="text-[0.68rem] leading-tight text-mute">{rotulo}</dt>
                <dd className="font-display text-[1.35rem] leading-none font-medium text-oak">{valor}</dd>
              </div>
            ))}
          </dl>
          {!METRICAS_CONFIRMADAS && (
            <p className="mt-2 text-center text-[0.62rem] text-mute/70">Números de exemplo, a confirmar.</p>
          )}
        </div>

        {/* Primeiro link e o de maior peso: a loja virtual, que faz as vezes de catálogo. */}
        <div className="px-5 pt-5">
          <a
            href={SITE}
            {...ext}
            className="group block rounded-[24px] bg-cream p-5 ring-2 ring-caramel shadow-[0_24px_50px_-26px_rgb(176_122_69/0.9)] transition-[box-shadow,scale] duration-300 hover:shadow-[0_28px_60px_-24px_rgb(176_122_69/1)] active:scale-[0.98]"
          >
            <span className="flex items-center justify-between gap-4">
              <span>
                <span className={`block ${label}`}>Loja virtual</span>
                <span className="mt-2 block font-display text-[1.9rem] leading-[1.05] font-normal text-espresso">
                  Compre pelo site
                </span>
              </span>
              <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-sand/70 text-oak ring-1 ring-oak/10">
                <Globe className="size-6" aria-hidden="true" />
              </span>
            </span>
            <span className="mt-2 block text-[0.88rem] leading-snug text-mute">
              Novidades, jeans e vestidos com preço e tamanho · Pix ou 4x sem juros
            </span>
            <span className="mt-4 flex h-[52px] items-center justify-center gap-2 rounded-full bg-espresso text-[0.95rem] font-semibold text-cream transition-opacity group-hover:opacity-90">
              Ver o catálogo
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </span>
            {NEW_TAB}
          </a>
        </div>

        <section aria-labelledby="ajuda-t" className="px-5 pt-10">
          <h2 id="ajuda-t" className={`reveal ${label}`}>
            Como podemos ajudar
          </h2>

          <ul className="mt-4 grid grid-cols-2 gap-2">
            {/* Destaque: o motivo mais comum. A cliente escolhe com qual consultora quer falar. */}
            <li className="reveal col-span-2">
              <div className="relative flex min-h-[200px] flex-col overflow-hidden rounded-[22px] bg-[radial-gradient(ellipse_at_100%_0%,rgb(217_180_138/0.45),transparent_60%),linear-gradient(160deg,#5a3f27,#2a1d13_75%)] p-4 text-cream ring-1 ring-oak/20">
                <span className="flex items-start justify-between">
                  <span className="flex size-11 items-center justify-center rounded-full bg-cream/10 text-caramel-soft ring-1 ring-caramel-soft/30">
                    <Shirt className="size-5" aria-hidden="true" />
                  </span>
                  <span className="rounded-full bg-cream/10 px-3 py-1.5 text-[0.62rem] font-bold tracking-[0.2em] text-caramel-soft uppercase ring-1 ring-caramel-soft/30">
                    Consultoria grátis
                  </span>
                </span>
                <span className="mt-auto block pt-6 font-display text-[1.75rem] leading-[1.05] font-light">
                  {look.titulo}
                </span>
                <span className="mt-1.5 block text-[0.82rem] leading-snug text-cream/70">{look.sub}</span>
                <span className="mt-4 block border-t border-cream/15 pt-3 text-[0.72rem] text-cream/60">
                  Fale com:
                </span>
                <div className="mt-2 flex gap-2">
                  <ConsultoraBtn id="raquel" />
                  <ConsultoraBtn id="andressa" />
                </div>
              </div>
            </li>

            {situacoes.map((s) => {
              const Icon = s.icon;
              return (
                <li key={s.titulo} className="reveal">
                  <a
                    href={s.href}
                    {...ext}
                    className="group relative flex h-full min-h-[196px] flex-col overflow-hidden rounded-[22px] bg-cream p-4 ring-1 ring-oak/10 shadow-[0_10px_30px_-22px_rgb(74_52_32/0.6)] transition-[box-shadow,scale] duration-300 hover:ring-caramel/50 active:scale-[0.98]"
                  >
                    <span className="flex size-11 items-center justify-center rounded-full bg-sand/70 text-oak ring-1 ring-oak/10">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <span className="mt-auto block pt-5 font-display text-[1.3rem] leading-[1.1] font-normal text-espresso">
                      {s.titulo}
                    </span>
                    <span className="mt-1.5 block text-[0.8rem] leading-snug text-mute">{s.sub}</span>
                    <span className="mt-4 flex items-center justify-between border-t border-oak/10 pt-3 text-[0.8rem] font-semibold text-espresso">
                      <span className="inline-flex items-center gap-2">
                        <WhatsappIcon className="size-4 text-caramel" />
                        {s.acao}
                      </span>
                      <ArrowUpRight
                        className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </span>
                    {NEW_TAB}
                  </a>
                </li>
              );
            })}

            {/* Grupo das Meninas: comunidade no WhatsApp. Destaque caramelo, diferente do card escuro e dos claros. */}
            <li className="reveal col-span-2">
              <a
                href={site.grupo}
                {...ext}
                className="group relative flex flex-col overflow-hidden rounded-[22px] bg-[radial-gradient(ellipse_at_0%_0%,rgb(255_250_243/0.55),transparent_55%),linear-gradient(150deg,#d9b48a,#b07a45_70%,#8f5f33)] p-5 text-espresso ring-1 ring-caramel/60 shadow-[0_24px_50px_-24px_rgb(176_122_69/0.9)] transition-[box-shadow,scale] duration-300 hover:shadow-[0_28px_60px_-22px_rgb(176_122_69/1)] active:scale-[0.98]"
              >
                <Percent
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-8 -bottom-6 size-44 rotate-[-12deg] text-cream/20"
                  strokeWidth={1.25}
                />
                <span className="flex items-start justify-between">
                  <span className="flex size-11 items-center justify-center rounded-full bg-cream/40 text-oak ring-1 ring-cream/60">
                    <Users className="size-5" aria-hidden="true" />
                  </span>
                  <span className="inline-flex shrink-0 items-center gap-2 rounded-full bg-espresso px-3 py-1.5 text-[0.6rem] font-bold tracking-[0.16em] whitespace-nowrap text-cream uppercase">
                    <span className="relative flex size-1.5" aria-hidden="true">
                      <span className="absolute inline-flex size-full animate-ping rounded-full bg-caramel-soft opacity-75 motion-reduce:animate-none" />
                      <span className="relative inline-flex size-1.5 rounded-full bg-caramel-soft" />
                    </span>
                    Só no grupo
                  </span>
                </span>
                <span className="relative mt-5 block font-display text-[1.9rem] leading-[1.05] font-normal">
                  Grupo das Meninas
                </span>
                <span className="relative mt-2 block max-w-[30ch] text-[0.88rem] leading-relaxed text-espresso/80">
                  No nosso grupo do WhatsApp você recebe{" "}
                  <strong className="rounded-md bg-espresso px-1.5 py-0.5 font-semibold whitespace-nowrap text-cream">
                    ofertas exclusivas
                  </strong>{" "}
                  antes de todo mundo.
                </span>
                <span className="relative mt-4 flex flex-wrap gap-1.5">
                  {grupoPerks.map((p) => (
                    <span key={p} className="rounded-full bg-cream/45 px-3 py-1 text-[0.72rem] font-semibold text-oak ring-1 ring-cream/60">
                      {p}
                    </span>
                  ))}
                </span>
                <span className="relative mt-5 flex h-12 items-center justify-center gap-2 rounded-full bg-espresso text-[0.9rem] font-semibold text-cream transition-opacity group-hover:opacity-90">
                  <WhatsappIcon className="size-4 text-caramel-soft" />
                  Entrar no grupo
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </span>
                {NEW_TAB}
              </a>
            </li>
          </ul>
        </section>

        {/*
          Único objeto que destoa: o cupom de primeira compra recortado como ingresso, escuro sobre a página clara.
        */}
        <section aria-labelledby="cupom-t" className="px-5 pt-12">
          <h2 id="cupom-t" className={`reveal ${label}`}>
            Primeira compra
          </h2>
          <div className="reveal relative mt-4 rounded-[24px] bg-oak text-cream shadow-[0_30px_80px_-30px_rgb(74_52_32/0.7)]">
            <div className="flex items-start justify-between px-6 pt-6">
              <div>
                <p className="text-[0.62rem] font-bold tracking-[0.26em] text-caramel-soft uppercase">Presente da casa</p>
                <p className="mt-2 font-display text-[1.9rem] leading-none font-light">Cupom de boas-vindas</p>
              </div>
            </div>

            <p className="mx-6 mt-5 rounded-2xl border-2 border-dashed border-caramel-soft/50 bg-espresso/30 py-4 text-center font-display text-[2.2rem] leading-none font-medium tracking-[0.22em] text-cream">
              {site.cupom}
            </p>

            <ul className="mt-5 px-6">
              {vantagens.map(({ icon: Icon, texto }) => (
                <li key={texto} className="flex items-center gap-3 border-t border-cream/10 py-3 text-[0.92rem]">
                  <Icon className="size-4 shrink-0 text-caramel-soft" aria-hidden="true" />
                  {texto}
                </li>
              ))}
            </ul>

            {/* Picote do ingresso: linha tracejada com dois recortes nas bordas. */}
            <div className="relative mt-2 border-t-2 border-dashed border-cream/20" aria-hidden="true">
              <span className="absolute -top-3 -left-3 size-6 rounded-full bg-linen" />
              <span className="absolute -top-3 -right-3 size-6 rounded-full bg-linen" />
            </div>

            <div className="px-6 pt-5 pb-6">
              <CopyCoupon code={site.cupom} href={SITE_NOVIDADES} />
              <p className="mt-3 text-center text-[0.75rem] text-cream/60">Cole o cupom no carrinho, antes de pagar.</p>
            </div>
          </div>
        </section>

        <section aria-labelledby="mais-t" className="px-5 pt-12">
          <h2 id="mais-t" className={`reveal ${label}`}>
            Mais
          </h2>
          <div className="reveal mt-4 grid gap-2">
            <Row
              href={`https://www.google.com/maps/search/?api=1&query=${mapsQuery}`}
              titulo="Visite a loja"
              sub={`${site.address.street} · ${site.address.district}, ${site.address.city}`}
              icon={<MapPin className="size-[18px]" aria-hidden="true" />}
            />
            <p className="flex items-center gap-2 px-5 text-[0.78rem] text-mute">
              <Clock className="size-3.5" aria-hidden="true" />
              {site.horario}
            </p>
            <Row
              href={site.trocas}
              titulo="Trocas e devoluções"
              sub="Peça a troca online, sem complicação"
              icon={<RefreshCw className="size-[18px]" aria-hidden="true" />}
            />
          </div>
        </section>

        {/* Botão fixo na zona do polegar (globals.css, .thumb-cta): entra depois da primeira tela. */}
        <a
          href={whatsappUrl("andressa", MSG_BIO)}
          {...ext}
          className="thumb-cta h-[52px] items-center justify-center gap-2.5 rounded-full bg-espresso text-[0.95rem] font-semibold text-cream shadow-[0_12px_40px_-8px_rgb(42_29_19/0.6)] active:scale-[0.97]"
        >
          <WhatsappIcon className="size-[18px] text-caramel-soft" />
          Falar com uma consultora
          {NEW_TAB}
        </a>

        <footer className="px-5 pt-14 pb-28 text-center">
          <Image src={logo} alt="Oak Dress" className="mx-auto h-12 w-auto opacity-80" />
          <p className="mt-3 font-display text-[0.95rem] font-light text-oak">{site.tagline}</p>
          <p className="mt-4 text-[0.68rem] tracking-[0.16em] text-mute uppercase">CNPJ {site.cnpj}</p>
          <a
            href={site.privacidade}
            {...ext}
            className="mt-2 inline-block text-[0.72rem] text-mute/80 underline underline-offset-2 hover:text-oak"
          >
            Política de privacidade
            {NEW_TAB}
          </a>
        </footer>
      </main>
    </>
  );
}
