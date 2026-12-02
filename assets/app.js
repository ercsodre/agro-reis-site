/* =========================================================
   Agro Reis · dados, calculadora e animações
   Tudo que o time comercial pode querer mudar está no topo.
   ========================================================= */

// Número que recebe as mensagens do site (55 + DDD + número, só dígitos).
// CONFIRMAR com o Gerson/Hugo qual número vai atender o site.
const WHATSAPP = "556492927743";

const IMG = "https://linn01mstr1r92oprod.dxcloud.episerver.net/globalassets/international/";

const LELY = [
  { kind: "Ordenha automática", name: "Astronaut A5 Next",
    text: "A vaca escolhe a hora de ser ordenhada. O robô limpa, ordenha e trata o teto sozinho, e entrega os dados de cada animal em tempo real.",
    img: IMG + "images---solution-product-or-service/lint---solutions/milking/astronaut-a5-next/product-slider/lely-astronaut-a5-next---cow-being-milked.jpg" },
  { kind: "Alimentação", name: "Juno",
    text: "Empurra o trato pra perto do cocho dia e noite. Vaca comendo mais vezes, mais leite e menos sobra.",
    img: IMG + "images---solution-product-or-service/lint---solutions/feeding/juno/product-image-juno-lely-barn-2.jpg" },
  { kind: "Limpeza do barracão", name: "Discovery Collector",
    text: "Recolhe o esterco do piso sozinho. Casco mais seco, teto mais limpo e menos gente no rodo.",
    img: IMG + "images---solution-product-or-service/lint---solutions/manure/discovery-collector/product-image-discovery-collector-c2-clean-dirty-barn-close.jpg" },
  { kind: "Bezerras", name: "Calm",
    text: "Alimentador automático de bezerras: leite na temperatura e na quantidade certas, em porções ao longo do dia.",
    img: IMG + "images---solution-product-or-service/lint---solutions/feeding/calm/product-image-calm-lely-3.jpg" },
  { kind: "Gestão da fazenda", name: "Horizon",
    text: "Produção, saúde, reprodução e alimentação num lugar só, com alerta no celular do que precisa de atenção hoje.",
    img: IMG + "images---careers/agriculture/horizon-on-phone-in-barn.jpg" },
];

