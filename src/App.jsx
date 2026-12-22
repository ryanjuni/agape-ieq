import React, { useState, useEffect, useMemo, useRef, useId } from "react";
import {
  Home, CalendarDays, BookOpen, Radio, Moon, Sun, Ticket,
  GraduationCap, Library, Copy, X, Plus, Search, MapPin, Navigation, Check,
  Square, Minus, ChevronLeft, ChevronRight, LogOut, Clock,
  Trash2, Sparkles, Loader2, QrCode, Share2, Wallet, Info, RefreshCw,
  Tv, User, Volume2, ClipboardList,
} from "lucide-react";

/* ========================================================================
   CONSTANTES CONFIGURÁVEIS
   ======================================================================== */
const CHURCH = "Igreja do Evangelho Quadrangular";
const CHURCH_SUB = "Vale das Acácias";
const ADDRESS_FULL = "Alameda das Peróbas, 315 - Cx 70 - Vale das Acacias, Ribeirão das Neves - MG, 33830-020";

const PIX_KEY = "00020126360014BR.GOV.BCB.PIX0114+55319914700755204000053039865802BR5923I.E.Q. VALE DAS ACACIAS6014RIB. DAS NEVES62150511IEQVALE2024630448CD";
// Coloque o arquivo 1000207151.png na pasta public/ do seu projeto para exibir a arte oficial.
const TITHE_QR_IMAGE = "/1000207151.png";
const BANK_INFO = {
  bank: "Banco do Brasil",
  code: "001",
  agency: "0001",
  account: "12345-6",
  favorecido: "Igreja do Evangelho Quadrangular — Vale das Acácias",
};
const DEMO_USER = { name: "Membro Ágape", email: "membro@gmail.com" };

const BIBLE_VERSIONS = ["NVT", "ARA", "ACF"];
const BIBLE_CODES = { NVT: ["NVT"], ARA: ["ARA"], ACF: ["ACF", "ACF11"] };
const EN_BOOKS = [
  "genesis","exodus","leviticus","numbers","deuteronomy","joshua","judges","ruth",
  "1 samuel","2 samuel","1 kings","2 kings","1 chronicles","2 chronicles","ezra","nehemiah",
  "esther","job","psalms","proverbs","ecclesiastes","song of songs","isaiah","jeremiah",
  "lamentations","ezekiel","daniel","hosea","joel","amos","obadiah","jonah",
  "micah","nahum","habakkuk","zephaniah","haggai","zechariah","malachi",
  "matthew","mark","luke","john","acts","romans","1 corinthians","2 corinthians",
  "galatians","ephesians","philippians","colossians","1 thessalonians","2 thessalonians",
  "1 timothy","2 timothy","titus","philemon","hebrews","james","1 peter","2 peter",
  "1 john","2 john","3 john","jude","revelation"
];

const THEMES = {
  light: { dark: false, bg: "#F3F1EC", card: "#FAF9F5", text: "#1E2924", muted: "#6B6A63", primary: "#146C4E", onPrimary: "#FFFFFF", border: "rgba(120,110,95,0.20)", soft: "rgba(20,108,78,0.09)", bar: "rgba(250,249,245,0.78)" },
  dark: { dark: true, bg: "#0F1412", card: "#19221E", text: "#E9F0EC", muted: "#93A69C", primary: "#34B88A", onPrimary: "#06140E", border: "rgba(52,184,138,0.18)", soft: "rgba(52,184,138,0.13)", bar: "rgba(25,34,30,0.80)" },
};

const DAILY_WORDS = [
  { t: "O Senhor é o meu pastor; nada me faltará.", r: "Salmos 23:1" },
  { t: "Deus amou o mundo de tal maneira que deu o seu Filho único, para que todo o que crê tenha a vida eterna.", r: "João 3:16" },
  { t: "Tudo posso naquele que me fortalece.", r: "Filipenses 4:13" },
  { t: "Lança sobre o Senhor o teu caminho; confia nele, e ele tudo fará.", r: "Salmos 37:5" },
  { t: "Não temas, porque eu estou contigo; não te assombres, pois eu sou o teu Deus.", r: "Isaías 41:10" },
  { t: "Vinde a mim, todos os que estais cansados e sobrecarregados, e eu vos aliviarei.", r: "Mateus 11:28" },
  { t: "As misericórdias do Senhor se renovam cada manhã; grande é a sua fidelidade.", r: "Lamentações 3:22-23" },
  { t: "Buscai primeiro o Reino de Deus e a sua justiça, e tudo o mais vos será acrescentado.", r: "Mateus 6:33" },
  { t: "O Senhor é a minha luz e a minha salvação; de quem terei medo?", r: "Salmos 27:1" },
  { t: "A paz vos deixo, a minha paz vos dou; não se turbe o vosso coração.", r: "João 14:27" },
  { t: "Sede fortes e corajosos; o Senhor, teu Deus, é contigo por onde quer que andares.", r: "Josué 1:9" },
  { t: "Permanecem a fé, a esperança e o amor; porém o maior destes é o amor.", r: "1 Coríntios 13:13" },
];

const EVENTS = [
  { id: 1, title: "Culto de Celebração", date: "2026-12-27", time: "18:30", place: "Templo Principal", price: 0 },
  { id: 2, title: "Noite de Louvor e Adoração", date: "2027-01-09", time: "19:30", place: "Templo Principal", price: 0 },
  { id: 3, title: "Retiro de Jovens", date: "2027-01-16", time: "08:00", place: "Chácara Recanto", price: 85 },
  { id: 4, title: "Café com Propósito", date: "2027-01-23", time: "09:00", place: "Espaço Kids", price: 15 },
  { id: 5, title: "Conferência de Famílias", date: "2027-02-06", time: "14:00", place: "Salão Social", price: 30 },
];

const STUDY = [
  { n: 1, t: "No princípio", s: "A criação dos céus e da terra: Deus como origem e propósito de todas as coisas (Gn 1–2)." },
  { n: 2, t: "A queda e a promessa", s: "O pecado entra no mundo, mas Deus já aponta a esperança da redenção (Gn 3)." },
  { n: 3, t: "Caim e Abel", s: "Adoração sincera, inveja e as consequências do coração endurecido (Gn 4)." },
  { n: 4, t: "Noé e a aliança", s: "Juízo, graça e o arco-íris como sinal da fidelidade de Deus (Gn 6–9)." },
  { n: 5, t: "O chamado de Abraão", s: "Sair sem saber para onde ir: a fé que obedece (Gn 12–15)." },
  { n: 6, t: "Isaque e Jacó", s: "A promessa passa de geração em geração, apesar das falhas humanas (Gn 25–32)." },
  { n: 7, t: "José no Egito", s: "O que foi mal intencionado, Deus transformou em bem (Gn 37–50)." },
];

const BASE_BOOKS = [
  { id: "b1", title: "Cristianismo Puro e Simples", author: "C. S. Lewis", text: "Uma defesa clara e acessível da fé cristã, nascida de palestras de rádio. Lewis explora a consciência moral, o arrependimento e o que significa seguir a Cristo na vida comum." },
  { id: "b2", title: "O Peregrino", author: "John Bunyan", text: "A jornada alegórica de Cristão rumo à Cidade Celestial, atravessando o Pântano do Desânimo, a Feira da Vaidade e o Vale da Sombra da Morte. Um clássico sobre perseverança." },
  { id: "b3", title: "Imitação de Cristo", author: "Tomás de Kempis", text: "Meditações simples e profundas sobre humildade, oração e devoção, convidando o leitor a seguir Jesus no cotidiano." },
  { id: "b4", title: "Confissões", author: "Santo Agostinho", text: "A autobiografia espiritual de Agostinho: da inquietação à descoberta de que o coração só descansa em Deus." },
  { id: "b5", title: "A Prática da Presença de Deus", author: "Irmão Lawrence", text: "Cartas e conversas de um monge cozinheiro que aprendeu a viver em comunhão com Deus em meio às tarefas comuns." },
  { id: "b6", title: "Em Seus Passos", author: "Charles M. Sheldon", text: "Uma congregação decide, por um ano, perguntar antes de cada decisão: o que Jesus faria? As vidas mudam." },
  { id: "b7", title: "Cartas de um Diabo a Seu Aprendiz", author: "C. S. Lewis", text: "Cartas fictícias de um demônio experiente a um sobrinho iniciante, revelando com ironia as pequenas tentações do dia a dia." },
  { id: "b8", title: "Sermões Selecionados", author: "C. H. Spurgeon", text: "Mensagens do príncipe dos pregadores sobre graça, arrependimento e a suficiência de Cristo." },
];

const SCHEDULE = [
  { day: 0, h: 9, m: 0, title: "Escola Bíblica Dominical", theme: "Ensino da Palavra", who: "Professores EBD" },
  { day: 0, h: 18, m: 30, title: "Culto de Celebração", theme: "Gratidão e adoração", who: "Equipe pastoral" },
  { day: 1, h: 19, m: 30, title: "Estudo Bíblico — Gênesis", theme: "Livro de Gênesis", who: "Equipe pastoral" },
  { day: 2, h: 19, m: 30, title: "Culto de Oração", theme: "Clamor e intercessão", who: "Ministério de Intercessão" },
  { day: 4, h: 19, m: 30, title: "Culto de Doutrina", theme: "Fundamentos da fé", who: "Equipe pastoral" },
  { day: 5, h: 19, m: 30, title: "Culto de Jovens", theme: "Geração com propósito", who: "Ministério de Jovens" },
  { day: 6, h: 18, m: 0, title: "Culto de Louvor", theme: "Adoração", who: "Ministério de Louvor" },
];
const DAYS = ["Domingo", "Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"];
const SERVICE_MIN = 120;

const BIBLE_BOOKS = [
  ["Gênesis", 50], ["Êxodo", 40], ["Levítico", 27], ["Números", 36], ["Deuteronômio", 34], ["Josué", 24], ["Juízes", 21], ["Rute", 4],
  ["1 Samuel", 31], ["2 Samuel", 24], ["1 Reis", 22], ["2 Reis", 25], ["1 Crônicas", 29], ["2 Crônicas", 36], ["Esdras", 10], ["Neemias", 13],
  ["Ester", 10], ["Jó", 42], ["Salmos", 150], ["Provérbios", 31], ["Eclesiastes", 12], ["Cantares", 8], ["Isaías", 66], ["Jeremias", 52],
  ["Lamentações", 5], ["Ezequiel", 48], ["Daniel", 12], ["Oseias", 14], ["Joel", 3], ["Amós", 9], ["Obadias", 1], ["Jonas", 4],
  ["Miqueias", 7], ["Naum", 3], ["Habacuque", 3], ["Sofonias", 3], ["Ageu", 2], ["Zacarias", 14], ["Malaquias", 4],
  ["Mateus", 28], ["Marcos", 16], ["Lucas", 24], ["João", 21], ["Atos", 28], ["Romanos", 16], ["1 Coríntios", 16], ["2 Coríntios", 13],
  ["Gálatas", 6], ["Efésios", 6], ["Filipenses", 4], ["Colossenses", 4], ["1 Tessalonicenses", 5], ["2 Tessalonicenses", 3],
  ["1 Timóteo", 6], ["2 Timóteo", 4], ["Tito", 3], ["Filemom", 1], ["Hebreus", 13], ["Tiago", 5], ["1 Pedro", 5], ["2 Pedro", 3],
  ["1 João", 5], ["2 João", 1], ["3 João", 1], ["Judas", 1], ["Apocalipse", 22],
];

