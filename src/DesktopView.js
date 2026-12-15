import React from "react";

const MAPS = "https://maps.app.goo.gl/CqFkUW5v8ETERUJT6";
const FACEBOOK = "https://www.facebook.com/profile.php?id=100064091051137&mibextid=PtKPJ9";
const INSTAGRAM = "https://www.instagram.com/dongmen_dumpling/";
const ORDER = "https://qrorder.lcc.com.tw:8083/index.aspx?StoreNumber=289&Mode=line";

const NAV = [
  ["aboutus", "東門歷史"],
  ["menu", "美食介紹"],
  ["deliveryinfo", "宅配資訊"],
  ["contactus", "外帶自取"],
];

function ZoomIcon() {
  return (
    <svg className="ico-zoom" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="M15.5 15.5L21 21M10.5 7.5v6M7.5 10.5h6" />
    </svg>
  );
}

function Hours() {
  return (
    <div className="hours">
      <div className="d"><span className="d__w">一</span><span className="d__s">～</span><span className="d__w">四</span></div>
      <div className="t t1">11:00--14:00</div>
      <div className="t t2">17:00--20:40</div>
      <div className="d"><span className="d__w d__w--mid">五</span></div>
      <div className="t t1">11:00--14:00</div>
      <div className="t t2">17:00--21:00</div>
      <div className="d"><span className="d__w">六</span><span className="d__s">～</span><span className="d__w">日</span></div>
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
            <div className="footer-h">聯絡資訊</div>
            <a className="footer-tel" href="tel:0223411685">(02) 2341-1685</a>
            <a className="footer-mail" href="mailto:dumpling.tw@gmail.com">dumpling.tw@gmail.com</a>
          </div>
          <div className="footer-col footer-col--c">
            <div className="footer-h">營業時間</div>
            <Hours />
          </div>
          <div className="footer-col footer-col--r">
            <div className="footer-h">外部連結</div>
            <div className="social">
              <a href={MAPS} target="_blank" rel="noopener noreferrer" aria-label="Google Maps"><i className="i-map" /></a>
              <a href={FACEBOOK} target="_blank" rel="noopener noreferrer" aria-label="Facebook"><i className="i-fb" /></a>
              <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><i className="i-ig" /></a>
              <a href="mailto:dumpling.tw@gmail.com" aria-label="Email"><i className="i-mail" /></a>
            </div>
          </div>
        </div>
        <div className="copyright"><span>東門餃子館 © All rights reserved.</span></div>
      </footer>
    </>
  );
}

