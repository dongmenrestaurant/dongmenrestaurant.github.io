import { loadDefaultJapaneseParser } from "budoux";
import zh from "./zh.json";
import en from "./en.json";
import ja from "./ja.json";
import ko from "./ko.json";

const jaParser = loadDefaultJapaneseParser();

const JA_GLUE = [
  "お持ち帰り",
  "ご案内",
  "金山南路",
  "ご注文",
  "ときは",
  "水餃子",
  "蒸し餃子",
  "焼き餃子",
  "焼き餅",
  "ニラ",
  "ネギ入り",
];

const JA_BREAK_BEFORE = ["水餃子", "蒸し餃子", "焼き餃子", "焼き餅"];

function glueJa(text) {
  let out = text;
  const phrases = [...JA_GLUE].sort((a, b) => b.length - a.length);
  for (const phrase of phrases) {
    const pattern = [...phrase].map((ch) => ch.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("\\u200b?");
    out = out.replace(new RegExp(pattern, "g"), phrase);
  }
  return out;
}

function splitBefore(chunk, phrases) {
  let parts = [chunk];
  for (const phrase of phrases) {
    parts = parts.flatMap((part) => {
      if (!part.includes(phrase) || part === phrase) return [part];
      const bits = [];
      let rest = part;
      while (rest.includes(phrase)) {
        const index = rest.indexOf(phrase);
        if (index > 0) bits.push(rest.slice(0, index));
        bits.push(phrase);
        rest = rest.slice(index + phrase.length);
      }
      if (rest) bits.push(rest);
      return bits;
    });
  }
  return parts.filter(Boolean).reduce((out, part) => {
    if (out.length && /^[\s、。，．！？）」』】,.;:）]/.test(part)) out[out.length - 1] += part;
    else out.push(part);
    return out;
  }, []);
}

function lockChunk(chunk) {
  return [...chunk].join("\u2060");
}

export function segmentJa(text) {
  const plain = String(text).replace(/[\u200b\u2060]/g, "");
  const segmented = glueJa(jaParser.parse(plain).join("\u200b"));
  const chunks = segmented.split("\u200b").flatMap((chunk) => splitBefore(chunk, JA_BREAK_BEFORE));
  return chunks.map(lockChunk).join("\u200b");
}

const KO_BREAK_BEFORE = ["찐만두", "군만두", "냉동만두", "양배추", "삼겹살", "훠궈"];

export function segmentKo(text) {
  const chunks = splitBefore(String(text), KO_BREAK_BEFORE);
  return chunks.map(lockChunk).join("\u200b");
}

export const LANGS = ["zh", "en", "ja", "ko"];
const DICTS = { zh, en, ja, ko };
const PAGES = ["homepage", "aboutus", "menu", "deliveryinfo", "contactus"];

const PREVIEW_BASE = /^\/preview(?:-[a-z0-9]+)?(?=\/|$)/;

export function siteBase() {
  const path = window.location.pathname || "/";
  const match = path.match(PREVIEW_BASE);
  return match ? match[0] : "";
}

export function getLang() {
  const path = window.location.pathname || "/";
  const rest = path.replace(PREVIEW_BASE, "") || "/";
  if (rest === "/en" || rest.startsWith("/en/")) return "en";
  if (rest === "/ja" || rest.startsWith("/ja/")) return "ja";
  if (rest === "/ko" || rest.startsWith("/ko/")) return "ko";
  return "zh";
}

function lookup(dict, key) {
  return key.split(".").reduce((node, part) => (node && node[part] != null ? node[part] : null), dict);
}

export function t(key) {
  const lang = getLang();
  const value = lookup(DICTS[lang], key);
  const chosen = value != null ? value : lookup(DICTS.zh, key);
  if (chosen == null) return key;
  if (lang === "ja" && typeof chosen === "string") return segmentJa(chosen);
  return chosen;
}

export function pageFromHash() {
  const id = (window.location.hash || "").replace(/^#/, "");
  return PAGES.includes(id) ? id : "homepage";
}

export function rememberPage(next) {
  const hash = !next || next === "homepage" ? "" : "#" + next;
  const nextUrl = window.location.pathname + window.location.search + hash;
  window.history.replaceState(null, "", nextUrl);
}

export function langUrl(lang, hash) {
  const base = siteBase();
  const stem = lang === "zh" ? base + "/" : base + "/" + lang + "/";
  const pageHash = hash == null ? window.location.hash : hash;
  return stem + (pageHash || "");
}

export function applyHead() {
  const lang = getLang();
  const htmlLang = { zh: "zh-Hant-TW", en: "en", ja: "ja", ko: "ko" }[lang];
  document.documentElement.lang = htmlLang;
  const title = lookup(DICTS[lang], "meta.title") || lookup(DICTS.zh, "meta.title");
  document.title = title;
  const description = document.querySelector('meta[name="description"]');
  if (description) description.setAttribute("content", t("meta.description"));
  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) ogTitle.setAttribute("content", title);
  const ogDescription = document.querySelector('meta[property="og:description"]');
  if (ogDescription) ogDescription.setAttribute("content", t("meta.description"));
}

export const HTML_LANG = { zh: "zh-Hant-TW", en: "en", ja: "ja", ko: "ko" };
export const HREFLANG = { zh: "zh-Hant", en: "en", ja: "ja", ko: "ko" };