// Catálogo Kersia (fonte: grupokersia.com.br), organizado pela rotina da ordenha.
const ETAPAS = [
  { id: "pre", title: "Pré-dipping", sub: "Antes de colocar a teteira.", items: [
    { name: "PREFOAM +", base: "Ácido salicílico + ácido lático (LSA®)", tag: "Espuma",
      text: "Pré-dipping econômico e eficaz. Com o copo espumador Kersia, cerca de 1,5 ml por vaca em cada ordenha." },
    { name: "DERMISAN", base: "Limpeza + desinfecção", tag: "Com toalha",
      text: "Máxima higiene do teto antes da ordenha. Higieniza também as mãos do ordenhador e as toalhas." },
    { name: "PRIMA CONTACT", base: "Clorexidina · Kersia Classic", tag: "Espuma",
      text: "A eficiência da clorexidina sem agredir o teto, com aplicação em espuma." },
  ]},
  { id: "pos", title: "Pós-dipping", sub: "Logo depois de tirar a teteira.", items: [
    { name: "IODYPRO", base: "Iodo + emolientes e hidratantes", tag: "Uso geral",
      text: "O poder desinfetante do iodo sem ressecar nem rachar o teto. A escolha segura pra rotina." },
    { name: "FILMADINE", base: "Desinfecção + ação cosmética", tag: "Alto desafio",
      text: "Referência em pós-dipping. Forte ação germicida pra muito barro e sujeira ou teto que pede cuidado especial." },
    { name: "HM VIR FILM +", base: "Higiene + óleo de menta + marcador", tag: "Fechamento",
      text: "A menta refresca e ajuda o esfíncter a fechar mais rápido. O efeito marcador mostra quais tetos foram tratados." },
    { name: "GOLDEN MIX", base: "Dióxido de cloro · Base + Activ", tag: "Película",
      text: "Forma uma película fina, de baixa aderência à sujeira, e mantém a pele do teto macia." },
    { name: "LACTO GOLD", base: "Ácido lático + aloe vera + camomila", tag: "Hidratação",
      text: "Alta hidratação e efeito barreira pra quem tem teto ressecado e não abre mão da higiene." },
    { name: "DUOSHIELD", base: "Linha Kersia", tag: "Pós-dipping",
      text: "Pós-dipping da linha Kersia. O consultor indica quando ele é a melhor escolha pro seu rebanho." },
  ]},
  { id: "lav", title: "Lavagem da ordenhadeira", sub: "Depois de cada ordenha, alternando os produtos.", items: [
    { name: "HYPROCLOR", base: "Alcalino clorado", tag: "Gordura e proteína",
      text: "Tira gordura e proteína do circuito. Base do método de Alternância Diária." },
    { name: "HYPRACID", base: "Ácido", tag: "Minerais",
      text: "Remove a pedra do leite e os resíduos minerais, com menos agressão a borrachas e mangueiras." },
    { name: "ALCAPLUS · ACIDPLUS", base: "Alcalino clorado · ácido · Kersia Classic", tag: "Classic",
      text: "Dupla pra utensílios, tanques e sistemas CIP. Limpeza completa com ótimo custo." },
    { name: "ROBOLIN · ROBOCID", base: "Alcalino não clorado · ácido fosfórico", tag: "Robô",
      text: "Dupla feita pro circuito do robô de ordenha: o alcalino limpa sem agredir borracha e silicone, o ácido tira o calcário." },
  ]},
  { id: "tan", title: "Tanque e instalações", sub: "Resfriador, utensílios, piso e paredes.", items: [
    { name: "DEPTAL U BR", base: "Limpeza manual", tag: "Tanque",
      text: "Limpeza manual do tanque de leite, utensílios e superfícies em geral." },
    { name: "DEPTIL", base: "Sanitizante", tag: "Sanitização",
      text: "Bactericida, fungicida e virucida para equipamentos e instalações." },
    { name: "DAIRY-NET", base: "Alcalino desincrustante", tag: "Instalações",
      text: "Limpeza pesada de piso, azulejo, parede, contenção e estrutura metálica da sala de ordenha." },
    { name: "NEUTRO PRO", base: "Detergente neutro", tag: "Limpeza manual",
      text: "Detergente neutro pra limpeza manual do dia a dia. O consultor orienta a diluição certa." },
    { name: "BOMBA DOSADORA HYPRED", base: "Equipamento", tag: "Dosagem",
      text: "Dosa o produto de lavagem na medida certa, sem desperdício e sem erro de mão." },
  ]},
  { id: "sau", title: "Cascos e nutrição", sub: "Saúde do rebanho fora da sala de ordenha.", items: [
    { name: "PODOCUR SV", base: "Saúde dos cascos", tag: "Pedilúvio",
      text: "Prevenção e tratamento de problemas de casco, com economia e mais produtividade." },
    { name: "HYDRAFEED", base: "Linha Hy-Diet", tag: "Suplemento",
      text: "Suplementação estratégica pra hidratação e desempenho de bezerras e vacas leiteiras." },
  ]},
];

/* ---------------------------------------------------------
   Calculadora — valores de REFERÊNCIA. Revisar com o técnico Kersia.
   --------------------------------------------------------- */
