/* =========================================================
   Agro Reis · dados do site e calculadora de protocolo
   Tudo que o time comercial pode querer mudar está no topo.
   ========================================================= */

// Número que recebe todas as mensagens do site (DDI + DDD + número, só dígitos).
// CONFIRMAR com o Gerson/Hugo qual número vai atender o site.
const WHATSAPP = "556492927743";

const IMG = "https://linn01mstr1r92oprod.dxcloud.episerver.net/globalassets/international/";

const LELY = [
  { kind: "Ordenha automática", name: "Astronaut A5 Next", wide: true,
    text: "A vaca escolhe a hora de ser ordenhada. O robô limpa, ordenha e trata o teto sozinho, e entrega os dados de cada animal em tempo real.",
    img: IMG + "images---solution-product-or-service/lint---solutions/milking/astronaut-a5-next/product-slider/lely-astronaut-a5-next---cow-being-milked.jpg" },
  { kind: "Gestão da fazenda", name: "Horizon", wide: true,
    text: "Software que junta produção, saúde, reprodução e alimentação num só lugar e avisa no celular o que precisa de atenção hoje.",
    img: IMG + "images---careers/agriculture/horizon-on-phone-in-barn.jpg" },
  { kind: "Alimentação", name: "Juno",
    text: "Empurra o trato para perto do cocho dia e noite. Vaca comendo mais vezes, mais leite e menos sobra.",
    img: IMG + "images---solution-product-or-service/lint---solutions/feeding/juno/product-image-juno-lely-barn-2.jpg" },
  { kind: "Limpeza do barracão", name: "Discovery Collector",
    text: "Robô que recolhe o esterco do piso sozinho. Casco mais seco, teto mais limpo e menos mão de obra no rodo.",
    img: IMG + "images---solution-product-or-service/lint---solutions/manure/discovery-collector/product-image-discovery-collector-c2-clean-dirty-barn-close.jpg" },
  { kind: "Bezerras", name: "Calm",
    text: "Alimentador automático de bezerras: leite na temperatura e na quantidade certas, em porções ao longo do dia.",
    img: IMG + "images---solution-product-or-service/lint---solutions/feeding/calm/product-image-calm-lely-3.jpg" },
];