const FALLBACK_VERSICULOS = {
  "0-1": { ref: "Gênesis 1 (início)", verses: [
    "No princípio, Deus criou os céus e a terra.",
    "A terra era informe e vazia, havia trevas sobre o abismo, e o Espírito de Deus se movia sobre as águas.",
    "Deus disse: “Haja luz”, e a luz passou a existir.",
    "Deus viu que a luz era boa e a separou das trevas.",
    "À luz chamou dia, e às trevas, noite. Houve tarde e manhã: o primeiro dia."
  ] },
  "18-1": { ref: "Salmos 1 (trecho)", verses: [
    "Feliz é quem não segue o conselho dos maus nem se assenta na roda dos zombadores.",
    "Seu prazer está na lei do Senhor, e nela medita dia e noite.",
    "Será como árvore plantada junto a ribeiros: dá fruto no tempo certo e suas folhas não murcham."
  ] },
  "18-23": { ref: "Salmos 23", verses: [
    "O Senhor é o meu pastor; nada me faltará.",
    "Ele me faz repousar em pastos verdejantes e me conduz a águas tranquilas.",
    "Restaura a minha alma e me guia pelos caminhos da justiça, por amor do seu nome.",
    "Ainda que eu ande pelo vale da sombra da morte, não temerei mal algum, pois tu estás comigo.",
    "Preparas uma mesa diante de mim na presença dos meus inimigos; o meu cálice transborda.",
    "Certamente a bondade e a misericórdia me seguirão todos os dias da minha vida, e habitarei na casa do Senhor para sempre."
  ] },
  "18-91": { ref: "Salmos 91 (trecho)", verses: [
    "Quem habita no abrigo do Altíssimo descansa à sombra do Todo-Poderoso.",
    "Direi do Senhor: ele é o meu refúgio e a minha fortaleza, o meu Deus em quem confio.",
    "Ele te cobrirá com as suas penas, e debaixo das suas asas encontrarás abrigo."
  ] },
  "19-3": { ref: "Provérbios 3 (trecho)", verses: [
    "Confia no Senhor de todo o coração e não te apoies no teu próprio entendimento.",
    "Reconhece-o em todos os teus caminhos, e ele endireitará as tuas veredas.",
    "Não sejas sábio aos teus próprios olhos; teme o Senhor e afasta-te do mal."
  ] },
  "22-40": { ref: "Isaías 40 (trecho)", verses: [
    "Consolai, consolai o meu povo, diz o vosso Deus.",
    "Os que esperam no Senhor renovam as suas forças; sobem com asas como águias, correm e não se cansam, caminham e não desfalecem."
  ] },
  "39-5": { ref: "Mateus 5 (trecho)", verses: [
    "Felizes os humildes de espírito, pois deles é o Reino dos céus.",
    "Felizes os que choram, pois serão consolados.",
    "Felizes os mansos, pois herdarão a terra.",
    "Felizes os misericordiosos, pois alcançarão misericórdia.",
    "Felizes os pacificadores, pois serão chamados filhos de Deus."
  ] },
  "42-3": { ref: "João 3 (trecho)", verses: [
    "Deus amou tanto o mundo que deu o seu Filho único, para que todo aquele que nele crê não pereça, mas tenha a vida eterna.",
    "Deus não enviou o Filho ao mundo para condená-lo, mas para que o mundo fosse salvo por meio dele."
  ] },
  "44-8": { ref: "Romanos 8 (trecho)", verses: [
    "Agora, já não há condenação para os que estão em Cristo Jesus.",
    "Sabemos que todas as coisas cooperam para o bem daqueles que amam a Deus.",
    "Nada poderá nos separar do amor de Deus que está em Cristo Jesus, nosso Senhor."
  ] },
  "45-13": { ref: "1 Coríntios 13 (trecho)", verses: [
    "Ainda que eu fale as línguas dos homens e dos anjos, se não tiver amor, serei como o sino que ressoa.",
    "O amor é paciente, é bondoso; não inveja, não se vangloria, não se orgulha.",
    "Permanecem a fé, a esperança e o amor; o maior deles, porém, é o amor."
  ] },
  "49-4": { ref: "Filipenses 4 (trecho)", verses: [
    "Alegrai-vos sempre no Senhor; outra vez digo: alegrai-vos.",
    "Não andeis ansiosos de coisa alguma; em tudo apresentai os vossos pedidos a Deus pela oração.",
    "A paz de Deus, que excede todo entendimento, guardará o vosso coração e a vossa mente em Cristo Jesus."
  ] },
};

const FONTS = {
  Moderna: "'Inter', system-ui, sans-serif",
  Clássica: "'Lora', Georgia, serif",
  Estudo: "'Merriweather', Georgia, serif",
  Elegante: "'Playfair Display', Georgia, serif",
  Editorial: "'Cormorant Garamond', Garamond, serif",
  Leve: "'Nunito', system-ui, sans-serif",
};
const SERIF = FONTS.Elegante;
const FONTS_URL = "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=Inter:wght@400;500;600;700&family=Lora:wght@400;500;600&family=Merriweather:wght@400;700&family=Nunito:wght@300;400;700&family=Playfair+Display:wght@500;600;700&display=swap";

/* ========================================================================
   UTILITÁRIOS
   ======================================================================== */
function useLocalStorage(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw !== null ? JSON.parse(raw) : initial;
    } catch { return initial; }
  });
  useEffect(() => {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* ignore */ }
  }, [key, value]);
  return [value, setValue];
}

const pad = (n) => String(n).padStart(2, "0");
const toISO = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const fmtDate = (iso) => { const [y, m, d] = iso.split("-"); return `${d}/${m}/${y}`; };
const uid = () => Math.random().toString(36).slice(2, 8).toUpperCase();
const hash = (s) => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
const brl = (v) => (v === 0 ? "Gratuito" : v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" }));

async function copyText(text) {
  try { await navigator.clipboard.writeText(text); return true; }
  catch {
    try {
      const ta = document.createElement("textarea");
      ta.value = text; document.body.appendChild(ta); ta.select();
      const ok = document.execCommand("copy"); document.body.removeChild(ta);
      return ok;
    } catch { return false; }
  }
}

function useNow(ms = 30000) {
  const [now, setNow] = useState(new Date());
  useEffect(() => { const i = setInterval(() => setNow(new Date()), ms); return () => clearInterval(i); }, [ms]);
  return now;
}

function useOnline() {
  const [on, setOn] = useState(typeof navigator === "undefined" ? true : navigator.onLine);
  useEffect(() => {
    const up = () => setOn(true);
    const down = () => setOn(false);
    window.addEventListener("online", up);
    window.addEventListener("offline", down);
    return () => { window.removeEventListener("online", up); window.removeEventListener("offline", down); };
  }, []);
  return on;
}

const isFramed = () => { try { return window.self !== window.top; } catch { return true; } };
let embedBlocked = false;
const blockedListeners = new Set();
if (typeof document !== "undefined") {
  document.addEventListener("securitypolicyviolation", (e) => {
    if (/^(frame|child)-src/.test(e.effectiveDirective || e.violatedDirective || "")) {
      embedBlocked = true;
      blockedListeners.forEach((fn) => fn(true));
    }
  });
}
function useEmbedBlocked() {
  const [blocked, setBlocked] = useState(embedBlocked);
  useEffect(() => { blockedListeners.add(setBlocked); return () => blockedListeners.delete(setBlocked); }, []);
  return blocked;
}

function getServiceStatus(now) {
  const nowMin = now.getDay() * 1440 + now.getHours() * 60 + now.getMinutes();
  let live = null, next = null, bestDelta = Infinity;
  SCHEDULE.forEach((s) => {
    const start = s.day * 1440 + s.h * 60 + s.m;
    const since = (nowMin - start + 10080) % 10080;
    if (since < SERVICE_MIN) live = s;
    const delta = (start - nowMin + 10080) % 10080;
    if (delta > 0 && delta < bestDelta) { bestDelta = delta; next = s; }
  });
  return { live, next };
}
const timeStr = (s) => `${pad(s.h)}:${pad(s.m)}`;

async function signInWithGoogle() {
  await new Promise((r) => setTimeout(r, 600));
  return DEMO_USER;
}

/* ---- Bíblia: APIs públicas otimizadas + cache ---- */
const bibleCache = new Map();
async function getJSON(url, timeoutMs = 4500) {
  const ctrl = new AbortController();
  const to = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const r = await fetch(url, { signal: ctrl.signal });
    if (!r.ok) throw new Error("http " + r.status);
    return await r.json();
  } finally { clearTimeout(to); }
}
const cleanVerses = (list) => {
  if (!Array.isArray(list) || !list.length) throw new Error("vazio");
  const out = list
    .map((v, idx) => ({
      n: Number(v.verse ?? v.number ?? idx + 1),
      text: String(v.text ?? v.content ?? "")
        .replace(/<S>.*?<\/S>|<sup>.*?<\/sup>/gi, "")
        .replace(/<[^>]+>/g, " ")
        .replace(/\s+/g, " ")
        .trim(),
    }))
    .filter((v) => v.text.length > 0);
  if (!out.length) throw new Error("vazio");
  return out;
};

async function fetchChapter(version, book, chapter) {
  const key = `${version}-${book}-${chapter}`;
  if (bibleCache.has(key)) return bibleCache.get(key);

  const codes = [...new Set([...(BIBLE_CODES[version] || [version]), "NVT", "ARA", "ACF"])];
  for (const code of codes) {
    try {
      const data = await getJSON(`https://bolls.life/get-text/${code}/${book + 1}/${chapter}/`, 4500);
      const res = { verses: cleanVerses(data), source: code === version ? version : code };
      bibleCache.set(key, res);
      return res;
    } catch { /* tenta o próximo código */ }
  }

  const ref = encodeURIComponent(`${EN_BOOKS[book]} ${chapter}`);
  const d = await getJSON(`https://bible-api.com/${ref}?translation=almeida&single_chapter_book_matching=indifferent`, 5000);
  const rawList = Array.isArray(d?.verses) && d.verses.length ? d.verses : d?.text ? [{ verse: 1, text: d.text }] : [];
  const res = { verses: cleanVerses(rawList), source: "Almeida" };
  bibleCache.set(key, res);
  return res;
}

/* ========================================================================
   ELEMENTOS VISUAIS
   ======================================================================== */
function Logo({ size = 64, color = "#F2D58B", bg = "transparent" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" aria-label="Ágape">
      <circle cx="50" cy="50" r="46" fill={bg} stroke={color} strokeWidth="3" />
      <path d="M50 22v56M30 42h40" stroke={color} strokeWidth="6" strokeLinecap="round" />
      <path d="M50 88C30 74 20 62 20 52c0-8 6-13 12-13 7 0 14 6 18 12 4-6 11-12 18-12 6 0 12 5 12 13 0 10-10 22-30 36z" fill={color} opacity="0.18" />
    </svg>
  );
}

const SCENE_PAL = [
  ["#3B1D0B", "#D9822B", "#FFE4A8"], ["#10243F", "#4A78B8", "#FFF3C9"], ["#14323A", "#2F7C8C", "#E5F4F1"], ["#1D3557", "#7DB3E0", "#FFFFFF"],
  ["#0D2F3A", "#2A8FA8", "#E3F6F5"], ["#401B1B", "#D9694B", "#FFE0B5"], ["#0B1030", "#3B3F8F", "#F5E9B8"], ["#2B1E3F", "#8E63B8", "#FFE2B8"],
  ["#12301F", "#4C8C5E", "#E8F3C4"], ["#4A2E12", "#D9A248", "#FFF1CC"], ["#0F2B3D", "#3B8EA5", "#D8EEF2"], ["#0A1F2E", "#2FA58A", "#C9F5E6"],
];

