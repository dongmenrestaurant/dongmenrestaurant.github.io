import React, { useEffect, useRef, useState } from "react";
import { getLang, segmentJa, t } from "./i18n";

function glue(text) {
  const plain = String(text).replace(/[\u200b\u2060]/g, "");
  const next = plain
    .replaceAll("QR Code", "QR\u00A0Code")
    .replaceAll("New Year's", "New\u00A0Year's")
    .replaceAll("New Year", "New\u00A0Year")
    .replaceAll("석달그믐 당일", "석달그믐\u00A0당일")
    .replaceAll("배송비 $250", "배송비\u00A0$250")
    .replaceAll("$2200 이상", "$2200\u00A0이상")
    .replaceAll("送料$", "送料\u2060$");
  return getLang() === "ja" ? segmentJa(next) : next;
}

export const DELIVERY_URL = "https://dongmen-shop.web.app/?type=delivery";
export const PICKUP_URL = "https://dongmen-shop.web.app/?type=pickup";
const ORDER_URL = "https://qrorder.lcc.com.tw:8083/index.aspx?StoreNumber=289&Mode=line";

function shopLink(url) {
  const lang = getLang();
  if (lang === "zh") return url;
  return url + "&lang=" + lang;
}

function ArrowIcon() {
  return (
    <svg className="ico-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function DeliveryCny() {
  return (
    <div className="cny-delivery delivery-entry">
      <div className="cny-label"><span>{t("delivery.cnyLabel")}</span></div>
      {getLang() === "en" ? <p className="cny-ship">{t("delivery.shipDates")}</p> : null}
      <a className="btn-primary delivery-cta" href={shopLink(DELIVERY_URL)} target="_blank" rel="noopener noreferrer">
        <span>{t("delivery.cta")}</span>
        <ArrowIcon />
      </a>
    </div>
  );
}

export function TakeoutCards() {
  return (
    <div className="takeout-cards">
      <a className="order-card qr-card" href={ORDER_URL} target="_blank" rel="noopener noreferrer">
        <span className="qr"><img src="/images/takeout-qrcode.png" alt={t("takeout.qrAlt")} /></span>
        <span className="btn-primary card-btn"><span>{t("takeout.order")}</span><span className="chev" aria-hidden="true">›</span></span>
      </a>
      <a className="order-card qr-card cny-card cny-pickup" href={shopLink(PICKUP_URL)} target="_blank" rel="noopener noreferrer">
        <span className="qr"><img src="/images/cny-pickup-qr.png" alt={t("takeout.pickupAlt")} /></span>
        <span className="btn-primary card-btn"><span>{t("takeout.pickupBtn")}</span><span className="chev" aria-hidden="true">›</span></span>
      </a>
    </div>
  );
}

export function CnyNews() {
  const [slide, setSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchX = useRef(null);

  useEffect(() => {
    if (paused) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const id = window.setInterval(() => setSlide((current) => (current + 1) % 2), 5000);
    return () => window.clearInterval(id);
  }, [paused, slide]);

  return (
    <section className="news news--top">
      <h2 className="sec-title">{t("news.title")}</h2>
      <div
        className="news-carousel"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onTouchStart={(event) => {
          setPaused(true);
          touchX.current = event.touches[0].clientX;
        }}
        onTouchEnd={(event) => {
          const start = touchX.current;
          touchX.current = null;
          if (start != null) {
            const delta = event.changedTouches[0].clientX - start;
            if (delta <= -40) setSlide((current) => (current + 1) % 2);
            else if (delta >= 40) setSlide((current) => (current + 1) % 2);
          }
          setPaused(false);
        }}
      >
        <div className="news-viewport">
          <div className={"news-item news-item--orig cny-news" + (slide === 0 ? " is-active" : "")} aria-hidden={slide !== 0}>
            <p className="news__text">
              {getLang() === "zh" ? (
                <>
                  <span>春節宅配・除夕自取 開放預訂</span>
                  <span>
                    <span className="m-line">春節宅配線上訂購現已開放，</span>
                    <span className="m-line">滿$2200 免運，未滿酌收運費$250。</span>
                  </span>
                  <span>
                    <span className="m-line">除夕當天也可線上預訂自取，</span>
                    <span className="m-line">歡迎提早下單。</span>
                  </span>
                </>
              ) : (
                <>
                  <span className="news__flow">{glue(t("news.cnyTitle"))}</span>
                  <span className="news__flow">{glue(t("news.cnyBody"))}</span>
                </>
              )}
            </p>
            <div className="news-card__actions">
              <a className="btn-primary news-cta" href={shopLink(DELIVERY_URL)} target="_blank" rel="noopener noreferrer">
                <span>{t("news.btnDelivery")}</span>
                <ArrowIcon />
              </a>
              <a className="btn-primary news-cta" href={shopLink(PICKUP_URL)} target="_blank" rel="noopener noreferrer">
                <span>{t("news.btnPickup")}</span>
                <ArrowIcon />
              </a>
            </div>
          </div>
          <div className={"news-item news-item--orig" + (slide === 1 ? " is-active" : "")} aria-hidden={slide !== 1}>
            <p className="news__text">
              {getLang() === "zh" ? (
                <>
                  <span>
                    <span className="m-line">外帶自取 QR Code </span>
                    <span className="m-line">訂餐服務正式上線</span>
                  </span>
                  <span>
                    <span className="m-line">即日起可透過外帶自取頁面內 </span>
                    <span className="m-line">QR Code 連結點餐自取</span>
                  </span>
                  <span>
                    <span className="m-line">如希望較快取餐，仍可於營業時間</span>
                    <span className="m-line">來電訂餐，我們很樂意為您協助安排</span>
                  </span>
                </>
              ) : (
                <>
                  <span className="news__flow">{glue(t("news.qrTitle"))}</span>
                  <span className="news__flow">{glue(t("news.qrBody"))}</span>
                </>
              )}
            </p>
            <div className="news-card__actions news-card__actions--one">
              <a className="btn-primary news-cta" href={ORDER_URL} target="_blank" rel="noopener noreferrer">
                <span>{t("news.btnTakeout")}</span>
                <ArrowIcon />
              </a>
            </div>
          </div>
        </div>
        <div className="news-dots" role="tablist" aria-label={t("news.title")}>
          <button type="button" role="tab" className={slide === 0 ? "is-on" : ""} aria-label={t("aria.newsCny")} aria-selected={slide === 0} onClick={() => setSlide(0)} />
          <button type="button" role="tab" className={slide === 1 ? "is-on" : ""} aria-label={t("aria.newsQr")} aria-selected={slide === 1} onClick={() => setSlide(1)} />
        </div>
      </div>
    </section>
  );
}
