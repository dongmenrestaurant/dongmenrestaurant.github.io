import { loadDefaultJapaneseParser } from "budoux";
import zh from "./zh.json";
import en from "./en.json";
import ja from "./ja.json";
import ko from "./ko.json";

const jaParser = loadDefaultJapaneseParser();

export function segmentJa(text) {
  const plain = String(text).replace(/[\u200b\u2060]/g, "");
  return jaParser.parse(plain).join("\u200b");
}

export const LANGS = ["zh", "en", "ja", "ko"];
const DICTS = { zh, en, ja, ko };
const PAGES = ["homepage", "aboutus", "menu", "deliveryinfo", "contactus"];

export function siteBase() {
  const path = window.location.pathname || "/";
  return path === "/preview" || path.startsWith("/preview/") ? "/preview" : "";
}

export function getLang() {
  const path = window.location.pathname || "/";
  const rest = path.replace(/^\/preview(?=\/|$)/, "") || "/";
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
  document.title = t("meta.title");
  const description = document.querySelector('meta[name="description"]');
  if (description) description.setAttribute("content", t("meta.description"));
  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) ogTitle.setAttribute("content", t("meta.title"));
  const ogDescription = document.querySelector('meta[property="og:description"]');
  if (ogDescription) ogDescription.setAttribute("content", t("meta.description"));
}

export const HTML_LANG = { zh: "zh-Hant-TW", en: "en", ja: "ja", ko: "ko" };
export const HREFLANG = { zh: "zh-Hant", en: "en", ja: "ja", ko: "ko" };
