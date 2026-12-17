import React from "react";
import dishes from "./i18n/dishes.json";
import { getLang, segmentJa, segmentKo, t } from "./i18n";

const byZh = Object.fromEntries(dishes.map((dish) => [dish.zh, dish]));

const DUMPLINGS = [
  ["冷凍豬肉水餃", "per20", 200],
  ["冷凍韭菜鮮肉水餃", "per20", 200],
  ["冷凍牛肉水餃", "per20", 220],
  ["冷凍豬肉蒸餃", "perPiece", 19],
  ["冷凍牛肉蒸餃", "perPiece", 20],
  ["冷凍花素蒸餃", "perPiece", 20],
  ["冷凍鮮蝦蒸餃", "perPiece", 24],
  ["冷凍豬肉鍋貼", "perPiece", 21],
  ["冷凍牛肉鍋貼", "perPiece", 22],
  ["冷凍花素鍋貼", "perPiece", 22],
];

const HOTPOTS = [
  ["酸菜白肉鍋", [[1300, "sizeS"], [1750, "sizeM"], [2600, "sizeL"]]],
  ["羊肉火鍋（紅燒）", [[1700, "sizeS"], [2100, "sizeM"], [2850, "sizeL"]]],
  ["牛肉火鍋（紅燒）", [[1700, "sizeS"], [2100, "sizeM"], [2850, "sizeL"]]],
];

const FROZEN_PREFIX = new Set([
  "冷凍豬肉蒸餃",
  "冷凍牛肉蒸餃",
  "冷凍花素蒸餃",
  "冷凍鮮蝦蒸餃",
  "冷凍豬肉鍋貼",
  "冷凍牛肉鍋貼",
  "冷凍花素鍋貼",
  "冷凍蔥油餅",
]);

function sheetName(zh) {
  const dish = byZh[zh];
  const lang = getLang();
  if (!dish || lang === "zh") return zh;
  const name = dish[lang];
  if (!FROZEN_PREFIX.has(zh)) return name;
  if (lang === "en") return "Frozen " + name;
  if (lang === "ja") return "冷凍" + name;
  return "냉동" + name;
}

function ItemName({ text }) {
  const lang = getLang();
  if (lang === "en") {
    return text.replaceAll("Hot Pot", "Hot\u00A0Pot").replaceAll("Pot Stickers", "Pot\u00A0Stickers");
  }
  if (lang === "ja") return segmentJa(text);
  if (lang === "ko") return segmentKo(text);
  return text;
}

function money(amount) {
  return (
    <span className="pt-amt">
      <span className="pt-sym">$</span>
      <span className="pt-num">{amount}</span>
    </span>
  );
}

function Head() {
  return (
    <thead>
      <tr>
        <th scope="col">{t("delivery.colItem")}</th>
        <th scope="col">{t("delivery.colSpec")}</th>
        <th scope="col">{t("delivery.colPrice")}</th>
      </tr>
    </thead>
  );
}

export default function PriceTable() {
  return (
    <div className="pt-wrap">
      <div className="pt-grid">
        <div className="pt-card">
          <table className="pt pt--items">
            <caption className="pt-sr">{t("delivery.alt")}</caption>
            <colgroup>
              <col className="c-item" />
              <col className="c-spec" />
              <col className="c-price" />
            </colgroup>
            <Head />
            <tbody>
              {DUMPLINGS.map(([zh, unit, price]) => (
                <tr key={zh}>
                  <th scope="row"><ItemName text={sheetName(zh)} /></th>
                  <td className="pt-spec">{t("delivery." + unit)}</td>
                  <td className="pt-price">{money(price)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="pt-card">
          <table className="pt pt--sets">
            <caption className="pt-sr">{t("delivery.alt")}</caption>
            <colgroup>
              <col className="c-item" />
              <col className="c-spec" />
              <col className="c-price" />
            </colgroup>
            <Head />
            <tbody>
              {HOTPOTS.map(([key, sizes]) =>
                sizes.map(([price, size], index) => (
                  <tr key={key + size} className={index === 0 ? "pt-group-start" : undefined}>
                    {index === 0 ? <th scope="rowgroup" rowSpan={3}><ItemName text={sheetName(key)} /></th> : null}
                    <td className="pt-spec pt-size">{t("delivery." + size)}</td>
                    <td className="pt-price">{money(price)}</td>
                  </tr>
                ))
              )}
              <tr className="pt-group-start">
                <th scope="row"><ItemName text={sheetName("冷凍蔥油餅")} /></th>
                <td className="pt-spec">{t("delivery.perSlice")}</td>
                <td className="pt-price">{money(55)}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      <p className="price-note pt-note">{t("delivery.note")}</p>
    </div>
  );
}