function Scene({ index }) {
  const i = index % 12;
  const [a, b, c] = SCENE_PAL[i];
  const id = `sg${i}-${useId().replace(/:/g, "")}`;
  let body = null;
  switch (i) {
    case 0:
      body = (<>
        <circle cx="300" cy="62" r="34" fill={c} opacity="0.9" />
        <path d="M0 200 Q120 170 230 195 T400 185 V240 H0Z" fill="#2A1406" opacity="0.8" />
        <g transform="translate(150 118)">
          {[...Array(14)].map((_, k) => { const ang = (k / 14) * Math.PI * 2; return <circle key={k} cx={Math.cos(ang) * 52} cy={Math.sin(ang) * 52} r="25" fill="#5B2E0F" />; })}
          <circle r="58" fill="#7A3E14" />
          <circle cx="-34" cy="-38" r="11" fill="#E8B46A" /><circle cx="34" cy="-38" r="11" fill="#E8B46A" />
          <ellipse cy="6" rx="38" ry="42" fill="#E8B46A" />
          <ellipse cy="24" rx="20" ry="15" fill="#F6D9A4" />
          <circle cx="-15" cy="-6" r="4" fill="#2A1406" /><circle cx="15" cy="-6" r="4" fill="#2A1406" />
          <path d="M-7 14 H7 L0 24Z" fill="#3B1D0B" />
          <path d="M0 24 V32 M0 32 Q-8 38 -14 33 M0 32 Q8 38 14 33" stroke="#3B1D0B" strokeWidth="2" fill="none" strokeLinecap="round" />
        </g></>);
      break;
    case 1:
      body = (<>{[...Array(16)].map((_, k) => <path key={k} d={`M200 -10 L${k * 28 - 40} 240 L${k * 28 - 12} 240Z`} fill={c} opacity="0.12" />)}
        <circle cx="200" cy="-4" r="70" fill={c} opacity="0.35" /><circle cx="200" cy="-4" r="36" fill={c} opacity="0.8" />
        <path d="M0 210 Q200 170 400 210 V240 H0Z" fill={a} /></>);
      break;
    case 2:
      body = (<><circle cx="290" cy="70" r="26" fill={c} opacity="0.9" />
        <path d="M0 190 L90 100 L170 170 L250 80 L340 175 L400 130 V240 H0Z" fill={b} opacity="0.8" />
        <path d="M0 215 L70 160 L150 205 L240 150 L320 210 L400 175 V240 H0Z" fill={a} /></>);
      break;
    case 3:
      body = (<>{[[80, 70, 1], [250, 50, 1.2], [310, 130, 0.9], [130, 150, 1.1]].map(([x, y, s], k) => (
        <g key={k} transform={`translate(${x} ${y}) scale(${s})`} fill={c} opacity="0.85"><ellipse rx="40" ry="14" /><ellipse cx="-18" cy="-10" rx="22" ry="14" /><ellipse cx="14" cy="-14" rx="26" ry="16" /></g>))}</>);
      break;
    case 4:
      body = (<><circle cx="200" cy="110" r="42" fill={c} />
        {[...Array(5)].map((_, k) => <path key={k} d={`M0 ${150 + k * 18} Q50 ${134 + k * 18} 100 ${150 + k * 18} T200 ${150 + k * 18} T300 ${150 + k * 18} T400 ${150 + k * 18} V240 H0Z`} fill={k % 2 ? a : b} opacity={0.35 + k * 0.13} />)}</>);
      break;
    case 5:
      body = (<><circle cx="200" cy="165" r="70" fill={c} opacity="0.35" /><circle cx="200" cy="165" r="44" fill={c} />
        <path d="M0 190 Q100 150 200 185 T400 175 V240 H0Z" fill={a} opacity="0.85" /><path d="M0 220 Q130 185 260 215 T400 205 V240 H0Z" fill="#1E0C0C" opacity="0.8" /></>);
      break;
    case 6:
      body = (<><circle cx="290" cy="64" r="28" fill={c} /><circle cx="302" cy="56" r="25" fill={a} />
        {[...Array(26)].map((_, k) => <circle key={k} cx={(k * 61) % 400} cy={(k * 37) % 150 + 8} r={(k % 3) * 0.6 + 0.8} fill={c} opacity="0.85" />)}
        <path d="M0 200 L70 150 L140 195 L230 130 L320 190 L400 160 V240 H0Z" fill="#06081C" opacity="0.9" /></>);
      break;
    case 7:
      body = (<><circle cx="200" cy="90" r="80" fill={c} opacity="0.12" />
        <path d="M200 70v90M170 96h60" stroke={c} strokeWidth="9" strokeLinecap="round" />
        <path d="M0 200 Q200 150 400 200 V240 H0Z" fill="#150B22" opacity="0.9" /></>);
      break;
    case 8:
      body = (<><circle cx="80" cy="60" r="22" fill={c} opacity="0.9" />
        {[...Array(11)].map((_, k) => { const x = 20 + k * 36, h = 60 + (k * 23) % 50; return <path key={k} d={`M${x} 240 L${x - 20} 240 L${x} ${240 - h - 40} L${x + 20} 240Z`} fill={k % 2 ? a : b} opacity="0.9" />; })}</>);
      break;
    case 9:
      body = (<><circle cx="300" cy="70" r="34" fill={c} />
        <path d="M0 170 Q100 120 200 165 T400 150 V240 H0Z" fill={b} opacity="0.85" /><path d="M0 215 Q120 170 240 210 T400 195 V240 H0Z" fill={a} /></>);
      break;
    case 10:
      body = (<><circle cx="200" cy="80" r="30" fill={c} /><path d="M0 120 L80 70 L150 110 L230 60 L310 105 L400 80 V125 H0Z" fill={a} opacity="0.9" />
        <rect y="125" width="400" height="115" fill={b} opacity="0.55" /><circle cx="200" cy="165" r="30" fill={c} opacity="0.35" />
        {[...Array(6)].map((_, k) => <path key={k} d={`M${60 + k * 50} ${140 + k * 14} h${60 - k * 4}`} stroke={c} strokeWidth="2" opacity="0.4" />)}</>);
      break;
    default:
      body = (<>{[...Array(26)].map((_, k) => <circle key={k} cx={(k * 53) % 400} cy={(k * 29) % 120 + 6} r="1.2" fill="#fff" opacity="0.8" />)}
        {[0, 1, 2].map((k) => <path key={k} d={`M0 ${100 + k * 26} C100 ${40 + k * 24} 220 ${160 + k * 10} 400 ${70 + k * 28}`} stroke={k === 1 ? c : b} strokeWidth="26" fill="none" opacity="0.35" strokeLinecap="round" />)}
        <path d="M0 220 L100 185 L200 215 L300 180 L400 210 V240 H0Z" fill="#040E16" /></>);
  }
  return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice">
      <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient></defs>
      <rect width="400" height="240" fill={`url(#${id})`} />
      {body}
    </svg>
  );
}

function BookCover({ book, big = false }) {
  const h = hash(book.title);
  const pal = [["#5B1F22", "#E8C98A"], ["#1E3A32", "#E7D7A3"], ["#1F2F4F", "#E9D9B0"], ["#4A2C17", "#F0DDB0"], ["#2F2447", "#EBD9A8"], ["#2C3B1B", "#EAD9A2"]][h % 6];
  const pattern = h % 3;
  const words = book.title.split(" ");
  const lines = []; let cur = "";
  words.forEach((w) => { if ((cur + " " + w).trim().length > 11 && cur) { lines.push(cur); cur = w; } else cur = (cur + " " + w).trim(); });
  if (cur) lines.push(cur);
  const shown = lines.slice(0, 4);
  return (
    <svg viewBox="0 0 120 170" className={big ? "w-40 shadow-xl rounded-md" : "w-full rounded-md shadow-md"}>
      <rect width="120" height="170" fill={pal[0]} />
      {pattern === 0 && [...Array(9)].map((_, k) => <path key={k} d={`M60 40 L${k * 15 - 8} 170`} stroke={pal[1]} strokeWidth="0.6" opacity="0.25" />)}
      {pattern === 1 && [...Array(6)].map((_, r) => [...Array(5)].map((__, c) => <path key={`${r}${c}`} d={`M${c * 26 + (r % 2) * 13} ${r * 30 + 15} l13 15 l-13 15 l-13 -15Z`} fill="none" stroke={pal[1]} strokeWidth="0.5" opacity="0.22" />))}
      {pattern === 2 && [...Array(6)].map((_, k) => <circle key={k} cx="60" cy="40" r={10 + k * 12} fill="none" stroke={pal[1]} strokeWidth="0.5" opacity="0.22" />)}
      <rect x="6" y="6" width="108" height="158" fill="none" stroke={pal[1]} strokeWidth="1.2" />
      <rect x="10" y="10" width="100" height="150" fill="none" stroke={pal[1]} strokeWidth="0.5" />
      <path d="M60 20v22M50 29h20" stroke={pal[1]} strokeWidth="2.2" strokeLinecap="round" />
      <g fontFamily="Georgia, serif" textAnchor="middle" fill={pal[1]}>
        {shown.map((l, i) => <text key={i} x="60" y={72 + i * 15} fontSize="12" fontWeight="bold">{l}</text>)}
        <line x1="40" y1="138" x2="80" y2="138" stroke={pal[1]} strokeWidth="0.6" />
        <text x="60" y="151" fontSize="7.5" fontStyle="italic">{book.author}</text>
      </g>
    </svg>
  );
}

/* ========================================================================
   COMPONENTES BASE
   ======================================================================== */
function Card({ t, children, className = "", style = {}, onClick }) {
  return (
    <div onClick={onClick} className={`rounded-3xl ${onClick ? "agape-lift cursor-pointer" : ""} ${className}`}
      style={{ background: t.card, border: `1px solid ${t.border}`, boxShadow: t.dark ? "inset 0 1px 0 rgba(255,255,255,0.05), 0 8px 24px rgba(0,0,0,0.35)" : "inset 0 1px 0 #fff, 0 2px 4px rgba(60,50,30,0.04), 0 10px 26px rgba(60,50,30,0.08)", ...style }}>
      {children}
    </div>
  );
}
function Btn({ t, children, onClick, variant = "solid", className = "", disabled }) {
  const style = variant === "solid" ? { background: t.primary, color: t.onPrimary } : { background: t.soft, color: t.primary };
  return (
    <button onClick={onClick} disabled={disabled} style={style}
      className={`rounded-2xl px-4 py-3 text-sm font-semibold flex items-center justify-center gap-2 active:scale-95 transition disabled:opacity-40 ${className}`}>
      {children}
    </button>
  );
}
function Modal({ t, onClose, children, sheet = false }) {
  return (
    <div onClick={onClose} className={`fixed inset-0 z-50 flex justify-center ${sheet ? "items-end" : "items-center p-4"}`} style={{ background: "rgba(0,0,0,0.6)", backdropFilter: "blur(4px)" }}>
      <div onClick={(e) => e.stopPropagation()} className={`w-full max-w-md max-h-[88vh] overflow-y-auto p-5 relative ${sheet ? "rounded-t-3xl pb-10 agape-sheet" : "rounded-3xl"}`}
        style={{ background: t.card, color: t.text, border: `1px solid ${t.border}` }}>
        {sheet && <div className="w-10 h-1.5 rounded-full mx-auto -mt-1 mb-2" style={{ background: t.border }} />}
        <button onClick={onClose} aria-label="Fechar" className="absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center z-10" style={{ background: t.soft, color: t.primary }}>
          <X size={18} />
        </button>
        {children}
      </div>
    </div>
  );
}
function ScreenHeader({ t, title, onBack, right }) {
  return (
    <div className="flex items-center gap-3 mb-5">
      <button onClick={onBack} aria-label="Voltar" className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: t.card, border: `1px solid ${t.border}`, color: t.primary }}>
        <ChevronLeft size={20} />
      </button>
      <h1 className="text-2xl font-bold flex-1">{title}</h1>
      {right}
    </div>
  );
}
function ThemeToggle({ t, dark, setDark }) {
  return (
    <button onClick={() => setDark(!dark)} aria-label="Alternar tema" className="w-11 h-11 rounded-full flex items-center justify-center"
      style={{ background: t.card, border: `1px solid ${t.border}`, color: t.primary }}>
      {dark ? <Sun size={20} /> : <Moon size={20} />}
    </button>
  );
}
function Chips({ t, items, value, onChange }) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-1">
      {items.map((f) => (
        <button key={f} onClick={() => onChange(f)} className="rounded-full px-4 py-2 text-xs font-semibold whitespace-nowrap"
          style={value === f ? { background: t.primary, color: t.onPrimary } : { background: t.card, color: t.primary, border: `1px solid ${t.border}` }}>{f}</button>
      ))}
    </div>
  );
}

/* ========================================================================
   LOGIN
   ======================================================================== */
function GoogleG({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 8 3l5.7-5.7C34 6.1 29.3 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 8 3l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.4 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35 26.7 36 24 36c-5.3 0-9.7-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  );
}