const CALC = {
  dias: 30,
  pre: { "PREFOAM +": 1.5, "DERMISAN": 5 },        // ml/vaca/ordenha (PREFOAM + = fabricante)
  pos: { imersao: 8, roboSpray: 6 },               // ml/vaca/ordenha
  posPorDesafio: {
    normal:    { name: "IODYPRO",       why: "Iodo com hidratação, pra rotina do dia a dia." },
    mastite:   { name: "HM VIR FILM +", why: "Ajuda o teto a fechar mais rápido e marca quem foi tratado." },
    sujidade:  { name: "FILMADINE",     why: "Ação germicida forte pra quando o barro aperta." },
    ressecado: { name: "LACTO GOLD",    why: "Hidratação e efeito barreira pra recuperar a pele do teto." },
    economia:  { name: "LACTO GOLD",    why: "Menor custo por litro da linha, sem abrir mão da hidratação." },
  },
  // dupla de lavagem por tipo de ordenha [alcalino, ácido]
  lavagemPorSistema: { balde: ["ALCAPLUS", "ACIDPLUS"], canalizada: ["HYPROCLOR", "HYPRACID"], robo: ["ROBOLIN", "ROBOCID"] },
  lavagem: { aguaPadrao: { balde: 20, canalizada: 80, robo: 25 }, lavagensDia: { robo: 3 }, concentracao: 0.005 },
};

/* ---------------------------------------------------------
   Tabela de preços (preço varejo, tabela 7/2023 enviada pelo Hugo).
   DESATUALIZADA: trocar pelos valores novos quando chegarem.
   q = tamanho da embalagem (kg ou L; na conta, 1 kg ≈ 1 L), p = preço em R$.
   p: 0 = sem preço na tabela → aparece "sob consulta".
   --------------------------------------------------------- */
const TABELA = "7/2023";
const PRECOS = {
  "PREFOAM +":     { un: "kg", emb: [{ q: 10, p: 409.57 }] },
  "DERMISAN":      { un: "kg", emb: [{ q: 22, p: 1591.61 }] },
  "IODYPRO":       { un: "kg", emb: [{ q: 23, p: 799.82 }] },
  "HM VIR FILM +": { un: "kg", emb: [{ q: 20, p: 855.20 }, { q: 80, p: 2310.00 }] },
  "FILMADINE":     { un: "kg", emb: [{ q: 22, p: 0 }] },
  "LACTO GOLD":    { un: "L",  emb: [{ q: 20, p: 564.99 }, { q: 50, p: 1051.37 }] },
  "HYPROCLOR":     { un: "kg", emb: [{ q: 60, p: 977.27 }] },
  "HYPRACID":      { un: "kg", emb: [{ q: 24, p: 618.86 }] },
  "ROBOLIN":       { un: "kg", emb: [{ q: 27, p: 1441.41 }] },
  "ROBOCID":       { un: "kg", emb: [{ q: 23, p: 1189.56 }] },
  "ALCAPLUS":      { un: "L",  emb: [{ q: 20, p: 434.24 }, { q: 50, p: 793.31 }] },
  "ACIDPLUS":      { un: "L",  emb: [{ q: 20, p: 456.08 }, { q: 50, p: 1198.89 }] },
};
// Preço só aparece com ?precos no link enquanto a tabela estiver desatualizada.
// Quando chegar a tabela nova, trocar para: const MOSTRAR_PRECOS = true;
const MOSTRAR_PRECOS = new URLSearchParams(location.search).has("precos");

// Cor do líquido de cada produto (lista e bombonas 3D)
const COR = {
  "PREFOAM +": "#EEDB8A", "DERMISAN": "#9FD3E6",
  "IODYPRO": "#8E3A12", "HM VIR FILM +": "#2FA35A", "FILMADINE": "#C0701F", "LACTO GOLD": "#E3B53A",
  "HYPROCLOR": "#5E9BDB", "HYPRACID": "#E0533F", "ROBOLIN": "#6FA8DC", "ROBOCID": "#D9634C",
  "ALCAPLUS": "#7FB3E0", "ACIDPLUS": "#E57B62",
};

/* ---------- helpers ---------- */
const $ = (s, el = document) => el.querySelector(s);
const waLink = (msg) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
const fmt = (n) => n.toLocaleString("pt-BR", { maximumFractionDigits: n < 10 ? 1 : 0 });
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

const brl = (n) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

