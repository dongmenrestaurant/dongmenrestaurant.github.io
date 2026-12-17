import React, { useState } from "react";

export const DELIVERY_URL = "https://dongmen-shop.web.app/?type=delivery";
export const PICKUP_URL = "https://dongmen-shop.web.app/?type=pickup";
const ORDER_URL = "https://qrorder.lcc.com.tw:8083/index.aspx?StoreNumber=289&Mode=line";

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
      <div className="cny-label"><span>春節宅配</span></div>
      <a className="btn-primary delivery-cta" href={DELIVERY_URL} target="_blank" rel="noopener noreferrer">
        <span>前往宅配訂購</span>
        <ArrowIcon />
      </a>
    </div>
  );
}

export function TakeoutCards() {
  return (
    <div className="takeout-cards">
      <a className="order-card qr-card" href={ORDER_URL} target="_blank" rel="noopener noreferrer">
        <span className="qr"><img src="/images/takeout-qrcode.png" alt="外帶自取QRcode" /></span>
        <span className="btn-primary card-btn"><span>點我線上點餐</span><span className="chev" aria-hidden="true">›</span></span>
      </a>
      <a className="order-card qr-card cny-card cny-pickup" href={PICKUP_URL} target="_blank" rel="noopener noreferrer">
        <span className="qr"><img src="/images/cny-pickup-qr.png" alt="除夕自取預訂 QR Code" /></span>
        <span className="btn-primary card-btn"><span>點我除夕自取預訂</span><span className="chev" aria-hidden="true">›</span></span>
      </a>
    </div>
  );
}

export function CnyNews() {
  const [slide, setSlide] = useState(0);
  return (
    <section className="news news--top">
      <h2 className="sec-title">最新消息</h2>
      <div className="news-carousel">
        <div className="news-viewport">
          <div className="news-item news-item--orig" hidden={slide !== 0}>
            <p className="news__text">
              <span><span className="m-keep">外帶自取</span> <span className="m-keep">QR Code</span> <br className="m-br" />訂餐服務正式上線</span>
              <span>即日起可透過<br className="m-br" /><span className="m-keep">外帶自取</span>頁面內 <br className="m-br" /><span className="m-keep">QR Code</span> 連結點餐自取</span>
              <span>如希望較快取餐，<br className="m-br" />仍可於營業時間來電訂餐，<br className="m-br" />我們很樂意為您協助安排</span>
            </p>
          </div>
          <div className="news-item news-item--orig cny-news" hidden={slide !== 1}>
            <p className="news__text">
              <span>春節宅配・除夕自取<br className="cny-br" />開放預訂</span>
              <span>春節宅配線上訂購現已開放，<br className="m-br" />滿<span className="m-keep">＄2200</span> 免運，<br className="m-br" />未滿酌收運費<span className="m-keep">＄250</span>。</span>
              <span>除夕當天也可線上<span className="m-keep">預訂自取</span>，<br className="m-br" />歡迎提早下單。</span>
            </p>
          </div>
        </div>
        <div className="news-dots" role="tablist" aria-label="最新消息">
          <button type="button" role="tab" className={slide === 0 ? "is-on" : ""} aria-label="外帶自取 QR Code 訂餐" aria-selected={slide === 0} onClick={() => setSlide(0)} />
          <button type="button" role="tab" className={slide === 1 ? "is-on" : ""} aria-label="春節宅配與除夕自取" aria-selected={slide === 1} onClick={() => setSlide(1)} />
        </div>
      </div>
      <div className="cny-news__links">
        <a className="btn-primary news-cta" href={DELIVERY_URL} target="_blank" rel="noopener noreferrer">
          <span>春節宅配</span>
          <ArrowIcon />
        </a>
        <a className="btn-primary news-cta" href={PICKUP_URL} target="_blank" rel="noopener noreferrer">
          <span>除夕自取</span>
          <ArrowIcon />
        </a>
      </div>
    </section>
  );
}