function Login({ onLogin }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const click = async () => {
    setLoading(true); setError("");
    try { onLogin(await signInWithGoogle()); }
    catch { setError("Não foi possível entrar agora. Tente novamente."); setLoading(false); }
  };
  const blob = (size, color, pos, anim) => ({ position: "absolute", width: size, height: size, borderRadius: "50%", background: color, filter: "blur(64px)", animation: anim, pointerEvents: "none", ...pos });
  return (
    <div className="agape-login" style={{ position: "relative", minHeight: "100vh", overflow: "hidden", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", boxSizing: "border-box", background: "linear-gradient(160deg,#06251C,#0B3A2B 55%,#0A2A20)", fontFamily: "'Inter', system-ui, sans-serif" }}>
      <style>{`
        @keyframes agapeDrift1{0%,100%{transform:translate(0,0) scale(1)}50%{transform:translate(40px,30px) scale(1.15)}}
        @keyframes agapeDrift2{0%,100%{transform:translate(0,0) scale(1)}50%{transform:translate(-50px,-20px) scale(1.2)}}
        @keyframes agapeDrift3{0%,100%{transform:translate(0,0)}50%{transform:translate(20px,-45px)}}
        @keyframes agapeSpin{to{transform:rotate(360deg)}}
      `}</style>
      <div style={blob(288, "rgba(242,213,139,0.20)", { top: -64, left: -64 }, "agapeDrift1 16s ease-in-out infinite")} />
      <div style={blob(320, "rgba(52,184,138,0.22)", { bottom: -80, right: -80 }, "agapeDrift2 19s ease-in-out infinite")} />
      <div style={blob(224, "rgba(255,255,255,0.07)", { top: "40%", left: "55%" }, "agapeDrift3 14s ease-in-out infinite")} />
      <div style={{ position: "relative", zIndex: 10, display: "flex", flexDirection: "column", alignItems: "center", width: "100%", maxWidth: 360 }}>
        <Logo size={96} />
        <h1 style={{ margin: "16px 0 0", fontSize: 40, fontWeight: 700, letterSpacing: "0.04em", color: "#F2D58B" }}>Ágape</h1>
        <button type="button" onClick={click} disabled={loading} aria-label="Continuar com o Google"
          style={{ marginTop: 56, width: "100%", minHeight: 56, display: "flex", alignItems: "center", justifyContent: "center", gap: 12, padding: "0 20px", borderRadius: 16, border: "none", background: "#FFFFFF", color: "#1F1F1F", fontSize: 16, fontWeight: 600, cursor: loading ? "default" : "pointer", opacity: loading ? 0.75 : 1, boxShadow: "0 8px 24px rgba(0,0,0,0.28)", fontFamily: "inherit" }}>
          {loading
            ? <span style={{ width: 20, height: 20, borderRadius: "50%", border: "3px solid #CCC", borderTopColor: "#146C4E", animation: "agapeSpin 0.8s linear infinite" }} />
            : <GoogleG />}
          <span>Continuar com o Google</span>
        </button>
        {error && <p style={{ marginTop: 16, fontSize: 14, textAlign: "center", color: "#FFD9A8" }}>{error}</p>}
      </div>
    </div>
  );
}

/* ========================================================================
   INÍCIO
   ======================================================================== */
function HomeScreen({ t, dark, setDark, user, goSub, goTab }) {
  const [open, setOpen] = useState(false);
  const [msg, setMsg] = useState("");
  const now = useNow();
  const dayNum = Math.floor((new Date(now.getFullYear(), now.getMonth(), now.getDate()) - new Date(now.getFullYear(), 0, 0)) / 86400000);
  const word = DAILY_WORDS[dayNum % 12];
  const scene = (dayNum + Math.floor(now.getHours() / 6)) % 12;
  const shareText = `“${word.t}” — ${word.r}`;
  const firstName = user.name.split(" ")[0];

  const flash = (m) => { setMsg(m); setTimeout(() => setMsg(""), 1800); }
  const doCopy = async () => flash((await copyText(shareText)) ? "Copiado!" : "Não foi possível copiar");
  const doShare = async () => {
    if (navigator.share) { try { await navigator.share({ text: shareText }); } catch { /* cancelado */ } return; }
    doCopy();
  };
  const round = { background: t.card, border: `1px solid ${t.border}`, color: t.primary };

  const goHome = () => goTab("home");

  return (
    <div>
      <div className="flex items-start justify-between mb-5">
        <div>
          <h1 className="text-4xl font-bold" style={{ fontFamily: SERIF }}>Início</h1>
          <p className="text-sm mt-1" style={{ color: t.muted }}>A paz do Senhor, {firstName}</p>
        </div>
        <div className="flex gap-2">
          <ThemeToggle t={t} dark={dark} setDark={setDark} />
          <button onClick={() => goTab("about")} aria-label="Minha conta" className="w-11 h-11 rounded-full flex items-center justify-center" style={round}><User size={20} /></button>
        </div>
      </div>

      <div onClick={() => setOpen(true)} className="agape-lift relative overflow-hidden rounded-3xl h-60 cursor-pointer" style={{ border: `1px solid ${t.border}`, boxShadow: "0 12px 30px rgba(0,0,0,0.16)" }}>
        <Scene index={scene} />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.72), rgba(0,0,0,0.05) 65%)" }} />
        <div className="absolute top-4 left-4 flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full text-white" style={{ background: "rgba(255,255,255,0.2)", backdropFilter: "blur(6px)" }}>
          <Sparkles size={14} /> Palavra do Dia
        </div>
        <div className="absolute bottom-0 p-5 text-white">
          <p className="text-lg leading-snug" style={{ fontFamily: SERIF }}>“{word.t}”</p>
          <p className="mt-2 text-sm opacity-85">{word.r}</p>
        </div>
      </div>

      <button onClick={() => goSub("live")} className="agape-lift w-full mt-4 rounded-3xl p-4 flex items-center gap-4 text-left text-white"
        style={{ background: "linear-gradient(120deg,#E5342B,#A8141F)", boxShadow: "0 10px 26px rgba(200,30,40,0.35)" }}>
        <span className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ background: "rgba(255,255,255,0.18)" }}><Radio size={24} /></span>
        <span className="flex-1">
          <span className="flex items-center gap-2 font-bold"><span className="w-2 h-2 rounded-full bg-white animate-pulse" /> Ao Vivo Agora</span>
          <span className="block text-sm opacity-90">Assista à transmissão</span>
        </span>
        <ChevronRight size={20} />
      </button>

      <div className="grid grid-cols-2 gap-3 mt-4">
        {[
          { f: () => goTab("agenda"), i: CalendarDays, l: "Agenda" },
          { f: () => goSub("events"), i: Ticket, l: "Eventos & Tickets" },
          { f: () => goSub("study"), i: GraduationCap, l: "Estudo Bíblico" },
          { f: () => goSub("library"), i: Library, l: "Biblioteca Virtual" },
          { f: () => goSub("cells"), i: ClipboardList, l: "Relatório de Células" },
        ].map(({ f, i: I, l }) => (
          <Card key={l} t={t} onClick={f} className="p-4 flex flex-col gap-3">
            <span className="w-11 h-11 rounded-2xl flex items-center justify-center" style={{ background: t.soft, color: t.primary }}><I size={22} /></span>
            <span className="text-sm font-semibold leading-tight">{l}</span>
          </Card>
        ))}
      </div>

      {open && (
        <Modal t={t} onClose={() => setOpen(false)}>
          <div className="pt-8 pb-2 text-center">
            <Sparkles size={26} style={{ color: t.primary }} className="mx-auto" />
            <p className="mt-4 text-2xl leading-relaxed" style={{ fontFamily: SERIF }}>“{word.t}”</p>
            <p className="mt-3 text-sm font-semibold" style={{ color: t.primary }}>{word.r}</p>
            <div className="flex gap-3 mt-6">
              <Btn t={t} onClick={doCopy} className="flex-1"><Copy size={18} /> Copiar</Btn>
              <Btn t={t} variant="soft" onClick={doShare} className="flex-1"><Share2 size={18} /> Compartilhar</Btn>
            </div>
            <p className="text-xs mt-3 h-4" style={{ color: t.primary }}>{msg}</p>
          </div>
        </Modal>
      )}
    </div>
  );
}

/* ========================================================================
   RELATÓRIO DE CÉLULAS
   ======================================================================== */
function CellsReportScreen({ t, back, user, reports, setReports }) {
  const today = toISO(new Date());
  const [form, setForm] = useState({
    cellName: "",
    leader: "",
    date: "",
    members: "",
    visitors: "",
    contact: "",
    sector: "",
    notes: "",
  });
  const [savedMsg, setSavedMsg] = useState("");
  const [copiedId, setCopiedId] = useState(null);

  const inputStyle = {
    background: t.soft,
    color: t.text,
    border: `1px solid ${t.border}`,
  };

  const totalMembers = reports.reduce((acc, r) => acc + Number(r.members || 0), 0);
  const totalVisitors = reports.reduce((acc, r) => acc + Number(r.visitors || 0), 0);

  const saveReport = (e) => {
    e.preventDefault();
    if (!form.cellName.trim() || !form.members) return;
    const item = {
      id: uid(),
      cellName: form.cellName.trim(),
      leader: form.leader.trim() || "Não informado",
      date: form.date || today,
      members: Number(form.members) || 0,
      visitors: Number(form.visitors) || 0,
      contact: form.contact.trim(),
      sector: form.sector.trim(),
      notes: form.notes.trim(),
      createdAt: new Date().toLocaleString("pt-BR"),
    };
    setReports([item, ...reports]);
    setForm({
      cellName: "",
      leader: "",
      date: "",
      members: "",
      visitors: "",
      contact: "",
      sector: "",
      notes: "",
    });
    setSavedMsg("Relatório salvo com sucesso!");
    setTimeout(() => setSavedMsg(""), 2500);
  };

  const copyReport = async (r) => {
    const text = [
      `RELATÓRIO DE CÉLULA — ${r.cellName}`,
      r.sector ? `Setor: ${r.sector}` : null,
      `Data: ${fmtDate(r.date)}`,
      `Líder: ${r.leader}`,
      r.contact ? `Contato: ${r.contact}` : null,
      `Membros presentes: ${r.members}`,
      `Visitantes: ${r.visitors}`,
      `Total de pessoas: ${r.members + r.visitors}`,
      r.notes ? `Observações: ${r.notes}` : null,
    ].filter(Boolean).join("\n");
    if (await copyText(text)) {
      setCopiedId(r.id);
      setTimeout(() => setCopiedId(null), 1800);
    }
  };

  return (
    <div>
      <ScreenHeader t={t} title="Relatório de Células" onBack={back} />

      <div className="grid grid-cols-3 gap-2.5 mb-4">
        {[
          { l: "Relatórios", v: reports.length },
          { l: "Membros", v: totalMembers },
          { l: "Visitantes", v: totalVisitors },
        ].map((s) => (
          <Card key={s.l} t={t} className="p-3 text-center">
            <p className="text-xl font-bold" style={{ color: t.primary }}>{s.v}</p>
            <p className="text-[11px] font-medium mt-0.5" style={{ color: t.muted }}>{s.l}</p>
          </Card>
        ))}
      </div>

      <Card t={t} className="p-5">
        <p className="text-xs font-bold uppercase tracking-wider mb-3" style={{ color: t.primary }}>Novo Relatório</p>
        <form onSubmit={saveReport} className="space-y-3">
          <input
            value={form.cellName}
            onChange={(e) => setForm({ ...form, cellName: e.target.value })}
            placeholder="Nome da célula *"
            className="w-full rounded-2xl px-4 py-3 text-sm outline-none"
            style={inputStyle}
          />
          <input
            value={form.leader}
            onChange={(e) => setForm({ ...form, leader: e.target.value })}
            placeholder="Líder responsável"
            className="w-full rounded-2xl px-4 py-3 text-sm outline-none"
            style={inputStyle}
          />
          <input
            type="date"
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
            className="w-full rounded-2xl px-4 py-3 text-sm outline-none"
            style={{ ...inputStyle, colorScheme: t.dark ? "dark" : "light" }}
          />
          <div className="grid grid-cols-2 gap-2.5">
            <input
              type="number"
              min="0"
              value={form.members}
              onChange={(e) => setForm({ ...form, members: e.target.value })}
              placeholder="Membros presentes *"
              className="w-full rounded-2xl px-4 py-3 text-sm outline-none"
              style={inputStyle}
            />
            <input
              type="number"
              min="0"
              value={form.visitors}
              onChange={(e) => setForm({ ...form, visitors: e.target.value })}
              placeholder="Visitantes"
              className="w-full rounded-2xl px-4 py-3 text-sm outline-none"
              style={inputStyle}
            />
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            <input
              type="tel"
              value={form.contact}
              onChange={(e) => setForm({ ...form, contact: e.target.value })}
              placeholder="Contato da célula"
              className="w-full rounded-2xl px-4 py-3 text-sm outline-none"
              style={inputStyle}
            />
            <input
              value={form.sector}
              onChange={(e) => setForm({ ...form, sector: e.target.value })}
              placeholder="Setor da célula"
              className="w-full rounded-2xl px-4 py-3 text-sm outline-none"
              style={inputStyle}
            />
          </div>
          <textarea
            value={form.notes}
            onChange={(e) => setForm({ ...form, notes: e.target.value })}
            placeholder="Observações e pedidos de oração"
            rows={3}
            className="w-full rounded-2xl px-4 py-3 text-sm outline-none resize-none"
            style={inputStyle}
          />
          <Btn t={t} className="w-full" disabled={!form.cellName.trim() || !form.members}>
            <Check size={18} /> Enviar relatório
          </Btn>
        </form>
        {savedMsg && (
          <div className="mt-3 rounded-2xl px-4 py-3 text-sm font-semibold flex items-center gap-2" style={{ background: t.soft, color: t.primary }}>
            <Check size={16} /> {savedMsg}
          </div>
        )}
      </Card>

      <h2 className="text-lg font-bold mt-7 mb-3">Histórico</h2>
      {reports.length === 0 && (
        <p className="text-sm text-center py-6" style={{ color: t.muted }}>Nenhum relatório enviado ainda.</p>
      )}
      <div className="space-y-3">
        {reports.map((r) => (
          <Card key={r.id} t={t} className="p-4">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="font-semibold truncate">{r.cellName}</p>
                <p className="text-xs mt-0.5" style={{ color: t.muted }}>
                  {fmtDate(r.date)} · {r.leader}{r.sector ? ` · ${r.sector}` : ""}
                </p>
              </div>
              <button
                onClick={() => setReports(reports.filter((x) => x.id !== r.id))}
                aria-label="Excluir relatório"
                style={{ color: t.muted }}
              >
                <Trash2 size={17} />
              </button>
            </div>
            <div className="grid grid-cols-3 gap-2 mt-3 text-center">
              <div className="rounded-xl py-2" style={{ background: t.soft }}>
                <p className="text-sm font-bold" style={{ color: t.primary }}>{r.members}</p>
                <p className="text-[10px]" style={{ color: t.muted }}>Membros</p>
              </div>
              <div className="rounded-xl py-2" style={{ background: t.soft }}>
                <p className="text-sm font-bold" style={{ color: t.primary }}>{r.visitors}</p>
                <p className="text-[10px]" style={{ color: t.muted }}>Visitantes</p>
              </div>
              <div className="rounded-xl py-2" style={{ background: t.soft }}>
                <p className="text-sm font-bold" style={{ color: t.primary }}>{r.members + r.visitors}</p>
                <p className="text-[10px]" style={{ color: t.muted }}>Total</p>
              </div>
            </div>
            {r.contact && (
              <p className="text-xs mt-2.5 font-medium" style={{ color: t.primary }}>Contato: {r.contact}</p>
            )}
            {r.notes && (
              <p className="text-xs mt-2 leading-relaxed" style={{ color: t.muted }}>{r.notes}</p>
            )}
            <Btn t={t} variant="soft" onClick={() => copyReport(r)} className="w-full mt-3 !py-2 text-xs">
              {copiedId === r.id ? <><Check size={14} /> Copiado!</> : <><Copy size={14} /> Copiar para WhatsApp</>}
            </Btn>
          </Card>
        ))}
      </div>
    </div>
  );
}