/* Embalagens pra cobrir a quantidade, na combinação mais barata
   (ex.: 120 L de LACTO GOLD → 2 × 50 L + 1 × 20 L). */
function pack(name, qtd) {
  const t = PRECOS[name];
  if (!t) return null;
  const emb = [...t.emb].sort((a, b) => b.q - a.q);
  const big = emb[0], small = emb[emb.length - 1];
  let best = null;
  for (let nb = 0; nb <= Math.ceil(qtd / big.q); nb++) {
    const resto = Math.max(0, qtd - nb * big.q);
    const ns = emb.length > 1 ? Math.ceil(resto / small.q) : 0;
    if (emb.length === 1 && nb * big.q < qtd) continue;
    const custo = nb * big.p + (emb.length > 1 ? ns * small.p : 0);
    const vol = nb * big.q + (emb.length > 1 ? ns * small.q : 0);
    if (!best || custo < best.custo || (custo === best.custo && vol < best.vol)) best = { nb, ns, custo, vol };
  }
  const partes = [];
  if (best.nb) partes.push(`${best.nb} × ${big.q} ${t.un}`);
  if (emb.length > 1 && best.ns) partes.push(`${best.ns} × ${small.q} ${t.un}`);
  // tamanho/quantidade da maior embalagem usada, pras bombonas 3D
  const size = best.nb ? big.q : small.q, n = best.nb + (emb.length > 1 ? best.ns : 0);
  return { label: partes.join(" + "), custo: best.custo, semPreco: t.emb.some((e) => !e.p), size, n, un: t.un };
}

/* ---------- WhatsApp ---------- */
function wireWa(root = document) {
  root.querySelectorAll(".js-wa").forEach((a) => {
    a.href = waLink(a.dataset.msg || "Olá! Vim pelo site da Agro Reis.");
    a.target = "_blank"; a.rel = "noopener";
  });
}

/* ---------- Header ---------- */
const hdr = $("#hdr");
const onScroll = () => hdr.classList.toggle("is-solid", scrollY > innerHeight * 0.75);
addEventListener("scroll", onScroll, { passive: true }); onScroll();

/* ---------- Lely ---------- */
$("#lely-track").innerHTML = LELY.map((p) => `
  <article class="lp">
    <img src="${p.img}" alt="Lely ${p.name}" loading="lazy">
    <div class="lp__body">
      <span class="lp__kind">${p.kind}</span>
      <h3>${p.name}</h3>
      <p>${p.text}</p>
      <a target="_blank" rel="noopener" href="${waLink(`Olá! Quero saber mais sobre o Lely ${p.name}.`)}">Quero saber mais →</a>
    </div>
  </article>`).join("") + `
  <article class="lp lp--n">
    <h3>Não sabe por onde começar?</h3>
    <p>A gente vai até a fazenda, olha a estrutura e mostra o que faz sentido pro seu tamanho, do primeiro robô à fazenda toda automatizada.</p>
    <a class="btn btn--yolk js-wa" data-msg="Olá! Quero uma visita pra avaliar automação Lely na minha fazenda." href="#">Pedir uma avaliação</a>
  </article>`;

/* ---------- Kersia ---------- */
$("#ksnav").innerHTML = ETAPAS.map((e, i) =>
  `<li><a href="#k-${e.id}" data-id="${e.id}"><i>0${i + 1}</i>${e.title}</a></li>`).join("");
$("#kersia-steps").innerHTML = ETAPAS.map((e, i) => `
  <article class="kstep" id="k-${e.id}" data-id="${e.id}">
    <header class="kstep__head">
      <span class="kstep__num">0${i + 1}</span>
      <div><h3>${e.title}</h3><p>${e.sub}</p></div>
    </header>
    ${e.items.map((p) => `
      <div class="kprod">
        <h4>${p.name}</h4>
        <span class="kprod__base">${p.base}</span>
        <p>${p.text}</p>
        <div class="kprod__side">
          <span class="kprod__tag">${p.tag}</span>
          <a class="kprod__cta" target="_blank" rel="noopener" href="${waLink(`Olá! Quero cotar o ${p.name} da Kersia.`)}">Cotar</a>
        </div>
      </div>`).join("")}
  </article>`).join("");

