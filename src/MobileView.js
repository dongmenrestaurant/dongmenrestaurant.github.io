import React, { useEffect, useRef, useState } from "react";
import { CnyNews, DeliveryCny, TakeoutCards } from "./cny";
import { getLang, t } from "./i18n";
import LangSwitch from "./i18n/LangSwitch";

const MAPS = "https://maps.app.goo.gl/CqFkUW5v8ETERUJT6";
const FACEBOOK = "https://www.facebook.com/profile.php?id=100064091051137&mibextid=PtKPJ9";

function PhoneIcon() {
  return (
    <svg className="ico-phone" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z" />
    </svg>
  );
}

function ZoomIcon() {
  return (
    <svg className="ico-zoom" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="M15.5 15.5L21 21M10.5 7.5v6M7.5 10.5h6" />
    </svg>
  );
}

function Day({ children, mid }) {
  if (getLang() !== "zh") return <div className="d"><span className="d__label">{children}</span></div>;
  if (mid) return <div className="d"><span className="d__w d__w--mid">{children}</span></div>;
  const [a, b] = String(children).split("～");
  return <div className="d"><span className="d__w">{a}</span><span className="d__s">～</span><span className="d__w">{b}</span></div>;
}

function Hours() {
  return (
    <div className="hours">
      <Day>{t("hours.monThu")}</Day>
      <div className="t t1">11:00--14:00</div>
      <div className="t t2">17:00--20:40</div>
      <Day mid>{t("hours.fri")}</Day>
      <div className="t t1">11:00--14:00</div>
      <div className="t t2">17:00--21:00</div>
      <Day>{t("hours.satSun")}</Day>
      <div className="t t1">11:00--14:30</div>
      <div className="t t2">17:00--21:00</div>
    </div>
  );
}

function Social() {
  return (
    <div className="social">
      <a href={MAPS} target="_blank" rel="noopener noreferrer" aria-label={t("aria.maps")}><i className="i-map" /></a>
      <a href={FACEBOOK} target="_blank" rel="noopener noreferrer" aria-label={t("aria.facebook")}><i className="i-fb" /></a>
      <a href="https://www.instagram.com/dongmen_dumpling/" target="_blank" rel="noopener noreferrer" aria-label={t("aria.instagram")}><i className="i-ig" /></a>
      <a href="mailto:dumpling.tw@gmail.com" aria-label={t("aria.email")}><i className="i-mail" /></a>
    </div>
  );
}

function Footer() {
  return (
    <>
      <hr className="footer-divider" />
      <footer className="site-footer">
        <div className="footer-h">{t("footer.contact")}</div>
        <a className="footer-tel" href="tel:0223411685">(02) 2341-1685</a>
        <a className="footer-mail" href="mailto:dumpling.tw@gmail.com">dumpling.tw@gmail.com</a>
        <div className="footer-h">{t("footer.hours")}</div>
        <Hours />
        <Social />
        <div className="copyright">
          <img className="footer-logo" src="/images/logo/logo-horizontal.svg" alt={t("footer.logoAlt")} />
          <span>{t("footer.copyright")}</span>
        </div>
      </footer>
    </>
  );
}

function Enlarge({ src, thumb, alt, onOpen }) {
  const open = (event) => {
    event.preventDefault();
    onOpen(src);
  };
  return (
    <div className="enlarge">
      <a className="enlarge__img" href={src} onClick={open}>
        <img src={thumb || src} alt={alt} />
      </a>
      <a className="enlarge__hint" href={src} onClick={open}>
        <ZoomIcon />
        <span>{t("menu.zoom")}</span>
      </a>
    </div>
  );
}

const NAV = [
  ["aboutus", "nav.history"],
  ["menu", "nav.food"],
  ["deliveryinfo", "nav.delivery"],
  ["contactus", "nav.takeout"],
];