/* ========================================================================
   CULTO AO VIVO
   ======================================================================== */
function LiveScreen({ t, back }) {
  const now = useNow();
  const { live, next } = getServiceStatus(now);
  const online = useOnline();
  const blocked = useEmbedBlocked();
  const configured = Boolean(YT_EMBED) && !YT_EMBED.includes("SEU_CHANNEL_ID");
  const week = [...SCHEDULE].sort((a, b) => ((a.day - now.getDay() + 7) % 7) - ((b.day - now.getDay() + 7) % 7) || a.h - b.h);
  const current = live || next;

  return (
    <div>
      <ScreenHeader t={t} title="Transmissão" onBack={back} />
      <div className="rounded-3xl overflow-hidden aspect-video" style={{ background: "#07090A", boxShadow: "0 18px 40px rgba(0,0,0,0.35)" }}>
        {configured && online && !blocked ? (
          <iframe title="Transmissão ao vivo" src={YT_EMBED} className="w-full h-full" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen />
        ) : (
          <div className="w-full h-full min-h-[220px] flex flex-col items-center justify-center text-center px-6 text-white" style={{ background: "radial-gradient(circle at 50% 30%,#1D3A30,#07090A 75%)" }}>
            <Tv size={36} style={{ color: "#F2D58B" }} />
            <p className="mt-3 text-sm font-semibold">
              {!online ? "Sem conexão com a internet" : "Acompanhe a transmissão no YouTube"}
            </p>
            {live ? (
              <p className="mt-1 text-xs opacity-70">O culto está em andamento agora.</p>
            ) : next ? (
              <p className="mt-1 text-xs opacity-70">Próximo encontro: {DAYS[next.day]}, {timeStr(next)}</p>
            ) : null}
            <a
              href={YT_WATCH_URL}
              target="_blank"
              rel="noreferrer"
              className="mt-4 flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-bold"
              style={{ background: "#F2D58B", color: "#06251C" }}
            >
              <Tv size={16} /> Abrir transmissão
            </a>
          </div>
        )}
      </div>

      <div className="mt-4 flex items-center gap-2">
        {live && <span className="flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full text-white" style={{ background: "#D93025" }}><span className="w-2 h-2 rounded-full bg-white animate-pulse" /> AO VIVO</span>}
        <span className="text-xs font-bold px-3 py-1.5 rounded-full" style={{ background: t.soft, color: t.primary }}>HD</span>
        <a href={YT_WATCH_URL} target="_blank" rel="noreferrer" className="ml-auto text-xs font-semibold flex items-center gap-1.5 px-3 py-1.5 rounded-full" style={{ background: t.soft, color: t.primary }}><Tv size={14} /> YouTube</a>
      </div>
      <h2 className="mt-3 text-2xl font-bold" style={{ fontFamily: SERIF }}>{current.title}</h2>
      <p className="mt-1 flex items-center gap-1.5 text-sm" style={{ color: t.muted }}>
        <MapPin size={15} /> {CHURCH_SUB}{!live && ` · ${DAYS[next.day]}, ${timeStr(next)}`}
      </p>

      <h3 className="text-lg font-bold mt-6 mb-3">Programação Semanal</h3>
      <div className="space-y-2.5">
        {week.map((item) => {
          const today = item.day === now.getDay();
          return (
            <Card key={`${item.day}-${item.h}`} t={t} className="p-4 flex items-center gap-4" style={today ? { border: `1.5px solid ${t.primary}` } : {}}>
              <div className="w-14 text-center shrink-0">
                <p className="text-[11px] font-bold uppercase" style={{ color: t.primary }}>{DAYS[item.day].slice(0, 3)}</p>
                <p className="text-lg font-bold leading-tight">{timeStr(item)}</p>
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-sm">{item.title}</p>
                <p className="text-xs mt-0.5" style={{ color: t.muted }}>{item.theme} · {item.who}</p>
              </div>
              {today && <span className="text-[10px] font-bold px-2.5 py-1 rounded-full" style={{ background: t.primary, color: t.onPrimary }}>HOJE</span>}
            </Card>
          );
        })}
      </div>
    </div>
  );
}

/* ========================================================================
   AGENDA
   ======================================================================== */
function StaticMap({ dark, pin }) {
  const road = dark ? "#2C3A33" : "#FFFFFF";
  const block = dark ? "#1F2A25" : "#ECE8DD";
  const green = dark ? "#1F3A2C" : "#CFE3CB";
  const water = dark ? "#1B3140" : "#C6DCE8";
  const ink = dark ? "#E9E3D3" : "#1E2924";
  return (
    <svg viewBox="0 0 400 176" preserveAspectRatio="xMidYMid slice" aria-hidden="true" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
      <rect width="400" height="176" fill={road} />
      {[0, 1, 2, 3, 4].map((i) => [0, 1, 2].map((j) => (
        <rect key={`${i}${j}`} x={8 + i * 80} y={6 + j * 58} width="68" height="48" rx="7" fill={block} />
      )))}
      <rect x="248" y="62" width="68" height="48" rx="7" fill={green} />
      <rect x="8" y="122" width="68" height="48" rx="7" fill={green} />
      <path d="M-10 150 C 80 120, 160 190, 260 150 S 380 120, 420 150" stroke={water} strokeWidth="14" fill="none" strokeLinecap="round" opacity="0.85" />
      <path d="M-10 58 L 410 58 M-10 116 L 410 116" stroke={road} strokeWidth="4" opacity="0.9" />
      <text x="92" y="104" fontSize="8.5" fontFamily="Inter, sans-serif" fill={ink} opacity="0.55">Alameda das Peróbas</text>
      <ellipse cx="200" cy="108" rx="14" ry="4" fill="#000" opacity="0.18" />
      <path d="M200 52 C188 52 180 61 180 72 C180 86 200 106 200 106 C200 106 220 86 220 72 C220 61 212 52 200 52 Z" fill={pin} />
      <circle cx="200" cy="72" r="7.5" fill="#FFFFFF" />
    </svg>
  );
}