// Catálogo Kersia (fonte: grupokersia.com.br). "linha" define a aba.
const KERSIA = [
  { linha: "pre", name: "PREFOAM +", base: "Ácido salicílico + ácido lático (LSA®)", tag: "Espuma",
    text: "Pré-dipping econômico e eficaz. Com o copo espumador Kersia, cerca de 1,5 ml por vaca em cada ordenha." },
  { linha: "pre", name: "DERMISAN", base: "Limpeza + desinfecção", tag: "Com toalha",
    text: "Máxima higiene do teto antes da ordenha. Higieniza também as mãos do ordenhador e as toalhas. Para alto desafio." },
  { linha: "pre", name: "HYPRA'ZUR", base: "Higiene de toalhas de tecido", tag: "Toalhas",
    text: "Age fundo na fibra, higieniza e branqueia as toalhas, que voltam prontas para a próxima ordenha." },
  { linha: "pre", name: "MAXI CONTACT", base: "Ácido lático", tag: "Espuma",
    text: "Higiene e hidratação do ácido lático com consumo reduzido, porque é aplicado em espuma. Linha Kersia Classic." },
  { linha: "pre", name: "PRIMA CONTACT", base: "Clorexidina", tag: "Espuma",
    text: "A eficiência da clorexidina sem agredir o teto, com aplicação em espuma. Linha Kersia Classic." },

  { linha: "pos", name: "IODYPRO", base: "Iodo + emolientes e hidratantes", tag: "Uso geral",
    text: "Poder desinfetante do iodo sem ressecar nem rachar o teto. A escolha segura para a rotina." },
  { linha: "pos", name: "FILMADINE", base: "Desinfecção + ação cosmética", tag: "Alto desafio",
    text: "Referência em pós-dipping. Forte ação germicida, ideal para muito barro e sujeira ou tetos que pedem cuidado especial." },
  { linha: "pos", name: "HM VIR FILM +", base: "Higiene + óleo de menta + marcador", tag: "Fechamento",
    text: "A menta refresca e estimula o esfíncter a fechar mais rápido. Efeito marcador para conferir quais tetos foram tratados." },
  { linha: "pos", name: "GOLDEN MIX", base: "Dióxido de cloro", tag: "Película",
    text: "Forma película fina e de baixa aderência à sujeira. Mantém a pele do teto macia e íntegra." },
  { linha: "pos", name: "LACTO GOLD GREEN", base: "Ácido lático + salicílico + aloe vera + menta", tag: "Completo",
    text: "Produto completo da linha Kersia Classic, referência em qualidade de pós-dipping." },
  { linha: "pos", name: "LACTO GOLD", base: "Ácido lático + aloe vera + camomila", tag: "Hidratação",
    text: "Alta hidratação e efeito barreira, para quem tem teto ressecado e não abre mão da higiene." },
  { linha: "pos", name: "UDDERDIP", base: "Triclorocarbanilida", tag: "Econômico",
    text: "Economia com qualidade: higiene do teto sem abrir mão da hidratação." },

  { linha: "equip", name: "HYPROCLOR BR", base: "Alcalino clorado", tag: "Gordura e proteína",
    text: "Remove resíduos de gordura e proteína da ordenhadeira. Base do método de Alternância Diária." },
  { linha: "equip", name: "HYPRACID BR", base: "Ácido", tag: "Minerais",
    text: "Desincrusta resíduos minerais do circuito, com menos agressão a borrachas e mangueiras." },
  { linha: "equip", name: "DEPTAL U", base: "Limpeza manual", tag: "Tanque",
    text: "Limpeza manual do tanque de leite, utensílios e superfícies em geral." },
  { linha: "equip", name: "DEPTIL PA 5", base: "Sanitizante", tag: "Sanitização",
    text: "Sanitizante bactericida, fungicida e virucida para equipamentos e instalações." },
  { linha: "equip", name: "DAIRY NET", base: "Alcalino desincrustante", tag: "Instalações",
    text: "Limpeza pesada de pisos, azulejos, paredes, contenções e estruturas metálicas da sala de ordenha." },
  { linha: "equip", name: "ALCAPLUS · ACIDPLUS", base: "Alcalino clorado · ácido", tag: "Classic",
    text: "Dupla Kersia Classic para utensílios, tanques e sistemas CIP. Limpeza completa com ótimo custo." },
  { linha: "equip", name: "TOP PLUS · CLEAN PLUS", base: "Detergentes neutros", tag: "Classic",
    text: "Neutros espumantes e desengordurantes para limpeza manual de tanques, peças e superfícies." },

  { linha: "saude", name: "PODOCUR SV", base: "Saúde dos cascos", tag: "Pedilúvio",
    text: "Prevenção e tratamento de problemas de casco, com economia e mais produtividade no rebanho." },
  { linha: "saude", name: "HYDRAFEED", base: "Linha Hy-Diet", tag: "Suplemento",
    text: "Suplementação estratégica para hidratação e desempenho de bezerras e vacas leiteiras." },
  { linha: "saude", name: "LINHA BOLUS", base: "Linha Hy-Diet", tag: "Suplemento",
    text: "Bolus para suplementação de vacas em momentos críticos, reduzindo distúrbios e perdas." },
];

const TABS = [
  { id: "pre", label: "Pré-dipping" },
  { id: "pos", label: "Pós-dipping" },
  { id: "equip", label: "Ordenhadeira e instalações" },
  { id: "saude", label: "Cascos e suplementação" },
];

/* ---------------------------------------------------------
   Parâmetros da calculadora (valores de REFERÊNCIA).
   Revisar com o técnico Kersia antes de publicar.
   --------------------------------------------------------- */
const CALC = {
  dias: 30,
  embalagens: [5, 20, 50],                 // litros
  pre: {                                   // ml por vaca por ordenha
    "PREFOAM +": 1.5,                       // dado do fabricante (copo espumador)
    "MAXI CONTACT": 2,
    "DERMISAN": 5,
  },
  pos: { imersao: 8, roboSpray: 6 },       // ml por vaca por ordenha
  posPorDesafio: {
    normal:    { name: "IODYPRO",       why: "Desinfecção com iodo e hidratação para a rotina do dia a dia." },
    mastite:   { name: "HM VIR FILM +", why: "Ajuda o esfíncter a fechar mais rápido e marca os tetos tratados." },
    sujidade:  { name: "FILMADINE",     why: "Forte ação germicida para quando o barro e a sujeira apertam." },
    ressecado: { name: "LACTO GOLD",    why: "Alta hidratação e efeito barreira para recuperar a pele do teto." },
    economia:  { name: "UDDERDIP",      why: "Higiene com hidratação e o menor custo por vaca." },
  },
  lavagem: {
    aguaPadrao: { balde: 20, canalizada: 80, robo: 25 },   // litros por lavagem
    lavagensDia: { robo: 3 },                               // nas outras, 1 por ordenha
    concentracao: 0.005,                                    // 0,5% de produto na solução
  },
};

