import React from "react";
import { getLang, langUrl, t } from "./index";

const ORDER = [
  ["zh", "中文"],
  ["en", "English"],
  ["ja", "日本語"],
  ["ko", "한국어"],
];

export default function LangSwitch({ variant }) {
  const current = getLang();
  return (
    <nav className={"lang-switch" + (variant === "menu" ? " lang-switch--menu" : "")} aria-label={t("lang.label")}>
      {ORDER.map(([code, label]) => (
        <a
          key={code}
          href={langUrl(code)}
          className={code === current ? "is-current" : ""}
          hrefLang={code === "zh" ? "zh-Hant" : code}
          lang={code === "zh" ? "zh-Hant" : code}
        >
          {label}
        </a>
      ))}
    </nav>
  );
}
