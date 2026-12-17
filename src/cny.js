import React from "react";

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
  return (
    <section className="news news--top">
      <h2 className="sec-title">最新消息</h2>
      <ul className="news-list">
        <li className="news-item news-item--cny cny-news">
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
        </li>
        <li className="news-item news-item--orig">
          <p className="news__text">
            <span>外帶自取 QR Code 訂餐服務正式上線</span>
            <span>即日起可透過外帶自取頁面內 QR Code 連結點餐自取</span>
            <span>如希望較快取餐，仍可於營業時間來電訂餐，我們很樂意為您協助安排</span>
          </p>
        </li>
      </ul>
      <div className="news-dots" aria-hidden="true"><span className="is-on" /><span /></div>
    </section>
  );
}