/* ---------- helpers ---------- */
const $ = (s, el = document) => el.querySelector(s);
const waLink = (msg) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
const fmt = (n) => n.toLocaleString("pt-BR", { maximumFractionDigits: n < 10 ? 1 : 0 });

function pack(litros) {
  const sizes = CALC.embalagens;
  const fit = sizes.find((s) => s >= litros);
  if (fit) return `1 embalagem de ${fit} L`;
  const big = sizes[sizes.length - 1];
  const n = Math.ceil(litros / big);
  return `${n} embalagens de ${big} L`;
}

/* ---------- WhatsApp links ---------- */
document.querySelectorAll(".js-wa").forEach((a) => {
  a.href = waLink(a.dataset.msg || "Olá! Vim pelo site da Agro Reis.");
  a.target = "_blank";
  a.rel = "noopener";
});

/* ---------- Lely ---------- */
$("#lely-grid").innerHTML = LELY.map((p) => `
  <article class="lcard ${p.wide ? "lcard--wide" : ""}">
    <img src="${p.img}" alt="Lely ${p.name}" loading="lazy">
    <div class="lcard__body">
      <span class="lcard__kind">${p.kind}</span>
      <h3>${p.name}</h3>
      <p>${p.text}</p>
      <a class="link-arrow" target="_blank" rel="noopener"
         href="${waLink(`Olá! Quero saber mais sobre o Lely ${p.name}.`)}">Quero saber mais</a>
    </div>
  </article>`).join("");

/* ---------- Kersia ---------- */
const tabsEl = $("#kersia-tabs");
const gridEl = $("#kersia-grid");

function renderKersia(id) {
  tabsEl.querySelectorAll(".tab").forEach((t) => t.setAttribute("aria-selected", t.dataset.id === id));
  const label = TABS.find((t) => t.id === id).label;
  gridEl.innerHTML = KERSIA.filter((p) => p.linha === id).map((p) => `
    <article class="kcard">
      <span class="kcard__line">${label}</span>
      <h3>${p.name}</h3>
      <span class="kcard__base">${p.base}</span>
      <p>${p.text}</p>
      <div class="kcard__foot">
        <a class="link-arrow" target="_blank" rel="noopener"
           href="${waLink(`Olá! Quero cotar o ${p.name} da Kersia.`)}">Cotar</a>
        <span class="kcard__tag">${p.tag}</span>
      </div>
    </article>`).join("");
}

tabsEl.innerHTML = TABS.map((t) =>
  `<button class="tab" role="tab" type="button" data-id="${t.id}">${t.label}</button>`).join("");
tabsEl.addEventListener("click", (e) => {
  const b = e.target.closest(".tab");
  if (b) renderKersia(b.dataset.id);
});
renderKersia("pre");

/* ---------- Calculadora ---------- */
const form = $("#calc-form");
const SIS_LABEL = { balde: "balde ao pé", canalizada: "ordenha canalizada", robo: "robô Lely" };

function read() {
  const d = new FormData(form);
  return {
    vacas: Math.max(1, Math.min(5000, parseInt(d.get("vacas"), 10) || 0)),
    ordenhas: parseInt(d.get("ordenhas"), 10),
    sistema: d.get("sistema"),
    desafio: d.get("desafio"),
    toalha: d.get("toalha") === "on",
    casco: d.get("casco") === "on",
    agua: parseInt(d.get("agua"), 10) || null,
    fazenda: (d.get("fazenda") || "").trim(),
  };
}

