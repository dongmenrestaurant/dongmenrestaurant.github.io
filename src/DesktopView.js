import React from "react";
import { CnyNews, DeliveryCny, TakeoutCards } from "./cny";
import { getLang, t } from "./i18n";
import LangSwitch from "./i18n/LangSwitch";

const MAPS = "https://maps.app.goo.gl/CqFkUW5v8ETERUJT6";
const FACEBOOK = "https://www.facebook.com/profile.php?id=100064091051137&mibextid=PtKPJ9";
const INSTAGRAM = "https://www.instagram.com/dongmen_dumpling/";

const NAV = [
  ["aboutus", "nav.history"],
  ["menu", "nav.food"],
  ["deliveryinfo", "nav.delivery"],
  ["contactus", "nav.takeout"],
];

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

function Footer() {
  return (
    <>
      <hr className="footer-divider" />
      <footer className="site-footer">
        <div className="footer-in">
          <div className="footer-col footer-col--l">
            <div className="footer-h">{t("footer.contact")}</div>
            <a className="footer-tel" href="tel:0223411685">(02) 2341-1685</a>
            <a className="footer-mail" href="mailto:dumpling.tw@gmail.com">dumpling.tw@gmail.com</a>
          </div>
          <div className="footer-col footer-col--c">
            <div className="footer-h">{t("footer.hours")}</div>
            <Hours />
          </div>
          <div className="footer-col footer-col--r">
            <div className="footer-h">{t("footer.links")}</div>
            <div className="social">
              <a href={MAPS} target="_blank" rel="noopener noreferrer" aria-label={t("aria.maps")}><i className="i-map" /></a>
              <a href={FACEBOOK} target="_blank" rel="noopener noreferrer" aria-label={t("aria.facebook")}><i className="i-fb" /></a>
              <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" aria-label={t("aria.instagram")}><i className="i-ig" /></a>
              <a href="mailto:dumpling.tw@gmail.com" aria-label={t("aria.email")}><i className="i-mail" /></a>
            </div>
          </div>
        </div>
        <div className="copyright"><span>{t("footer.copyright")}</span></div>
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

export default function DesktopView({ page, onNavigate, onOpenLightbox, lightboxSrc, onCloseLightbox }) {
  const go = (event, next) => {
    event.preventDefault();
    onNavigate(next);
  };

  return (
    <div className="d-root">
      <header className="site-header">
        <a className="brand" href="#home" aria-label={t("aria.home")} onClick={(event) => go(event, "homepage")}>
          <img src="/images/logo/logo-horizontal.svg" alt={t("footer.logoAlt")} />
        </a>
        <nav className="nav">
          {NAV.map(([id, label]) => (
            <a
              key={id}
              className={page === id ? "nav__a is-current" : "nav__a"}
              href={"#" + id}
              onClick={(event) => go(event, id)}
            >
              {t(label)}
            </a>
          ))}
        </nav>
        <span className="header-spacer"><LangSwitch /></span>
      </header>

      {page === "homepage" && (
        <main className="home d-page">
          <CnyNews />
          <section className="row row--about">
            <div className="row__text">
              <h2 className="sec-title">{t("home.aboutTitle")}</h2>
              <p className="prose indent">{t("home.aboutBody")}</p>
              <a className="more" href="#aboutus" onClick={(event) => go(event, "aboutus")}>{t("home.more")}</a>
            </div>
            <div className="row__photo"><img src="/images/picture2.jpg" alt="" style={{ objectPosition: "50% 38%" }} /></div>
          </section>
          <section className="row row--food">
            <div className="row__photo"><img src="/images/foodpicture.jpg" alt="" style={{ objectPosition: "30% 50%" }} /></div>
            <div className="row__text">
              <h2 className="sec-title">{t("home.foodTitle")}</h2>
              <p className="prose indent">{t("home.foodBody1")}</p>
              <p className="prose indent">{t("home.foodBody2")}</p>
              <a className="more" href="#menu" onClick={(event) => go(event, "menu")}>{t("home.more")}</a>
            </div>
          </section>
        </main>
      )}

      {page === "aboutus" && (
        <main className="history d-page">
          <div className="page-top">
            <div className="page-banner"><img src="/images/aboutusbanner.jpg" alt="" style={{ objectPosition: "50% 45%" }} /></div>
            <h1 className="page-title">{t("history.title")}</h1>
          </div>
          <div className="page-body wrap">
            <p className="prose lead">{t("history.p1")}</p>
            <div className="hrow">
              <p className="prose indent">{t("history.p2")}</p>
              <figure><img src="/images/aboutus1.jpg" alt="" /></figure>
            </div>
            <div className="hrow">
              <figure><img src="/images/aboutus2.jpg" alt="" /></figure>
              <p className="prose indent">{t("history.p3")}</p>
            </div>
            <p className="prose lead">{t("history.p4")}</p>
            <div className="hpair">
              <figure style={{ flexGrow: 1.0534 }}><img src="/images/aboutus3.jpg" alt="" /></figure>
              <figure style={{ flexGrow: 1.3891 }}><img src="/images/aboutus4.jpg" alt="" /></figure>
            </div>
          </div>
        </main>
      )}

      {page === "menu" && (
        <main className="menu d-page">
          <div className="page-top">
            <div className="page-banner"><img src="/images/menubanner.jpg" alt="" style={{ objectPosition: "50% 50%" }} /></div>
            <h1 className="page-title">{t("menu.title")}</h1>
          </div>
          <div className="page-body wrap">
            <Enlarge src={getLang() === "ko" ? "/images/menu-first-page_ko.jpg" : "/images/menu-first-page.jpg"} thumb={getLang() === "ko" ? "/images/menu-first-page_ko_small.jpg" : undefined} alt={t("menu.alt1")} onOpen={onOpenLightbox} />
            <div className="note">{t("menu.note")}</div>
            <Enlarge src={getLang() === "ko" ? "/images/menu-second-page_ko.jpg" : "/images/menu-second-page.jpg"} thumb={getLang() === "ko" ? "/images/menu-second-page_ko_small.jpg" : undefined} alt={t("menu.alt2")} onOpen={onOpenLightbox} />
            <div className="note">{t("menu.note")}</div>
          </div>
        </main>
      )}

      {page === "deliveryinfo" && (
        <main className="delivery d-page">
          <div className="page-top">
            <div className="page-banner"><img src="/images/deliveryinfobanner.jpg" alt="" style={{ objectPosition: "50% 50%" }} /></div>
            <h1 className="page-title">{t("delivery.title")}</h1>
          </div>
          <div className="page-body wrap">
            <DeliveryCny />
            {getLang() === "zh" ? (
              <p className="intro">本店提供冷凍餃類、冷凍蔥油餅、火鍋等品項之宅配服務<br />如有訂購需求請來信或來電告知</p>
            ) : (
              <p className="intro">{t("delivery.intro")}</p>
            )}
            <div className="free">{t("delivery.free")}</div>
            <div className="sheet-whole">
              <Enlarge src="/images/deliveryprices.jpg" alt={t("delivery.alt")} onOpen={onOpenLightbox} />
              <p className="price-note">{t("delivery.note")}</p>
            </div>
          </div>
        </main>
      )}

      {page === "contactus" && (
        <main className="takeout d-page">
          <div className="page-top">
            <div className="page-banner"><img src="/images/contactusbanner.jpg" alt="" style={{ objectPosition: "50% 50%" }} /></div>
            <h1 className="page-title">{t("takeout.title")}</h1>
          </div>
          <div className="page-body wrap">
            <div className="call"><p>{t("takeout.call")}</p></div>
            <TakeoutCards />
          </div>
        </main>
      )}

      <Footer />

      {lightboxSrc && (
        <div className="lightbox" role="dialog" aria-label={t("aria.lightbox")}>
          <button type="button" className="lightbox__close" aria-label={t("aria.close")} onClick={onCloseLightbox}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
              <path d="M5 5l14 14M19 5L5 19" />
            </svg>
          </button>
          <div className="lightbox__stage" onClick={onCloseLightbox}>
            <img src={lightboxSrc} alt="" />
          </div>
        </div>
      )}
    </div>
  );
}
