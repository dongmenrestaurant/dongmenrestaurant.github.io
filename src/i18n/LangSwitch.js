import React, { useEffect, useRef, useState } from "react";
import { getLang, langUrl, t } from "./index";

const ORDER = [
  ["zh", "中文"],
  ["en", "English"],
  ["ja", "日本語"],
  ["ko", "한국어"],
];

function GlobeIcon() {
  return (
    <svg className="lang-switch__ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18" />
      <path d="M12 3c2.4 2.6 3.6 5.6 3.6 9s-1.2 6.4-3.6 9c-2.4-2.6-3.6-5.6-3.6-9s1.2-6.4 3.6-9z" />
    </svg>
  );
}

export default function LangSwitch() {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const current = getLang();

  useEffect(() => {
    if (!open) return undefined;
    const onPointer = (event) => {
      if (rootRef.current && !rootRef.current.contains(event.target)) setOpen(false);
    };
    const onKey = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("touchstart", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("touchstart", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className={"lang-switch" + (open ? " is-open" : "")} ref={rootRef}>
      <button
        type="button"
        className="lang-switch__btn"
        aria-label={t("lang.label")}
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((value) => !value)}
      >
        <GlobeIcon />
      </button>
      <div className="lang-switch__menu" role="menu" aria-hidden={open ? undefined : "true"}>
        {ORDER.map(([code, label]) => (
          <a
            key={code}
            role="menuitem"
            href={langUrl(code)}
            className={code === current ? "is-current" : ""}
            hrefLang={code === "zh" ? "zh-Hant" : code}
            lang={code === "zh" ? "zh-Hant" : code}
            aria-current={code === current ? "true" : undefined}
            onClick={() => setOpen(false)}
          >
            {label}
          </a>
        ))}
      </div>
    </div>
  );
}