function compute(f) {
  const items = [];
  const doses = f.vacas * f.ordenhas * CALC.dias;   // aplicações por mês
  const L = (ml) => (doses * ml) / 1000;

  // 1. Pré-dipping
  if (f.sistema === "robo") {
    items.push({ step: "Pré-ordenha", name: "Escovas do Astronaut", note: "incluso no robô",
      why: "No robô Lely a limpeza e o estímulo do teto são feitos pelas escovas, sem pré-dipping manual." });
  } else {
    const name = f.toalha ? "DERMISAN" : (f.desafio === "economia" ? "MAXI CONTACT" : "PREFOAM +");
    const why = f.toalha
      ? "Limpa e desinfeta o teto com a toalha, e higieniza as mãos do ordenhador."
      : name === "PREFOAM +"
        ? "Espuma com LSA®: higiene alta com só 1,5 ml por vaca."
        : "Ácido lático em espuma, consumo baixo e teto hidratado.";
    items.push({ step: "Pré-dipping", name, litros: L(CALC.pre[name]), why });
    if (f.toalha) {
      items.push({ step: "Toalhas", name: "HYPRA'ZUR", note: "dose por lavagem",
        why: "Higieniza e branqueia as toalhas entre uma ordenha e outra." });
    }
  }

  // 2. Pós-dipping
  const pos = CALC.posPorDesafio[f.desafio];
  const mlPos = f.sistema === "robo" ? CALC.pos.roboSpray : CALC.pos.imersao;
  items.push({ step: f.sistema === "robo" ? "Pós-dipping (spray do robô)" : "Pós-dipping", name: pos.name, litros: L(mlPos), why: pos.why });

  // 3. Limpeza da ordenhadeira (Alternância Diária)
  const agua = f.agua || CALC.lavagem.aguaPadrao[f.sistema];
  const lavagensDia = CALC.lavagem.lavagensDia[f.sistema] || f.ordenhas;
  const solucaoMes = agua * lavagensDia * CALC.dias;
  const metade = (solucaoMes / 2) * CALC.lavagem.concentracao;
  items.push({ step: "Ordenhadeira · alcalino", name: "HYPROCLOR BR", litros: metade,
    why: "Tira gordura e proteína. Alterna com o ácido, dia sim, dia não." });
  items.push({ step: "Ordenhadeira · ácido", name: "HYPRACID BR", litros: metade,
    why: "Remove a pedra do leite (minerais) e preserva as borrachas." });

  // 4. Tanque
  items.push({ step: "Tanque e utensílios", name: "DEPTAL U", note: "conforme uso",
    why: "Limpeza manual do tanque de expansão e dos utensílios." });

  // 5. Cascos
  if (f.casco) {
    items.push({ step: "Cascos", name: "PODOCUR SV", note: "a definir na visita",
      why: "Pedilúvio para prevenção e tratamento. Frequência depende do grau do problema." });
  }
  return items;
}

function render() {
  const f = read();
  const items = compute(f);

  // toalha não se aplica a robô
  $("#t-toalha").classList.toggle("is-off", f.sistema === "robo");
  if (f.sistema === "robo") form.toalha.checked = false;

  $("#out-resumo").textContent = `${f.vacas} vacas · ${f.ordenhas}x/dia`;
  $("#out-list").innerHTML = items.map((i) => `
    <li class="${i.litros == null ? "is-note" : ""}">
      <span class="t-step">${i.step}</span>
      <span class="t-name">${i.name}</span>
      <span class="t-qty">${i.litros != null ? fmt(i.litros) + " L" : i.note}</span>
      <span class="t-why">${i.why}</span>
      <span class="t-pack">${i.litros != null ? pack(i.litros) : ""}</span>
    </li>`).join("");

  const total = items.reduce((s, i) => s + (i.litros || 0), 0);
  $("#out-total").textContent = `Total estimado: ${fmt(total)} L de produto por mês`;

  const linhas = items.map((i) =>
    `• ${i.name} (${i.step.toLowerCase()}): ${i.litros != null ? fmt(i.litros) + " L/mês" : i.note}`);
  const msg = [
    "Olá! Fiz a simulação de protocolo no site da Agro Reis.",
    f.fazenda ? `Fazenda: ${f.fazenda}` : null,
    `Rebanho: ${f.vacas} vacas em lactação, ${f.ordenhas} ordenhas/dia, ${SIS_LABEL[f.sistema]}.`,
    "",
    "Protocolo sugerido:",
    ...linhas,
    "",
    "Quero confirmar as quantidades e receber um orçamento.",
  ].filter((l) => l !== null).join("\n");
  $("#out-wa").href = waLink(msg);
  $("#out-wa").target = "_blank";
  $("#out-wa").rel = "noopener";
}

form.addEventListener("input", render);
form.addEventListener("change", render);
form.addEventListener("submit", (e) => e.preventDefault());
form.querySelectorAll("[data-step]").forEach((b) =>
  b.addEventListener("click", () => {
    const inp = form.vacas;
    inp.value = Math.max(1, (parseInt(inp.value, 10) || 0) + parseInt(b.dataset.step, 10));
    render();
  }));
render();
