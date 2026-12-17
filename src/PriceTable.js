import React from "react";
import dishes from "./i18n/dishes.json";
import { getLang, t } from "./i18n";

const byZh = Object.fromEntries(dishes.map((dish) => [dish.zh, dish]));

const DUMPLINGS = [
  ["豬肉水餃", "per20", 200],
  ["韭菜鮮肉水餃", "per20", 200],
  ["牛肉水餃", "per20", 220],
  ["豬肉蒸餃", "perPiece", 19],
  ["牛肉蒸餃", "perPiece", 20],
  ["花素蒸餃", "perPiece", 20],
  ["鮮蝦蒸餃", "perPiece", 24],
  ["豬肉鍋貼", "perPiece", 21],
  ["牛肉鍋貼", "perPiece", 22],
  ["花素鍋貼", "perPiece", 22],
];

const HOTPOTS = [
  ["hotpotPickle", [[1300, "sizeS"], [1750, "sizeM"], [2600, "sizeL"]]],
  ["hotpotLamb", [[1700, "sizeS"], [2100, "sizeM"], [2850, "sizeL"]]],
  ["hotpotBeef", [[1700, "sizeS"], [2100, "sizeM"], [2850, "sizeL"]]],
];

function frozenName(zh) {
  const dish = byZh[zh];
  const lang = getLang();
  if (!dish || lang === "zh") return "冷凍" + zh;
  if (lang === "en") return "Frozen " + dish.en;
  if (lang === "ja") return "冷凍" + dish.ja;
  return "냉동 " + dish.ko;
}

function money(amount) {
  return "$" + amount;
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
                  <th scope="row">{frozenName(zh)}</th>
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
                    {index === 0 ? <th scope="rowgroup" rowSpan={3}>{t("delivery." + key)}</th> : null}
                    <td className="pt-spec pt-size">{t("delivery." + size)}</td>
                    <td className="pt-price">{money(price)}</td>
                  </tr>
                ))
              )}
              <tr className="pt-group-start">
                <th scope="row">{frozenName("蔥油餅")}</th>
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