const navLinks = [...document.querySelectorAll("#ksnav a")];
const setOn = (id) => navLinks.forEach((a) => a.classList.toggle("is-on", a.dataset.id === id));
setOn("pre");
const spy = new IntersectionObserver((ents) => {
  ents.forEach((en) => { if (en.isIntersecting) setOn(en.target.dataset.id); });
}, { rootMargin: "-40% 0px -55% 0px" });
document.querySelectorAll(".kstep").forEach((s) => spy.observe(s));

/* ---------- Calculadora ---------- */
const form = $("#calc-form");
const range = $("#f-range");
const SIS = { balde: "balde ao pé", canalizada: "ordenha canalizada", robo: "robô Lely" };

function read() {
  const d = new FormData(form);
  return {
    vacas: Math.max(1, Math.min(2000, parseInt(d.get("vacas"), 10) || 1)),
    ordenhas: parseInt(d.get("ordenhas"), 10),
    sistema: d.get("sistema"),
    desafio: d.get("desafio"),
    toalha: d.get("toalha") === "on",
    casco: d.get("casco") === "on",
    agua: parseInt(d.get("agua"), 10) || null,
    fazenda: (d.get("fazenda") || "").trim(),
    meses: parseInt(d.get("meses"), 10) || 1,
  };
}

function compute(f) {
  const items = [];
  const L = (ml) => (f.vacas * f.ordenhas * CALC.dias * ml) / 1000;

  if (f.sistema === "robo") {
    items.push({ step: "Pré-ordenha", name: "Escovas do robô", note: "incluso" });
  } else {
    const name = f.toalha ? "DERMISAN" : "PREFOAM +";
    items.push({ step: "Pré-dipping", name, litros: L(CALC.pre[name]) });
  }
  const pos = CALC.posPorDesafio[f.desafio];
  items.push({ step: f.sistema === "robo" ? "Pós-dipping no spray do robô" : "Pós-dipping", name: pos.name,
    litros: L(f.sistema === "robo" ? CALC.pos.roboSpray : CALC.pos.imersao), why: pos.why });

  const agua = f.agua || CALC.lavagem.aguaPadrao[f.sistema];
  const lav = CALC.lavagem.lavagensDia[f.sistema] || f.ordenhas;
  const metade = (agua * lav * CALC.dias / 2) * CALC.lavagem.concentracao;
  const [alc, aci] = CALC.lavagemPorSistema[f.sistema];
  items.push({ step: "Lavagem · alcalino", name: alc, litros: metade });
  items.push({ step: "Lavagem · ácido", name: aci, litros: metade });
  items.push({ step: "Tanque e utensílios", name: "DEPTAL U BR", note: "conforme uso" });
  if (f.casco) items.push({ step: "Cascos", name: "PODOCUR SV", note: "na visita" });

  items.forEach((i) => {
    if (i.litros == null) return;
    i.pack = pack(i.name, i.litros);                    // embalagem de 1 mês (bombonas 3D)
    i.periodo = pack(i.name, i.litros * f.meses);       // embalagens do período escolhido
    i.color = COR[i.name] || "#cccccc";
  });
  return items;
}