function Enlarge({ src, alt, onOpen }) {
  const open = (event) => {
    event.preventDefault();
    onOpen(src);
  };
  return (
    <div className="enlarge">
      <a className="enlarge__img" href={src} onClick={open}>
        <img src={src} alt={alt} />
      </a>
      <a className="enlarge__hint" href={src} onClick={open}>
        <ZoomIcon />
        <span>點擊放大</span>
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
        <a className="brand" href="#home" aria-label="東門餃子館 首頁" onClick={(event) => go(event, "homepage")}>
          <img src="/images/logo/logo-horizontal.svg" alt="東門餃子館 DONGMEN DUMPLING RESTAURANT" />
        </a>
        <nav className="nav">
          {NAV.map(([id, label]) => (
            <a
              key={id}
              className={page === id ? "nav__a is-current" : "nav__a"}
              href={"#" + id}
              onClick={(event) => go(event, id)}
            >
              {label}
            </a>
          ))}
        </nav>
        <span className="header-spacer" />
      </header>

      {page === "homepage" && (
        <main className="home d-page">
          <section className="row row--about">
            <div className="row__text">
              <h2 className="sec-title">關於東門</h2>
              <p className="prose indent">民國50年的某個傍晚，在台北信義路跟金山南路街口，一對父子正緩緩推著一臺破舊的木製攤車，一路嘰嘎的車輪聲引來了路人的注意，生澀的年輕人不好意思把頭壓得更低了！今日是他們開張的第一天，也是東門餃子館的誕生日，算算看至今已有60餘個寒暑，這份從街頭開始累積的滋味，也在時光流轉中，悄悄成為許多人心中難以忘懷的回憶。</p>
              <a className="more" href="#aboutus" onClick={(event) => go(event, "aboutus")}>了解更多</a>
            </div>
            <div className="row__photo"><img src="/images/picture2.jpg" alt="" style={{ objectPosition: "50% 38%" }} /></div>
          </section>
          <section className="row row--food">
            <div className="row__photo"><img src="/images/foodpicture.jpg" alt="" style={{ objectPosition: "30% 50%" }} /></div>
            <div className="row__text">
              <h2 className="sec-title">美食介紹</h2>
              <p className="prose indent">東門餃子館經歷了長久的經營，秉持著專心追求最美味、最道地菜色的信念，始終堅持以最單純的做法，呈現最真實的滋味。從選材、製作到上桌，每一道料理都投注了我們對品質的重視與對顧客的用心，希望讓每一位來到店裡的朋友，都能在熟悉的味道中感受到安心與滿足。</p>
              <p className="prose indent">我們不斷累積經驗、調整細節，只為讓傳承下來的經典風味能夠穩定呈現。無論是水餃、鍋貼，或是各式家常菜色，皆以新鮮食材與扎實工序製作。誠摯歡迎您走進東門餃子館，細細品嚐我們為您準備的精緻菜單，與我們一同分享這份歷久彌新的好味道。</p>
              <a className="more" href="#menu" onClick={(event) => go(event, "menu")}>了解更多</a>
            </div>
          </section>
          <section className="news">
            <h2 className="sec-title">最新消息</h2>
            <p className="news__text">
              <span>外帶自取 QR Code 訂餐服務正式上線</span>
              <span>即日起可透過外帶自取頁面內 QR Code 連結點餐自取</span>
              <span>如希望較快取餐，仍可於營業時間來電訂餐，我們很樂意為您協助安排</span>
            </p>
          </section>
        </main>
      )}

      {page === "aboutus" && (
        <main className="history d-page">
          <div className="page-top">
            <div className="page-banner"><img src="/images/aboutusbanner.jpg" alt="" style={{ objectPosition: "50% 45%" }} /></div>
            <h1 className="page-title">東門歷史</h1>
          </div>
          <div className="page-body wrap">
            <p className="prose lead">民國50年的某個傍晚，在台北信義路跟金山南路街口，一對父子正緩緩推著一臺破舊的木製攤車，一路嘰嘎的車輪聲引來了路人的注意，生澀的年輕人不好意思把頭壓得更低了！今日是他們開張的第一天，也是東門餃子館的誕生日，算算看至今已有60餘個寒暑！</p>
            <div className="hrow">
              <p className="prose indent">日子一天天過去，店裡面用的麵粉從一天不到半包慢慢變成兩包，三包，老老闆也退休了，換上剛過門的媳婦，小老闆帶著新婚妻子忙碌的招呼往來的客人，口碑在人來人往中慢慢的傳遞開來，原來的攤車早已經不堪使用！終於在民國57年遷到餃子館現址，在老闆細心研究並參考山東老家道地的口味，水餃從1種 2種 3種，到現在有了蒸餃，鍋貼，生意是一天比一天好。</p>
              <figure><img src="/images/aboutus1.jpg" alt="" /></figure>
            </div>
            <div className="hrow">
              <figure><img src="/images/aboutus2.jpg" alt="" /></figure>
              <p className="prose indent">還記得老人家們提起當年的小故事，有一則是形容當時的生意，ㄧ到晚上12點下班時間，小學徒趕忙跑去上門板，準備打烊，而晚到的客人邊跑邊喊“別關門！別關門！等我啊～”，兩人在門裡門外爭執的畫面，在當年外食不方便的年代，可是天天上演的。想當然爾，每次都是客人贏了，而小學徒不免要唉上老闆的一頓罵，也別怪小學徒不懂人情，一天十四.五個鐘頭不停的擀水餃皮，實在是令人吃不消啊！一晃眼，年輕的老闆也變成了滿頭華髮的老人家了。</p>
            </div>
            <p className="prose lead">在他老人家65歲，準備作心臟手術前，他把小兒子叫到跟前，把掌管餃子館的鑰匙交給了他，並仔細訓示經營之道，這是第二次交接也是餃子館第三任的老闆。</p>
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
            <h1 className="page-title">美食介紹</h1>
          </div>
          <div className="page-body wrap">
            <Enlarge src="/images/menu-first-page.jpg" alt="菜單第一頁" onOpen={onOpenLightbox} />
            <div className="note">* 更多品項及季節限定菜色請至外帶自取網頁查看 *</div>
            <Enlarge src="/images/menu-second-page.jpg" alt="菜單第二頁" onOpen={onOpenLightbox} />
            <div className="note">* 更多品項及季節限定菜色請至外帶自取網頁查看 *</div>
          </div>
        </main>
      )}

      {page === "deliveryinfo" && (
        <main className="delivery d-page">
          <div className="page-top">
            <div className="page-banner"><img src="/images/deliveryinfobanner.jpg" alt="" style={{ objectPosition: "50% 50%" }} /></div>
            <h1 className="page-title">宅配資訊</h1>
          </div>
          <div className="page-body wrap">
            <p className="intro">本店提供冷凍餃類、冷凍蔥油餅、火鍋等品項之宅配服務<br />如有訂購需求請來信或來電告知</p>
            <div className="free">* 宅配金額滿＄2200，可享免運費優惠；未滿酌收運費＄250 *</div>
            <div className="sheet-whole">
              <Enlarge src="/images/deliveryprices.jpg" alt="宅配價目表" onOpen={onOpenLightbox} />
              <p className="price-note">* 如有需其他品項之宅配服務請來電洽詢 *</p>
            </div>
          </div>
        </main>
      )}

      {page === "contactus" && (
        <main className="takeout d-page">
          <div className="page-top">
            <div className="page-banner"><img src="/images/contactusbanner.jpg" alt="" style={{ objectPosition: "50% 50%" }} /></div>
            <h1 className="page-title">外帶自取</h1>
          </div>
          <div className="page-body wrap">
            <div className="call"><p>若訂單時間較為緊迫，歡迎來電訂餐</p></div>
            <a className="qr" href={ORDER} target="_blank" rel="noopener noreferrer">
              <img src="/images/takeout-qrcode.png" alt="外帶自取QRcode" />
            </a>
          </div>
        </main>
      )}

      <Footer />

      {lightboxSrc && (
        <div className="lightbox" role="dialog" aria-label="放大檢視">
          <button type="button" className="lightbox__close" aria-label="關閉" onClick={onCloseLightbox}>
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