function MapCard({ t, query }) {
  const [copied, setCopied] = useState(false);
  const copyAddress = async () => {
    if (await copyText(ADDRESS_FULL)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };
  let mapQuery = String(query || "");
  try { mapQuery = decodeURIComponent(mapQuery); } catch { /* mantém a consulta original */ }
  const encodedQuery = encodeURIComponent(mapQuery);

  return (
    <div className="mt-4 rounded-2xl overflow-hidden" style={{ border: `1px solid ${t.border}` }}>
      <div className="agape-map-viewport" style={{ position: "relative", background: t.soft, overflow: "hidden" }}>
        <StaticMap dark={t.dark} pin={t.primary} />
      </div>

      <div className="p-3">
        <p className="font-semibold text-sm leading-tight">{CHURCH} • {CHURCH_SUB}</p>
        <p className="text-xs mt-1" style={{ color: t.muted }}>Alameda das Peróbas, 315 · Ribeirão das Neves - MG</p>
        <div className="grid grid-cols-3 gap-2 mt-3">
          <a
            href={`https://www.google.com/maps/dir/?api=1&destination=${encodedQuery}`}
            target="_blank"
            rel="noreferrer"
            className="rounded-2xl py-2.5 text-xs font-semibold flex flex-col items-center gap-1"
            style={{ background: t.primary, color: t.onPrimary }}
          >
            <Navigation size={16} /> Como chegar
          </a>
          <a
            href={`https://waze.com/ul?q=${encodedQuery}&navigate=yes`}
            target="_blank"
            rel="noreferrer"
            className="rounded-2xl py-2.5 text-xs font-semibold flex flex-col items-center gap-1"
            style={{ background: t.primary, color: t.onPrimary }}
          >
            <MapPin size={16} /> Waze
          </a>
          <button
            type="button"
            onClick={copyAddress}
            className="rounded-2xl py-2.5 text-xs font-semibold flex flex-col items-center gap-1"
            style={{ background: t.soft, color: t.primary }}
          >
            {copied ? <Check size={16} /> : <Copy size={16} />} {copied ? "Copiado!" : "Copiar"}
          </button>
        </div>
      </div>
    </div>
  );
}

const SLOTS = (() => {
  const out = [];
  for (let h = 8; h <= 20; h++) { out.push(`${pad(h)}:00`); if (h < 20) out.push(`${pad(h)}:30`); }
  return out;
})();
const TYPES = ["Discipulado", "Acompanhamento"];

function AgendaScreen({ t, user, appts, setAppts }) {
  const today = toISO(new Date());
  const [type, setType] = useState(TYPES[0]);
  const [date, setDate] = useState(() => {
    const n = new Date();
    if (n.getHours() < 20) return today;
    n.setDate(n.getDate() + 1);
    return toISO(n);
  });
  const [slot, setSlot] = useState(null);
  const [filter, setFilter] = useState("Todos");
  const [okMsg, setOkMsg] = useState("");

  const busy = useMemo(() => new Set(appts.filter((a) => a.date === date && a.status !== "cancelado").map((a) => a.time)), [appts, date]);
  const isPast = (s) => {
    if (date !== today) return false;
    const n = new Date(); const [h, m] = s.split(":").map(Number);
    return h * 60 + m <= n.getHours() * 60 + n.getMinutes();
  };
  useEffect(() => { setSlot(null); }, [date]);

  const confirm = () => {
    if (!slot) return;
    setAppts([{ id: uid(), type, date, time: slot, name: user.name, status: "agendado" }, ...appts]);
    setOkMsg(`${type} agendado para ${fmtDate(date)} às ${slot}`);
    setSlot(null);
    setTimeout(() => setOkMsg(""), 3000);
  };
  const setStatus = (id, status) => setAppts(appts.map((a) => (a.id === id ? { ...a, status } : a)));
  const list = appts.filter((a) => filter === "Todos" || a.type === filter).sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
  const q = ADDRESS_FULL;
  const statusColor = { agendado: t.primary, concluido: "#2E9D4F", cancelado: "#D5483D" };

  return (
    <div>
      <h1 className="text-4xl font-bold mb-5" style={{ fontFamily: SERIF }}>Agenda</h1>

      <Card t={t} className="p-5">
        <div className="flex gap-2">
          {TYPES.map((x) => (
            <button key={x} onClick={() => setType(x)} className="flex-1 rounded-2xl py-3 text-sm font-semibold transition"
              style={type === x ? { background: t.primary, color: t.onPrimary } : { background: t.soft, color: t.primary }}>{x}</button>
          ))}
        </div>
        <input type="date" value={date} min={today} onChange={(e) => e.target.value && setDate(e.target.value)}
          className="mt-4 w-full rounded-2xl px-4 py-3 text-sm outline-none" style={{ background: t.soft, color: t.text, border: `1px solid ${t.border}`, colorScheme: t.dark ? "dark" : "light" }} />
        <div className="grid grid-cols-4 gap-2 mt-4">
          {SLOTS.map((s) => {
            const off = busy.has(s) || isPast(s);
            return (
              <button key={s} disabled={off} onClick={() => setSlot(s)} className="rounded-xl py-2.5 text-sm font-medium transition disabled:opacity-35 disabled:line-through"
                style={slot === s ? { background: t.primary, color: t.onPrimary } : { background: t.soft, color: t.text }}>{s}</button>
            );
          })}
        </div>
        <p className="mt-4 text-xs font-bold uppercase tracking-wider" style={{ color: t.primary }}>Localização</p>
        <div className="-mt-2"><MapCard t={t} query={q} /></div>
        <Btn t={t} onClick={confirm} disabled={!slot} className="w-full mt-4"><Check size={18} /> Agendar {type}</Btn>
        {okMsg && (
          <div className="mt-3 rounded-2xl px-4 py-3 text-sm font-semibold flex items-center gap-2" style={{ background: t.soft, color: t.primary }}>
            <Check size={16} /> {okMsg}
          </div>
        )}
      </Card>

      <div className="mt-6"><Chips t={t} items={["Todos", ...TYPES]} value={filter} onChange={setFilter} /></div>
      <div className="mt-3 space-y-3">
        {list.length === 0 && <p className="text-sm text-center py-6" style={{ color: t.muted }}>Nenhum agendamento por aqui ainda.</p>}
        {list.map((a) => (
          <Card key={a.id} t={t} className="p-4">
            <div className="flex justify-between items-start">
              <div>
                <p className="font-semibold">{a.type}</p>
                <p className="text-sm flex items-center gap-1.5 mt-0.5" style={{ color: t.muted }}><Clock size={14} /> {fmtDate(a.date)} às {a.time}</p>
              </div>
              <span className="text-[11px] font-bold uppercase px-3 py-1 rounded-full" style={{ background: t.soft, color: statusColor[a.status] }}>{a.status}</span>
            </div>
            {a.status === "agendado" && (
              <div className="flex gap-2 mt-3">
                <Btn t={t} onClick={() => setStatus(a.id, "concluido")} className="flex-1 !py-2"><Check size={16} /> Concluir</Btn>
                <Btn t={t} variant="soft" onClick={() => setStatus(a.id, "cancelado")} className="flex-1 !py-2"><X size={16} /> Cancelar</Btn>
              </div>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
}

/* ========================================================================
   EVENTOS & TICKETS
   ======================================================================== */
function EventsScreen({ t, back, user, tickets, setTickets }) {
  const [filter, setFilter] = useState("Todos");
  const [sel, setSel] = useState(null);
  const [qty, setQty] = useState(1);
  const [done, setDone] = useState(null);
  const [view, setView] = useState(null);

  const list = EVENTS.filter((e) => filter === "Todos" || (filter === "Gratuito" ? e.price === 0 : e.price > 0));
  const confirm = () => {
    const tk = { id: uid(), code: `AGP-${uid()}`, title: sel.title, date: sel.date, time: sel.time, place: sel.place, qty, total: sel.price * qty, owner: user.name, issued: new Date().toLocaleString("pt-BR") };
    setTickets([tk, ...tickets]); setDone(tk);
  };
  const close = () => { setSel(null); setDone(null); setQty(1); };
  const MONTHS = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];

  return (
    <div>
      <ScreenHeader t={t} title="Eventos & Tickets" onBack={back} />
      <div className="mb-4"><Chips t={t} items={["Todos", "Gratuito", "Pago"]} value={filter} onChange={setFilter} /></div>
      <div className="space-y-3">
        {list.map((e) => (
          <Card key={e.id} t={t} className="p-4 flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl flex flex-col items-center justify-center shrink-0" style={{ background: t.soft, color: t.primary }}>
              <span className="text-lg font-bold leading-none">{e.date.split("-")[2]}</span>
              <span className="text-[10px] uppercase font-semibold">{MONTHS[+e.date.split("-")[1] - 1]}</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold truncate">{e.title}</p>
              <p className="text-xs mt-0.5" style={{ color: t.muted }}>{e.time} · {e.place}</p>
              <p className="text-sm font-bold mt-1" style={{ color: t.primary }}>{brl(e.price)}</p>
            </div>
            <Btn t={t} onClick={() => setSel(e)} className="!px-3 !py-2 text-xs">{e.price === 0 ? "Reservar" : "Comprar"}</Btn>
          </Card>
        ))}
      </div>

      <h2 className="text-lg font-bold mt-8 mb-3">Meus Tickets</h2>
      {tickets.length === 0 && <p className="text-sm" style={{ color: t.muted }}>Você ainda não tem tickets.</p>}
      <div className="space-y-3">
        {tickets.map((tk) => (
          <Card key={tk.id} t={t} className="p-4" style={{ borderStyle: "dashed" }} onClick={() => setView(tk)}>
            <div className="flex justify-between items-start">
              <div>
                <p className="font-semibold">{tk.title}</p>
                <p className="text-xs mt-0.5" style={{ color: t.muted }}>{fmtDate(tk.date)} · {tk.time} · {tk.qty} ingresso(s)</p>
              </div>
              <button onClick={(e) => { e.stopPropagation(); setTickets(tickets.filter((x) => x.id !== tk.id)); }} aria-label="Remover" style={{ color: t.muted }}><Trash2 size={18} /></button>
            </div>
            <p className="mt-3 text-center font-mono font-bold tracking-widest text-lg rounded-2xl py-2" style={{ background: t.soft, color: t.primary }}>{tk.code}</p>
          </Card>
        ))}
      </div>

      {sel && (
        <Modal t={t} onClose={close} sheet>
          {!done ? (
            <div className="pt-6">
              <h3 className="text-xl font-bold pr-10">{sel.title}</h3>
              <p className="text-sm mt-1" style={{ color: t.muted }}>{fmtDate(sel.date)} às {sel.time} · {sel.place}</p>
              <div className="flex items-center justify-between mt-6 rounded-2xl p-3" style={{ background: t.soft }}>
                <span className="text-sm font-semibold">Quantidade</span>
                <div className="flex items-center gap-4">
                  <button onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Menos" className="w-9 h-9 rounded-full flex items-center justify-center" style={{ background: t.card, color: t.primary }}><Minus size={16} /></button>
                  <span className="font-bold w-4 text-center">{qty}</span>
                  <button onClick={() => setQty(Math.min(5, qty + 1))} aria-label="Mais" className="w-9 h-9 rounded-full flex items-center justify-center" style={{ background: t.card, color: t.primary }}><Plus size={16} /></button>
                </div>
              </div>
              <div className="flex justify-between mt-4 font-semibold"><span>Total</span><span style={{ color: t.primary }}>{brl(sel.price * qty)}</span></div>
              <Btn t={t} onClick={confirm} className="w-full mt-5">{sel.price === 0 ? "Confirmar reserva" : "Confirmar compra"}</Btn>
            </div>
          ) : (
            <div className="pt-8 text-center">
              <span className="w-14 h-14 rounded-full mx-auto flex items-center justify-center" style={{ background: t.soft, color: t.primary }}><Check size={28} /></span>
              <p className="mt-4 font-bold text-lg">Ticket confirmado</p>
              <p className="mt-4 font-mono font-bold tracking-widest text-2xl rounded-2xl py-3" style={{ background: t.soft, color: t.primary }}>{done.code}</p>
              <Btn t={t} onClick={close} className="w-full mt-5">Concluir</Btn>
            </div>
          )}
        </Modal>
      )}
      {view && (
        <Modal t={t} onClose={() => setView(null)}>
          <div className="pt-6">
            <p className="text-xs font-bold uppercase tracking-wider" style={{ color: t.primary }}>Comprovante</p>
            <h3 className="text-xl font-bold mt-1 pr-10">{view.title}</h3>
            <div className="mt-4 space-y-2 text-sm">
              {[["Data", `${fmtDate(view.date)} às ${view.time}`], ["Local", view.place], ["Ingressos", view.qty], ["Total", brl(view.total)], ["Titular", view.owner], ["Emitido em", view.issued]].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4"><span style={{ color: t.muted }}>{k}</span><span className="font-semibold text-right">{v}</span></div>
              ))}
            </div>
            <p className="mt-5 text-center font-mono font-bold tracking-widest text-xl rounded-2xl py-3" style={{ background: t.soft, color: t.primary }}>{view.code}</p>
          </div>
        </Modal>
      )}
    </div>
  );
}

/* ========================================================================
   ESTUDO BÍBLICO
   ======================================================================== */
function StudyScreen({ t, back }) {
  const [doneIds, setDoneIds] = useLocalStorage("agape_study", []);
  const [open, setOpen] = useState(null);
  const pct = Math.round((doneIds.length / STUDY.length) * 100);
  const toggle = (n) => setDoneIds(doneIds.includes(n) ? doneIds.filter((x) => x !== n) : [...doneIds, n]);
  return (
    <div>
      <ScreenHeader t={t} title="Estudo Bíblico" onBack={back} />
      <Card t={t} className="p-5">
        <p className="text-xs font-bold uppercase tracking-wider mb-3" style={{ color: t.primary }}>Segundas-feiras</p>
        <h2 className="text-2xl font-bold mt-1">Gênesis</h2>
        <p className="text-sm mt-2 leading-relaxed" style={{ color: t.muted }}>
          Um percurso pelo livro dos começos: criação, queda, aliança e a fidelidade de Deus na história de uma família escolhida.
        </p>
        <div className="mt-4 flex items-center justify-between text-xs font-semibold"><span>Progresso · {doneIds.length}/{STUDY.length}</span><span style={{ color: t.primary }}>{pct}%</span></div>
        <div className="mt-1.5 h-2.5 rounded-full overflow-hidden" style={{ background: t.soft }}>
          <div className="h-full rounded-full transition-all duration-500" style={{ width: `${pct}%`, background: t.primary }} />
        </div>
      </Card>
      <div className="mt-4 space-y-3">
        {STUDY.map((l) => {
          const ok = doneIds.includes(l.n);
          return (
            <Card key={l.n} t={t} className="p-4">
              <div className="flex items-center gap-3">
                <button onClick={() => toggle(l.n)} aria-label="Marcar lição" className="w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition"
                  style={ok ? { background: t.primary, color: t.onPrimary } : { background: t.soft, color: t.primary }}>
                  {ok ? <Check size={18} /> : <span className="text-sm font-bold">{l.n}</span>}
                </button>
                <button onClick={() => setOpen(open === l.n ? null : l.n)} className="flex-1 text-left font-semibold">{l.t}</button>
                <ChevronRight size={18} style={{ color: t.muted, transform: open === l.n ? "rotate(90deg)" : "none", transition: "0.2s" }} />
              </div>
              {open === l.n && <p className="text-sm mt-3 leading-relaxed" style={{ color: t.muted }}>{l.s}</p>}
            </Card>
          );
        })}
      </div>
    </div>
  );
}

/* ========================================================================
   BIBLIOTECA VIRTUAL
   ======================================================================== */
function LibraryScreen({ t, back, myBooks, setMyBooks }) {
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(null);
  const [adding, setAdding] = useState(false);
  const [form, setForm] = useState({ title: "", author: "", text: "" });
  const all = [...myBooks, ...BASE_BOOKS];
  const list = all.filter((b) => (b.title + " " + b.author).toLowerCase().includes(q.toLowerCase()));
  const inputStyle = { background: t.soft, color: t.text, border: `1px solid ${t.border}` };

  const save = () => {
    if (!form.title.trim()) return;
    setMyBooks([{ id: "u" + uid(), title: form.title.trim(), author: form.author.trim() || "Autor desconhecido", text: form.text.trim() || "Livro compartilhado por um membro.", mine: true }, ...myBooks]);
    setForm({ title: "", author: "", text: "" }); setAdding(false);
  };

  return (
    <div>
      <ScreenHeader t={t} title="Biblioteca Virtual" onBack={back} right={<Btn t={t} onClick={() => setAdding(true)} className="!px-3 !py-2 text-xs"><Plus size={15} /> Livro</Btn>} />
      <div className="relative mb-4">
        <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: t.muted }} />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar por título ou autor"
          className="w-full rounded-2xl pl-11 pr-4 py-3 text-sm outline-none" style={{ background: t.card, color: t.text, border: `1px solid ${t.border}` }} />
      </div>
      <p className="text-sm mb-3" style={{ color: t.muted }}>{list.length} {list.length === 1 ? "livro" : "livros"} · toque na capa para ler o resumo</p>
      {list.length === 0 && <p className="text-sm text-center py-8" style={{ color: t.muted }}>Nenhum livro encontrado.</p>}
      <div className="grid grid-cols-3 gap-3">
        {list.map((b) => (
          <button key={b.id} onClick={() => setOpen(b)} className="text-left active:scale-95 transition">
            <BookCover book={b} />
            <p className="text-xs font-semibold mt-2 leading-tight">{b.title}</p>
            <p className="text-[11px] mt-0.5" style={{ color: t.muted }}>{b.author}</p>
            {b.mine && <span className="inline-block text-[10px] font-bold mt-1 px-2 py-0.5 rounded-full" style={{ background: t.soft, color: t.primary }}>Seu livro</span>}
          </button>
        ))}
      </div>

      {open && (
        <Modal t={t} onClose={() => setOpen(null)}>
          <div className="pt-6 flex flex-col items-center text-center">
            <BookCover book={open} big />
            <h3 className="text-xl font-bold mt-5">{open.title}</h3>
            <p className="text-sm" style={{ color: t.muted }}>{open.author}</p>
            <p className="text-base mt-4 text-left whitespace-pre-line" style={{ lineHeight: 1.8 }}>{open.text}</p>
            {open.mine && (
              <Btn t={t} variant="soft" className="mt-5 w-full" onClick={() => { setMyBooks(myBooks.filter((x) => x.id !== open.id)); setOpen(null); }}>
                <Trash2 size={16} /> Remover meu livro
              </Btn>
            )}
          </div>
        </Modal>
      )}
      {adding && (
        <Modal t={t} onClose={() => setAdding(false)}>
          <h3 className="text-xl font-bold pr-10 mb-3">{sel === null ? "Novo livro" : "Editar livro"}</h3>
          <div className="space-y-3 mt-4">
            <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Título" className="w-full rounded-2xl px-4 py-3 text-sm outline-none" style={inputStyle} />
            <input value={form.author} onChange={(e) => setForm({ ...form, author: e.target.value })} placeholder="Autor" className="w-full rounded-2xl px-4 py-3 text-sm outline-none" style={inputStyle} />
            <textarea value={form.text} onChange={(e) => setForm({ ...form, text: e.target.value })} placeholder="Resumo ou trecho" rows={5} className="w-full rounded-2xl px-4 py-3 text-sm outline-none resize-none" style={inputStyle} />
          </div>
          <Btn t={t} onClick={save} disabled={!form.title.trim()} className="w-full mt-4">{sel === null ? "Compartilhar" : "Salvar alterações"}</Btn>
        </Modal>
      )}
    </div>
  );
}

/* ========================================================================
   DÍZIMOS E OFERTAS (PIX)
   ======================================================================== */
function TithesScreen({ t }) {
  const [copied, setCopied] = useState("");
  const [imgErr, setImgErr] = useState(false);
  const doCopy = async () => {
    setCopied((await copyText(PIX_KEY)) ? "ok" : "erro");
    setTimeout(() => setCopied(""), 1800);
  };
  return (
    <div>
      <h1 className="text-4xl font-bold mb-5" style={{ fontFamily: SERIF }}>Dízimos</h1>
      <Card t={t} className="p-5 flex flex-col items-center">
        <div className="rounded-3xl p-4 bg-white flex items-center justify-center" style={{ border: `1px solid ${t.border}` }}>
          {!imgErr ? (
            <img
              alt="QR Code Pix - I.E.Q. Vale das Acácias"
              width={220}
              height={220}
              onError={() => setImgErr(true)}
              src={`https://api.qrserver.com/v1/create-qr-code/?size=440x440&margin=0&data=${encodeURIComponent(PIX_KEY)}`}
            />
          ) : (
            <div className="w-[220px] h-[220px] flex flex-col items-center justify-center text-gray-400 text-center text-xs gap-2 px-4">
              <QrCode size={72} />
              <span>Use o botão abaixo para copiar a chave Pix.</span>
            </div>
          )}
        </div>
        <p className="mt-4 text-xs italic text-center leading-relaxed" style={{ color: t.muted }}>
          “Honre o Senhor com todos os seus recursos e com os primeiros frutos de todas as suas plantações.”
        </p>
        <div className="w-full mt-4 rounded-2xl p-3.5 flex items-center gap-3" style={{ background: t.soft, border: `1px solid ${t.border}` }}>
          <div className="w-11 h-11 rounded-xl flex flex-col items-center justify-center shrink-0 font-bold" style={{ background: "#F8D117", color: "#003DA5" }}>
            <span className="text-[10px] leading-none">BB</span>
            <span className="text-[9px] opacity-80 mt-0.5">{BANK_INFO.code}</span>
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-bold leading-tight truncate">{BANK_INFO.bank}</p>
            <p className="text-[11px] mt-0.5 truncate" style={{ color: t.muted }}>Ag. {BANK_INFO.agency} · Cc. {BANK_INFO.account}</p>
            <p className="text-[11px] truncate" style={{ color: t.muted }}>{BANK_INFO.favorecido}</p>
          </div>
        </div>
        <Btn t={t} onClick={doCopy} className="w-full mt-5">
          {copied === "ok" ? <><Check size={18} /> Copiado!</> : copied === "erro" ? "Não foi possível copiar" : <><Copy size={18} /> Copiar chave Pix</>}
        </Btn>
      </Card>
    </div>
  );
}

/* ========================================================================
   BÍBLIA
   ======================================================================== */
function BibleScreen({ t }) {
  const [savedVersion, setVersion] = useLocalStorage("agape_bible_version", "NVT");
  const [book, setBook] = useLocalStorage("agape_bible_book", 0);
  const [chapter, setChapter] = useLocalStorage("agape_bible_chapter", 1);
  const [savedFont, setFontKey] = useLocalStorage("agape_bible_font", "Moderna");
  const [size, setSize] = useLocalStorage("agape_bible_size", 18);
  const [marks, setMarks] = useLocalStorage("agape_bible_marks", {});
  const version = BIBLE_VERSIONS.includes(savedVersion) ? savedVersion : "NVT";
  const fontKey = FONTS[savedFont] ? savedFont : "Moderna";

  const [chap, setChap] = useState({ verses: [], status: "loading", source: "", ref: "" });
  const [retry, setRetry] = useState(0);
  const [sheet, setSheet] = useState(null);
  const [pickBook, setPickBook] = useState(null);
  const [speaking, setSpeaking] = useState(false);
  const [rate, setRate] = useState(1);
  const session = useRef(0);
  const hasTTS = typeof window !== "undefined" && "speechSynthesis" in window;
  const [voice, setVoice] = useState(null);

  useEffect(() => {
    if (!hasTTS) return undefined;
    const pick = () => {
      const vs = window.speechSynthesis.getVoices().filter((v) => /^pt/i.test(v.lang));
      if (!vs.length) return;
      const score = (v) => (/pt[-_]BR/i.test(v.lang) ? 10 : 0) + (/natural|neural|online/i.test(v.name) ? 8 : 0) + (/google/i.test(v.name) ? 6 : 0)
        + (/francisca|antonio|luciana|felipe|thalita|camila/i.test(v.name) ? 4 : 0) + (v.localService ? 0 : 2);
      setVoice([...vs].sort((a, b) => score(b) - score(a))[0]);
    };
    pick();
    window.speechSynthesis.addEventListener?.("voiceschanged", pick);
    return () => window.speechSynthesis.removeEventListener?.("voiceschanged", pick);
  }, [hasTTS]);

  const stop = () => { session.current += 1; if (hasTTS) window.speechSynthesis.cancel(); setSpeaking(false); };
  useEffect(() => () => { session.current += 1; if (hasTTS) window.speechSynthesis.cancel(); }, [hasTTS]);

  useEffect(() => {
    let alive = true;
    stop();
    setChap({ verses: [], status: "loading", source: "", ref: "" });
    window.scrollTo?.(0, 0);
    fetchChapter(version, book, chapter)
      .then((r) => { if (alive) setChap({ verses: r.verses, status: "ok", source: r.source, ref: "" }); })
      .catch(() => {
        if (!alive) return;
        const local = FALLBACK_VERSICULOS[`${book}-${chapter}`];
        if (local) setChap({ verses: local.verses.map((text, i) => ({ n: i + 1, text })), status: "local", source: "", ref: local.ref });
        else setChap({ verses: [], status: "missing", source: "", ref: "" });
      });
    return () => { alive = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [version, book, chapter, retry]);

  const speak = (r = rate) => {
    if (!hasTTS || !chap.verses.length) return;
    window.speechSynthesis.cancel();
    const id = ++session.current;
    const parts = [`${BIBLE_BOOKS[book][0]}, capítulo ${chapter}.`, ...chap.verses.map((v) => v.text)];
    parts.forEach((text, i) => {
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "pt-BR"; if (voice) u.voice = voice; u.rate = r;
      const finish = () => { if (session.current === id) setSpeaking(false); };
      if (i === parts.length - 1) u.onend = finish;
      u.onerror = finish;
      window.speechSynthesis.speak(u);
    });
    setSpeaking(true);
  };
  const changeRate = (r) => { setRate(r); if (speaking) speak(r); };

  const go = (d) => {
    let c = chapter + d, b = book;
    if (c < 1) { if (b === 0) return; b -= 1; c = BIBLE_BOOKS[b][1]; }
    else if (c > BIBLE_BOOKS[b][1]) { if (b === 65) return; b += 1; c = 1; }
    setBook(b); setChapter(c);
  };
  const choose = (b, c) => { setBook(b); setChapter(c); setSheet(null); setPickBook(null); };

  const markKey = (n) => `${version}-${book}-${chapter}-${n}`;
  const toggleMark = (n) => {
    const copy = { ...marks };
    if (copy[markKey(n)]) delete copy[markKey(n)]; else copy[markKey(n)] = true;
    setMarks(copy);
  };

  const pill = { background: t.card, border: `1px solid ${t.border}`, color: t.text };
  const circle = (on) => ({ background: on ? t.primary : t.card, color: on ? t.onPrimary : t.primary, border: `1px solid ${t.border}` });
  const title = `${BIBLE_BOOKS[book][0]} ${chapter}`;
  const speeds = (
    <div className="flex gap-2">
      {[0.8, 1, 1.25].map((r) => (
        <button key={r} onClick={() => changeRate(r)} className="flex-1 rounded-xl px-3 py-2 text-xs font-bold"
          style={rate === r ? { background: t.primary, color: t.onPrimary } : { background: t.soft, color: t.primary }}>{r}x</button>
      ))}
    </div>
  );

  return (
    <div>
      <div className="agape-bible-toolbar sticky top-0 z-30 -mx-5 px-5 py-3 flex items-center gap-2" style={{ background: t.bg }}>
        <button onClick={() => { setPickBook(null); setSheet("book"); }} aria-label="Escolher livro e capítulo" className="rounded-full px-4 h-11 text-sm font-bold truncate" style={pill}>{title} ▾</button>
        <button onClick={() => setSheet("version")} aria-label="Escolher versão" className="ml-auto rounded-full px-3.5 h-11 text-sm font-bold shrink-0" style={pill}>{version}</button>
        <button onClick={() => (speaking ? stop() : speak())} disabled={!hasTTS || !chap.verses.length} aria-label={speaking ? "Parar áudio" : "Ouvir capítulo"}
          className="w-11 h-11 rounded-full flex items-center justify-center shrink-0 disabled:opacity-40" style={circle(speaking)}>
          {speaking ? <Square size={16} /> : <Volume2 size={19} />}
        </button>
        <button onClick={() => setSheet("aa")} aria-label="Aparência do texto" className="w-11 h-11 rounded-full flex items-center justify-center shrink-0 font-bold text-sm" style={circle(false)}>AA</button>
      </div>
      {speaking && <div className="mb-3">{speeds}</div>}

      <h1 className="text-center text-3xl font-bold mt-4 mb-6" style={{ fontFamily: FONTS[fontKey] }}>{title}</h1>

      {chap.status === "loading" && <div className="flex justify-center py-16" style={{ color: t.primary }}><Loader2 className="animate-spin" /></div>}

      {chap.status === "local" && (
        <p className="text-center text-xs mb-4" style={{ color: t.muted }}>
          Versão resumida · <button onClick={() => setRetry(retry + 1)} className="font-semibold underline" style={{ color: t.primary }}>carregar {version}</button>
        </p>
      )}
      {chap.status === "missing" && (
        <div className="text-center py-6">
          <BookOpen size={34} className="mx-auto" style={{ color: t.primary }} />
          <p className="mt-3 text-sm" style={{ color: t.muted }}>Não foi possível abrir este capítulo agora.</p>
          <Btn t={t} onClick={() => setRetry(retry + 1)} className="mx-auto mt-4"><RefreshCw size={16} /> Tentar novamente</Btn>
          <p className="text-xs mt-6 mb-2" style={{ color: t.muted }}>Ou leia um destes</p>
          <div className="flex flex-wrap justify-center gap-2">
            {Object.entries(FALLBACK_VERSICULOS).map(([k, v]) => {
              const [b, c] = k.split("-").map(Number);
              return <button key={k} onClick={() => choose(b, c)} className="rounded-full px-3 py-1.5 text-xs font-semibold" style={{ background: t.soft, color: t.primary }}>{v.ref.replace(/ \(.*\)$/, "")}</button>;
            })}
          </div>
        </div>
      )}
      {chap.status === "ok" && chap.source !== version && (
        <p className="text-center text-xs mb-4" style={{ color: t.muted }}>{version} indisponível agora. Exibindo {chap.source}.</p>
      )}

      <div style={{ fontFamily: FONTS[fontKey], fontSize: size, lineHeight: 1.9 }}>
        {chap.verses.map((v) => (
          <p key={v.n} onClick={() => toggleMark(v.n)} className="mb-3 rounded-xl px-2 -mx-2 cursor-pointer transition"
            style={marks[markKey(v.n)] ? { background: t.dark ? "rgba(242,213,139,0.20)" : "rgba(240,200,80,0.35)" } : {}}>
            <sup className="font-bold mr-1.5" style={{ color: t.primary, fontSize: "0.6em" }}>{v.n}</sup>{v.text}
          </p>
        ))}
      </div>

      {[{ d: -1, i: ChevronLeft, pos: { left: "max(16px, calc(50% - 208px))" }, l: "Capítulo anterior", off: book === 0 && chapter === 1 },
        { d: 1, i: ChevronRight, pos: { right: "max(16px, calc(50% - 208px))" }, l: "Próximo capítulo", off: book === 65 && chapter === 22 }].map(({ d, i: I, pos, l, off }) => (
        <button key={d} onClick={() => go(d)} disabled={off} aria-label={l} className="fixed bottom-24 z-30 w-12 h-12 rounded-full flex items-center justify-center active:scale-90 transition disabled:opacity-30"
          style={{ ...pos, bottom: "6rem", background: t.primary, color: t.onPrimary, boxShadow: "0 8px 20px rgba(0,0,0,0.3)" }}><I size={22} /></button>
      ))}

      {sheet === "book" && (
        <Modal t={t} sheet onClose={() => setSheet(null)}>
          <h3 className="text-xl font-bold pr-10 mb-3">{pickBook === null ? "Livros" : BIBLE_BOOKS[pickBook][0]}</h3>
          {pickBook === null ? (
            <div>
              {[["Antigo Testamento", 0, 39], ["Novo Testamento", 39, 66]].map(([label, a, b]) => (
                <div key={label} className="mb-4">
                  <p className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: t.primary }}>{label}</p>
                  <div className="grid grid-cols-2 gap-2">
                    {BIBLE_BOOKS.slice(a, b).map(([name], i) => (
                      <button key={name} onClick={() => setPickBook(a + i)} className="rounded-xl px-3 py-2.5 text-sm text-left" style={{ background: a + i === book ? t.primary : t.soft, color: a + i === book ? t.onPrimary : t.text }}>{name}</button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <>
              <button onClick={() => setPickBook(null)} className="text-xs font-semibold mb-3 flex items-center gap-1" style={{ color: t.primary }}><ChevronLeft size={14} /> Todos os livros</button>
              <div className="grid grid-cols-5 gap-2">
                {Array.from({ length: BIBLE_BOOKS[pickBook][1] }, (_, i) => (
                  <button key={i} onClick={() => choose(pickBook, i + 1)} className="rounded-xl py-3 text-sm font-semibold" style={{ background: t.soft, color: t.text }}>{i + 1}</button>
                ))}
              </div>
            </>
          )}
        </Modal>
      )}
      {sheet === "version" && (
        <Modal t={t} sheet onClose={() => setSheet(null)}>
          <h3 className="text-xl font-bold mb-4">Versão</h3>
          <div className="space-y-2">
            {BIBLE_VERSIONS.map((v) => (
              <button key={v} onClick={() => { setVersion(v); setSheet(null); }} className="w-full rounded-2xl py-3 text-sm font-semibold"
                style={version === v ? { background: t.primary, color: t.onPrimary } : { background: t.soft, color: t.primary }}>{v}</button>
            ))}
          </div>
        </Modal>
      )}
      {sheet === "aa" && (
        <Modal t={t} sheet onClose={() => setSheet(null)}>
          <h3 className="text-xl font-bold mb-4">Leitura</h3>
          <div className="grid grid-cols-3 gap-2">
            {Object.keys(FONTS).map((f) => (
              <button key={f} onClick={() => setFontKey(f)} className="rounded-xl py-3 text-sm"
                style={{ fontFamily: FONTS[f], ...(fontKey === f ? { background: t.primary, color: t.onPrimary } : { background: t.soft, color: t.text }) }}>{f}</button>
            ))}
          </div>
          <div className="flex items-center justify-between mt-5">
            <span className="text-sm font-semibold">Tamanho</span>
            <div className="flex items-center gap-3">
              <Btn t={t} variant="soft" onClick={() => setSize(Math.max(14, size - 1))} className="!py-2">A-</Btn>
              <span className="text-sm w-6 text-center">{size}</span>
              <Btn t={t} variant="soft" onClick={() => setSize(Math.min(30, size + 1))} className="!py-2">A+</Btn>
            </div>
          </div>
          <p className="text-sm font-semibold mt-5 mb-2">Velocidade do áudio</p>
          {speeds}
        </Modal>
      )}
    </div>
  );
}

/* ========================================================================
   MAIS / APOIO
   ======================================================================== */
function AboutScreen({ t, dark, setDark, user, logout }) {
  return (
    <div>
      <h1 className="text-4xl font-bold mb-5" style={{ fontFamily: SERIF }}>Sobre</h1>
      <Card t={t} className="p-6 flex flex-col items-center text-center">
        <div className="rounded-full p-3" style={{ background: "#0B3A2B" }}><Logo size={72} /></div>
        <h2 className="text-2xl font-bold mt-3" style={{ fontFamily: SERIF }}>Ágape</h2>
        <p className="text-sm mt-1" style={{ color: t.muted }}>{CHURCH}</p>
        <p className="text-sm font-semibold" style={{ color: t.primary }}>{CHURCH_SUB}</p>
      </Card>
      <Card t={t} className="p-4 mt-4 flex items-center gap-4">
        <span className="w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold" style={{ background: t.primary, color: t.onPrimary }}>{user.name[0]}</span>
        <div className="min-w-0">
          <p className="font-semibold truncate">{user.name}</p>
          <p className="text-sm truncate" style={{ color: t.muted }}>{user.email}</p>
        </div>
      </Card>
      <Card t={t} className="p-4 mt-4 flex items-center justify-between">
        <span className="font-semibold flex items-center gap-3">
          {dark ? <Moon size={20} style={{ color: t.primary }} /> : <Sun size={20} style={{ color: t.primary }} />}
          Modo {dark ? "Escuro" : "Claro"}
        </span>
        <button onClick={() => setDark(!dark)} aria-label="Alternar tema" className="w-14 h-8 rounded-full relative transition" style={{ background: dark ? t.primary : t.soft }}>
          <span className="absolute top-1 w-6 h-6 rounded-full transition-all" style={{ left: dark ? "1.75rem" : "0.25rem", background: dark ? t.onPrimary : t.primary }} />
        </button>
      </Card>
      <Btn t={t} variant="soft" onClick={logout} className="w-full mt-4"><LogOut size={18} /> Sair</Btn>
    </div>
  );
}

/* ========================================================================
   APP
   ======================================================================== */
const TABS = [
  { k: "home", l: "Início", i: Home },
  { k: "agenda", l: "Agenda", i: CalendarDays },
  { k: "tithes", l: "Dízimos", i: Wallet },
  { k: "bible", l: "Bíblia", i: BookOpen },
  { k: "about", l: "Sobre", i: Info },
];
const VALID_TABS = TABS.map((x) => x.k);
const VALID_SUBS = ["live", "events", "study", "library", "cells"];

const YT_EMBED = "https://www.youtube.com/embed/live_stream?channel=SEU_CHANNEL_ID";
const YT_WATCH_URL = "https://www.youtube.com/results?search_query=Igreja+do+Evangelho+Quadrangular+Vale+das+Acacias+ao+vivo";

export default function App() {
  const [dark, setDark] = useLocalStorage("agape_dark", false);
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem("agape_user");
      return saved ? JSON.parse(saved) : null;
    } catch { return null; }
  });
  const [appts, setAppts] = useLocalStorage("agape_appts", []);
  const [tickets, setTickets] = useLocalStorage("agape_tickets", []);
  const [myBooks, setMyBooks] = useLocalStorage("agape_books", []);
  const [cellReports, setCellReports] = useLocalStorage("agape_cell_reports", []);
  const [nav, setNav] = useLocalStorage("agape_nav", { tab: "home", sub: null });
  const t = dark ? THEMES.dark : THEMES.light;

  useEffect(() => {
    try {
      const probe = document.createElement("div");
      probe.className = "hidden";
      document.body.appendChild(probe);
      const hasTailwind = window.getComputedStyle(probe).display === "none";
      document.body.removeChild(probe);
      if (!hasTailwind && !document.getElementById("agape-tailwind")) {
        const sc = document.createElement("script");
        sc.id = "agape-tailwind"; sc.src = "https://cdn.tailwindcss.com";
        document.head.appendChild(sc);
      }
    } catch { /* ignore */ }
  }, []);

  useEffect(() => {
    if (document.getElementById("agape-fonts")) return;
    const l = document.createElement("link");
    l.id = "agape-fonts"; l.rel = "stylesheet"; l.href = FONTS_URL;
    document.head.appendChild(l);
  }, []);

  const tab = VALID_TABS.includes(nav?.tab) ? nav.tab : "home";
  const sub = VALID_SUBS.includes(nav?.sub) ? nav.sub : null;
  const goTab = (k) => { setNav({ tab: k, sub: null }); window.scrollTo?.(0, 0); };
  const goSub = (k) => { setNav({ tab, sub: k }); window.scrollTo?.(0, 0); };
  const back = () => setNav({ tab, sub: null });
  const login = (u) => { try { localStorage.setItem("agape_user", JSON.stringify(u)); } catch { /* ignore */ } setUser(u); setNav({ tab: "home", sub: null }); };
  const logout = () => { try { localStorage.removeItem("agape_user"); } catch { /* ignore */ } setUser(null); setNav({ tab: "home", sub: null }); };

  if (!user) return <Login onLogin={login} />;

  let content;
  if (sub === "live") content = <LiveScreen t={t} back={back} />;
  else if (sub === "events") content = <EventsScreen t={t} back={back} user={user} tickets={tickets} setTickets={setTickets} />;
  else if (sub === "study") content = <StudyScreen t={t} back={back} />;
  else if (sub === "library") content = <LibraryScreen t={t} back={back} myBooks={myBooks} setMyBooks={setMyBooks} />;
  else if (sub === "cells") content = <CellsReportScreen t={t} back={back} user={user} reports={cellReports} setReports={setCellReports} />;
  else if (tab === "home") content = <HomeScreen t={t} dark={dark} setDark={setDark} user={user} goSub={goSub} goTab={goTab} />;
  else if (tab === "agenda") content = <AgendaScreen t={t} user={user} appts={appts} setAppts={setAppts} />;
  else if (tab === "tithes") content = <TithesScreen t={t} />;
  else if (tab === "bible") content = <BibleScreen t={t} />;
  else content = <AboutScreen t={t} dark={dark} setDark={setDark} user={user} logout={logout} />;

  return (
    <div className="min-h-screen agape-app-shell" style={{ background: t.bg, color: t.text, fontFamily: "'Inter', system-ui, sans-serif" }}>
      <style>{`
        .agape-lift{transition:transform .15s ease, box-shadow .15s ease}
        .agape-lift:hover{transform:translateY(-2px)}
        .agape-lift:active{transform:translateY(1px) scale(.98)}
        .agape-sheet{animation:agapeUp .25s ease-out}
        @keyframes agapeUp{from{transform:translateY(100%)}to{transform:translateY(0)}}
      `}</style>
      <div className="agape-app-content">{content}</div>
      <nav className="agape-bottom-nav fixed bottom-0 left-0 right-0 z-40" style={{ background: t.bar, backdropFilter: "blur(24px)", WebkitBackdropFilter: "blur(24px)", borderTop: `1px solid ${t.border}` }}>
        <div className="agape-bottom-nav-inner grid grid-cols-5 px-2 pt-2 pb-4">
          {TABS.map(({ k, l, i: I }) => {
            const active = tab === k;
            return (
              <button key={k} onClick={() => goTab(k)} className="flex flex-col items-center gap-1 py-1.5 rounded-2xl transition" style={{ color: active ? t.primary : t.muted }}>
                <span className="px-4 py-1 rounded-full transition" style={{ background: active ? t.soft : "transparent" }}><I size={22} strokeWidth={active ? 2.4 : 1.8} /></span>
                <span className="text-[11px] font-semibold">{l}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}