let lastTotal = 0;
function render() {
  const f = read();
  const items = compute(f);

  $("#t-toalha").classList.toggle("is-off", f.sistema === "robo");
  if (f.sistema === "robo") form.toalha.checked = false;

  const M = f.meses;
  const periodoTxt = M === 1 ? "1 mês" : `${M} meses`;
  $("#out-resumo").textContent = `${f.vacas} vacas · ${f.ordenhas}×/dia`;
  $("#out-plbl").textContent = M === 1 ? "Seu mês de ordenha" : `Sua ordenha em ${periodoTxt}`;
  $("#out-list").innerHTML = items.map((i) => {
    const qt = i.litros != null ? fmt(i.litros * M) + " L" : i.note;
    const pk = i.periodo ? i.periodo.label + (MOSTRAR_PRECOS ? (i.periodo.semPreco ? " · sob consulta" : " · " + brl(i.periodo.custo)) : "") : "";
    return `
    <li class="${i.litros == null ? "is-note" : ""}">
      <span class="dot" style="background:${i.color || "transparent"};${i.color ? "" : "border:1.5px solid rgba(255,255,255,.35)"}"></span>
      <span class="nm">${i.name}</span>
      <span class="qt">${qt}</span>
      <span class="st">${i.step}</span>
      <span class="pk">${pk}</span>
    </li>`;
  }).join("");

  const total = items.reduce((s, i) => s + (i.litros || 0), 0) * M;
  animateNumber($("#out-total"), lastTotal, total); lastTotal = total;

  // valor: soma das embalagens do período, dividida pelos meses (boleto mensal)
  const comPreco = items.filter((i) => i.periodo && !i.periodo.semPreco);
  const semPreco = items.filter((i) => i.periodo && i.periodo.semPreco).map((i) => i.name);
  const valorTotal = comPreco.reduce((s, i) => s + i.periodo.custo, 0);
  const box = $("#out-preco");
  box.hidden = !MOSTRAR_PRECOS;
  if (MOSTRAR_PRECOS) {
    $("#out-mes").textContent = brl(valorTotal / M);
    $("#out-ptotal").textContent = M === 1 ? "pagamento único" : `${M}× · total ${brl(valorTotal)}`;
    $("#out-pnota").textContent = `Tabela de referência ${TABELA}, sujeita a atualização.` +
      (semPreco.length ? ` ${semPreco.join(", ")} sob consulta, fora do valor.` : "") +
      " Itens “conforme uso” e “na visita” entram no orçamento final.";
  }

  const msg = [
    "Olá! Fiz a simulação no site da Agro Reis.",
    f.fazenda ? `Fazenda: ${f.fazenda}` : null,
    `Rebanho: ${f.vacas} vacas em lactação, ${f.ordenhas} ordenhas/dia, ${SIS[f.sistema]}.`,
    `Período: ${periodoTxt}.`,
    "", "Protocolo sugerido:",
    ...items.map((i) => `• ${i.name} (${i.step.toLowerCase()}): ${i.litros != null ? `${fmt(i.litros * M)} L (${i.periodo.label})` : i.note}`),
    MOSTRAR_PRECOS ? `\nEstimativa: ${brl(valorTotal / M)} por mês${M > 1 ? ` (${M}×, total ${brl(valorTotal)})` : ""}.` : null,
    "", "Quero confirmar as quantidades e receber um orçamento.",
  ].filter((l) => l !== null).join("\n");
  const wa = $("#out-wa"); wa.href = waLink(msg); wa.target = "_blank"; wa.rel = "noopener";

  // escala fixa do enchimento: o mesmo protocolo no máximo (600 vacas, 3 ordenhas),
  // assim o líquido sobe quando o consumo sobe e desce quando cai
  const ref = {};
  compute({ ...f, vacas: 600, ordenhas: 3 }).forEach((i) => { if (i.litros != null) ref[i.name] = i.litros; });
  window.__protocolo = items.filter((i) => i.litros != null)
    // raiz quadrada: rebanho pequeno ainda aparece na bombona, sem perder a ordem (mais litro = mais cheio)
    .map((i) => ({ ...i, fill: Math.sqrt(Math.min(1, i.litros / Math.max(ref[i.name] || i.litros, 0.001))) }));
  window.dispatchEvent(new CustomEvent("protocolo", { detail: window.__protocolo }));
}