export default function MobileView({ page, menuOpen, onToggleMenu, onNavigate, onOpenLightbox, lightboxSrc, onCloseLightbox }) {
  const shownRef = useRef(null);
  const [shownSrc, setShownSrc] = useState(null);
  const [lbOut, setLbOut] = useState(false);

  useEffect(() => {
    if (lightboxSrc) {
      shownRef.current = lightboxSrc;
      setLbOut(false);
      setShownSrc(lightboxSrc);
      return undefined;
    }
    if (!shownRef.current) return undefined;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      shownRef.current = null;
      setShownSrc(null);
      setLbOut(false);
      return undefined;
    }
    setLbOut(true);
    const timer = window.setTimeout(() => {
      shownRef.current = null;
      setShownSrc(null);
      setLbOut(false);
    }, 280);
    return () => window.clearTimeout(timer);
  }, [lightboxSrc]);

  const go = (event, next) => {
    event.preventDefault();
    onNavigate(next);
  };

  return (
    <div className={"m-root" + (menuOpen ? " menu-open" : "") + (lightboxSrc ? " lightbox-open" : "")}>
      <header className="site-header">
        <a className="brand" href="#home" aria-label={t("aria.home")} onClick={(event) => go(event, "homepage")}>
          <img src="/images/logo/logo-horizontal.svg" alt={t("footer.logoAlt")} />
        </a>
        <div className="header-tools">
          <LangSwitch />
          <button
            type="button"
            className="burger"
            aria-label={menuOpen ? t("aria.menuClose") : t("aria.menu")}
            aria-expanded={menuOpen}
            onClick={onToggleMenu}
          >
            <span /><span /><span />
          </button>
        </div>
      </header>
      <div className="nav-panel" role="dialog" aria-label={t("aria.nav")}>
        <div className="wash w1" /><div className="wash w2" />
        <ul className="nav-list">
          {NAV.map(([id, label]) => (
            <li key={id}>
              <a
                className={page === id ? "nav-link is-current" : "nav-link"}
                href={"#" + id}
                onClick={(event) => go(event, id)}
              >
                <span className="nav-link__t">{t(label)}</span>
              </a>
            </li>
          ))}
        </ul>
        <div className="nav-extra">
          <a className="tel-btn" href="tel:0223411685">
            <PhoneIcon />
            <span>(02) 2341-1685</span>
          </a>
          <div className="nav-hours">
            <div className="nav-hours__h">{t("footer.hours")}</div>
            <Hours />
          </div>
          <Social />
        </div>
      </div>

      {page === "homepage" && (
        <main className="m-page">
          <CnyNews />
          <section className="sec sec--first">
            <h2 className="sec-title">{t("home.aboutTitle")}</h2>
            <p className="prose indent">{t("home.aboutBody")}</p>
            <a className="more" href="#aboutus" onClick={(event) => go(event, "aboutus")}>{t("home.more")}</a>
            <div className="photo photo--about"><img src="/images/picture2.jpg" alt="" /></div>
          </section>
          <section className="sec sec--food">
            <div className="photo photo--food"><img src="/images/foodpicture.jpg" alt="" /></div>
            <h2 className="sec-title">{t("home.foodTitle")}</h2>
            <p className="prose indent">{t("home.foodBody1")}</p>
            <p className="prose indent">{t("home.foodBody2")}</p>
            <a className="more" href="#menu" onClick={(event) => go(event, "menu")}>{t("home.more")}</a>
          </section>
        </main>
      )}

      {page === "aboutus" && (
        <main className="history m-page">
          <div className="page-top">
            <div className="page-banner"><img src="/images/aboutusbanner.jpg" alt="" style={{ objectPosition: "50% 45%" }} /></div>
            <h1 className="page-title">{t("history.title")}</h1>
          </div>
          <div className="page-body">
            <p className="prose lead">{t("history.p1")}</p>
            <p className="prose block indent">{t("history.p2")}</p>
            <div className="pair">
              <figure><img src="/images/aboutus1.jpg" alt="" /></figure>
              <figure><img src="/images/aboutus2.jpg" alt="" /></figure>
            </div>
            <p className="prose block indent">{t("history.p3")}</p>
            <p className="prose block lead">{t("history.p4")}</p>
            <div className="pair">
              <figure><img src="/images/aboutus3.jpg" alt="" /></figure>
              <figure><img src="/images/aboutus4.jpg" alt="" /></figure>
            </div>
          </div>
        </main>
      )}

      {page === "menu" && (
        <main className="menu m-page">
          <div className="page-top">
            <div className="page-banner"><img src="/images/menubanner.jpg" alt="" style={{ objectPosition: "50% 50%" }} /></div>
            <h1 className="page-title">{t("menu.title")}</h1>
          </div>
          <div className="page-body">
            <Enlarge src={getLang() === "ko" ? "/images/menu-first-page_ko.jpg" : "/images/menu-first-page.jpg"} thumb={getLang() === "ko" ? "/images/menu-first-page_ko_small.jpg" : undefined} alt={t("menu.alt1")} onOpen={onOpenLightbox} />
            <div className="note">{t("menu.note")}</div>
            <Enlarge src={getLang() === "ko" ? "/images/menu-second-page_ko.jpg" : "/images/menu-second-page.jpg"} thumb={getLang() === "ko" ? "/images/menu-second-page_ko_small.jpg" : undefined} alt={t("menu.alt2")} onOpen={onOpenLightbox} />
            <div className="note">{t("menu.note")}</div>
          </div>
        </main>
      )}

      {page === "deliveryinfo" && (
        <main className="delivery m-page">
          <div className="page-top">
            <div className="page-banner"><img src="/images/deliveryinfobanner.jpg" alt="" style={{ objectPosition: "50% 50%" }} /></div>
            <h1 className="page-title">{t("delivery.title")}</h1>
          </div>
          <div className="page-body">
            <DeliveryCny />
            {getLang() === "zh" ? (
              <p className="intro">本店提供冷凍餃類、冷凍蔥油餅<span className="hang">、</span><br />火鍋等品項之宅配服務<br />如有訂購需求請來信或來電告知</p>
            ) : (
              <p className="intro">{t("delivery.intro")}</p>
            )}
            {getLang() === "zh" ? (
              <div className="free">* 宅配金額滿＄2200<span className="hang">，</span><br />可享免運費優惠<span className="hang">；</span><br />未滿酌收運費＄250 *</div>
            ) : (
              <div className="free">{t("delivery.free")}</div>
            )}
            <div className="sheet-whole">
              <Enlarge src="/images/deliveryprices.jpg" alt={t("delivery.alt")} onOpen={onOpenLightbox} />
            </div>
            <p className="price-note">{t("delivery.note")}</p>
          </div>
        </main>
      )}

      {page === "contactus" && (
        <main className="takeout m-page">
          <div className="page-top">
            <div className="page-banner"><img src="/images/contactusbanner.jpg" alt="" style={{ objectPosition: "50% 50%" }} /></div>
            <h1 className="page-title">{t("takeout.title")}</h1>
          </div>
          <div className="page-body">
            <div className="call">
              {getLang() === "zh" ? <p>若訂單時間較為緊迫，<br />歡迎來電訂餐</p> : <p>{t("takeout.call")}</p>}
              <a className="tel-btn tel-btn--takeout" href="tel:0223411685">
                <PhoneIcon />
                <span>(02) 2341-1685</span>
              </a>
            </div>
            <TakeoutCards />
          </div>
        </main>
      )}

      <Footer />

      {shownSrc && (
        <div className={"lightbox" + (lbOut ? " lightbox--out" : "")} role="dialog" aria-label={t("aria.lightbox")}>
          <button type="button" className="lightbox__close" aria-label={t("aria.close")} onClick={onCloseLightbox}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
              <path d="M5 5l14 14M19 5L5 19" />
            </svg>
          </button>
          <div className="lightbox__stage">
            <img src={shownSrc} alt="" />
          </div>
        </div>
      )}
    </div>
  );
}