function animateNumber(el, from, to) {
  if (reduced) { el.textContent = fmt(to); return; }
  const t0 = performance.now(), dur = 500;
  const tick = (t) => {
    const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
    el.textContent = fmt(from + (to - from) * e);
    if (k < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

function setVacas(v) {
  v = Math.max(1, Math.min(2000, v));
  form.vacas.value = v;
  range.value = Math.min(600, Math.max(5, v));
  render();
}
form.addEventListener("input", (e) => {
  if (e.target === range) return setVacas(parseInt(range.value, 10));
  if (e.target === form.vacas) range.value = Math.min(600, Math.max(5, parseInt(form.vacas.value, 10) || 5));
  render();
});
form.addEventListener("change", render);
$("#period").addEventListener("change", render);
form.addEventListener("submit", (e) => e.preventDefault());
form.querySelectorAll("[data-step]").forEach((b) =>
  b.addEventListener("click", () => setVacas((parseInt(form.vacas.value, 10) || 0) + parseInt(b.dataset.step, 10))));

wireWa();
render();

/* ---------- Manifesto: palavras ---------- */
const mt = $(".js-words");
mt.innerHTML = mt.textContent.trim().split(/\s+/).map((w) => `<span class="w">${w}</span>`).join(" ");

/* ---------- Animações (GSAP) ---------- */
if (window.gsap && window.ScrollTrigger && !reduced) {
  gsap.registerPlugin(ScrollTrigger);

  gsap.from(".hero__bg img", { scale: 1.18, duration: 2.2, ease: "power3.out" });
  gsap.from(".hero__title .ln > span", { yPercent: 105, duration: 1.1, ease: "power4.out", stagger: 0.12, delay: 0.15 });
  gsap.from([".hero__place", ".hero__foot", ".hero__brands"], { opacity: 0, y: 24, duration: 0.9, stagger: 0.1, delay: 0.55, ease: "power2.out" });
  gsap.to(".hero__bg img", { yPercent: 14, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });

  gsap.to(".manifest__text .w", { opacity: 1, stagger: 0.08, ease: "none",
    scrollTrigger: { trigger: ".manifest__text", start: "top 78%", end: "bottom 45%", scrub: true } });

  const mm = gsap.matchMedia();
  // trilho fixado só quando a tela tem altura pra caber os cards; senão vira arraste lateral (CSS)
  mm.add("(min-width: 901px) and (min-height: 600px)", () => {
    const track = $("#lely-track");
    const dist = () => track.scrollWidth - innerWidth;
    gsap.to(track, { x: () => -dist(), ease: "none",
      scrollTrigger: { trigger: ".lely__pin", start: "top top", end: () => "+=" + dist(), pin: true, scrub: 0.6, invalidateOnRefresh: true } });
  });

  gsap.utils.toArray(".kprod, .how__list li, .svc, .pillars li").forEach((el) =>
    gsap.from(el, { opacity: 0, y: 28, duration: 0.7, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 90%" } }));
} else {
  document.documentElement.classList.add("no-motion");
}

/* ---------- trilho Lely: arrastar com o mouse quando vira rolagem lateral ---------- */
(() => {
  const t = document.getElementById("lely-track");
  if (!t) return;
  let down = false, sx = 0, sl = 0, moved = false;
  t.addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "mouse" || getComputedStyle(t).overflowX !== "auto") return;
    down = true; moved = false; sx = e.clientX; sl = t.scrollLeft;
    t.style.scrollSnapType = "none"; t.style.cursor = "grabbing";
  });
  addEventListener("pointermove", (e) => {
    if (!down) return;
    const dx = e.clientX - sx;
    if (Math.abs(dx) > 4) moved = true;
    t.scrollLeft = sl - dx;
  });
  addEventListener("pointerup", () => {
    if (!down) return;
    down = false; t.style.cursor = ""; t.style.scrollSnapType = "";
  });
  // não abre o link se foi arraste
  t.addEventListener("click", (e) => { if (moved) { e.preventDefault(); moved = false; } }, true);
  t.addEventListener("dragstart", (e) => e.preventDefault());
})();
