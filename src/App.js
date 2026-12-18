/* src/App.js */
import "./App.css";

import React, { useEffect, useState } from 'react'
import MobileView from "./MobileView";
import DesktopView from "./DesktopView";
import { applyHead, pageFromHash, rememberPage, t } from "./i18n";

function resetPageScroll() {
  const zero = (node) => {
    if (!node) return;
    node.scrollTop = 0;
    node.scrollLeft = 0;
  };
  window.scrollTo(0, 0);
  zero(document.scrollingElement);
  zero(document.documentElement);
  zero(document.body);
  const nodes = document.body.querySelectorAll("*");
  for (let i = 0; i < nodes.length; i += 1) {
    const node = nodes[i];
    if (node.closest && node.closest(".lightbox, .splash, .dsplash")) continue;
    if (node.scrollTop || node.scrollLeft) zero(node);
  }
}

class App extends React.Component {

  constructor(props) {
    super(props);

    this.state = {
      currentPage: pageFromHash(),
      hideLoadingPage: false,
      showHomepage: false,
      menuOpen: false,
      lightboxSrc: null,
    }
  }

  componentDidMount() {
    this.onKeyDown = (event) => {
      if (event.key === "Escape") {
        this.setState({ menuOpen: false, lightboxSrc: null });
        document.body.style.overflow = "";
      }
    };
    this.onPageShow = (event) => {
      if (event.persisted) this.startOpeningAnimation();
    };
    window.addEventListener("keydown", this.onKeyDown);
    window.addEventListener("pageshow", this.onPageShow);
    document.documentElement.style.overflowAnchor = "none";
    applyHead();
    this.startOpeningAnimation();
  }

  scheduleScrollReset() {
    const generation = (this._scrollGeneration || 0) + 1;
    this._scrollGeneration = generation;
    const run = () => {
      if (this._unmounted || this._scrollGeneration !== generation) return;
      resetPageScroll();
    };
    run();
    window.requestAnimationFrame(() => {
      run();
      window.requestAnimationFrame(run);
    });
    window.setTimeout(run, 0);
    window.setTimeout(run, 60);
  }

  startOpeningAnimation() {
    if (this.splashTimers) this.splashTimers.forEach(clearTimeout);
    clearTimeout(this.splashImageFallback);
    const arm = () => {
      this.splashTimers = [
        setTimeout(() => {
          if (this._unmounted) return;
          this.setState({ hideLoadingPage: true });
        }, 1000),
        setTimeout(() => {
          if (this._unmounted) return;
          this.setState({ showHomepage: true });
        }, 1500),
      ];
    };
    const mobile = window.matchMedia("(max-width: 1024px)").matches;
    if (!mobile) {
      arm();
      return;
    }
    this.setState({ hideLoadingPage: false, showHomepage: false, menuOpen: false });
    let armed = false;
    const beginAfterPaint = () => {
      if (armed || this._unmounted) return;
      armed = true;
      clearTimeout(this.splashImageFallback);
      requestAnimationFrame(() => requestAnimationFrame(arm));
    };
    const splashImage = document.querySelector(".splash__bg");
    this.splashImageFallback = setTimeout(beginAfterPaint, 8000);
    const go = () => beginAfterPaint();
    if (!splashImage || splashImage.complete) {
      go();
      return;
    }
    splashImage.addEventListener("load", go, { once: true });
    splashImage.addEventListener("error", go, { once: true });
  }

  componentDidUpdate(prevProps, prevState) {
    document.body.classList.toggle("menu-open", this.state.menuOpen);
    document.body.classList.toggle("lightbox-open", !!this.state.lightboxSrc);
    document.body.style.overflow = (this.state.menuOpen || this.state.lightboxSrc) ? "hidden" : "";
    if (prevState.currentPage !== this.state.currentPage) {
      void document.body.offsetHeight;
      this.scheduleScrollReset();
    }
  }

  componentWillUnmount() {
    this._unmounted = true;
    if (this.splashTimers) this.splashTimers.forEach(clearTimeout);
    clearTimeout(this.splashImageFallback);
    window.removeEventListener("keydown", this.onKeyDown);
    window.removeEventListener("pageshow", this.onPageShow);
    document.body.classList.remove("menu-open", "lightbox-open");
    document.body.style.overflow = "";
  }

  openLightbox(src) {
    this.setState({ lightboxSrc: src });
  }

  render() {
    const onSubmit = (event) => {
      event.preventDefault();
    };

    const navigateToAboutUsPage = () => {
      this.setState({
        currentPage: "aboutus",
        menuOpen: false,
      });
    }

    const navigateToHomepage = () => {
      this.setState({
        currentPage: "homepage",
        menuOpen: false,
      });
    }

    const navigateToMenuPage = () => {
      this.setState({
        currentPage: "menu",
        menuOpen: false,
      });
    }

    const navigateToDeliveryInfoPage = () => {
      this.setState({
        currentPage: "deliveryinfo",
        menuOpen: false,
      });
    }

    const navigateToContactUsPage = () => {
      this.setState({
        currentPage: "contactus",
        menuOpen: false,
      });
    }

    const navbar = (
      <div className={this.state.menuOpen ? "navbar navbar-open" : "navbar"}>
        <img className="navbar-logo" src="/images/dmlogo.png" alt="東門餃子館" onClick={navigateToHomepage}/>
        <button
          type="button"
          className="navbar-toggle"
          aria-label={this.state.menuOpen ? "關閉選單" : "開啟選單"}
          aria-expanded={this.state.menuOpen}
          onClick={() => this.setState({ menuOpen: !this.state.menuOpen })}
        >
          <span />
          <span />
          <span />
        </button>
        <div className="navbar-item" onClick={navigateToAboutUsPage}>
          東門歷史
        </div>
        <div className="navbar-item" onClick={navigateToMenuPage}>
          美食介紹
        </div>
        <div className="navbar-item" onClick={navigateToDeliveryInfoPage}>
          外送資訊
        </div>
        <div className="navbar-item" onClick={navigateToContactUsPage}>
          外帶自取
        </div>
      </div>
    );

    const footer = (
      <>
        <hr className="footer-divider"/>
        <div className="footer">
          <div className="footer-item footer-item-start">

            <div className="contact-info">
  <div className="row">
    <span className="value">聯絡資訊</span>
  </div>

  <div className="row">
    <span className="value">(02) 2341-1685</span>
  </div>

  <div className="row">
    <span className="value">dumpling.tw@gmail.com</span>
  </div>
</div>

          </div>
          <div className="footer-item">

            <div className="business-hours">
    <div className="row">
    <span className="hours">營業時間</span>
  </div>

  <div className="row">
    <span className="day">一～四</span>
    <span className="time">：11:00–14:00 17:00–20:40</span>
  </div>

  <div className="row">
    <span className="day">五</span>
    <span className="time">：11:00–14:00 17:00–21:00</span>
  </div>

  <div className="row">
    <span className="day">六～日</span>
    <span className="time">：11:00–14:30 17:00–21:00</span>
  </div>
</div>

          </div>
          <div className="footer-item footer-item-end">
            <span>
              <a href="https://maps.app.goo.gl/CqFkUW5v8ETERUJT6" target="_blank">
                <img className="footer-icon" src="/images/googlemapsicon.svg"/>
              </a>
            </span>
            <span>
              <a href="https://www.facebook.com/profile.php?id=100064091051137&mibextid=PtKPJ9" target="_blank">
                <img className="footer-icon" src="/images/facebookicon.svg"/>
              </a>
            </span>
            <span>
              <a href="mailto:dumpling.tw@gmail.com" target="_blank">
                <img className="footer-icon" src="/images/emailicon.svg"/>
              </a>
            </span>
            <div>
              東門餃子館 © All rights reserved.
            </div>
          </div>
        </div>
      </>
    );

    const loadingPageBody = (
      <img className="loadingpage-image" src="/images/newhomepage.jpg" alt="" />
    );

    const splash = (
      <div
        className={"splash" + (this.state.hideLoadingPage ? " splash--out" : " splash--in")}
        aria-hidden={this.state.hideLoadingPage ? "true" : "false"}
      >
        <img className="splash__bg" src="/images/picture2.jpg" alt="" />
        <div className="splash__ov" />
        <img className="splash__logo" src="/images/logo/logo-stacked.svg" alt="" />
      </div>
    );

    const desktopSplash = (
      <div
        className={"dsplash" + (this.state.hideLoadingPage ? " splash--out" : " splash--in")}
        aria-hidden={this.state.hideLoadingPage ? "true" : "false"}
      >
        <div className="dsplash__bar dsplash__bar--top" />
        <img src="/images/newhomepage.jpg" alt="東門餃子館" />
        <div className="dsplash__bar dsplash__bar--bottom" />
      </div>
    );

    let body = undefined;

    const homepageBody = (
      <div className="homepage-body">
        <div className="homepage-row">
          <div className="homepage-about-us">
            <div className="homepage-section-title">
              關於東門
            </div>
            <div className="homepage-section-text"style={{fontSize: "20px",textIndent: "2em"}}>
              民國50年的某個傍晚，在台北信義路跟金山南路街口，一對父子正緩緩推著一臺破舊的木製攤車，一路嘰嘎的車輪聲引來了路人的注意，生澀的年輕人不好意思把頭壓得更低了！今日是他們開張的第一天，也是東門餃子館的誕生日，算算看至今已有60餘個寒暑，這份從街頭開始累積的滋味，也在時光流轉中，悄悄成為許多人心中難以忘懷的回憶。
            </div>
            <div className="homepage-button" onClick={navigateToAboutUsPage}>
              了解更多
            </div>
          </div>
          <img className="homepage-about-us-image" src="/images/picture2.jpg"/>
        </div>
        <div className="homepage-row">
          <img className="homepage-food-image" src="/images/foodpicture.jpg" />
          <div className="homepage-food">
            <div className="homepage-section-title">
              美食介紹
            </div>
            <div className="homepage-section-text"
            style={{fontSize: "20px",textIndent: "2em"}}
            >
              東門餃子館經歷了長久的經營，秉持著專心追求最美味、最道地菜色的信念，始終堅持以最單純的做法，呈現最真實的滋味。從選材、製作到上桌，每一道料理都投注了我們對品質的重視與對顧客的用心，希望讓每一位來到店裡的朋友，都能在熟悉的味道中感受到安心與滿足。
              <br/><br/>
              我們不斷累積經驗、調整細節，只為讓傳承下來的經典風味能夠穩定呈現。無論是水餃、鍋貼，或是各式家常菜色，皆以新鮮食材與扎實工序製作。誠摯歡迎您走進東門餃子館，細細品嚐我們為您準備的精緻菜單，與我們一同分享這份歷久彌新的好味道。
            </div>
            <div className="homepage-button" onClick={navigateToMenuPage}>
              了解更多
            </div>
          </div>
        </div>
        <div className="homepage-row">
          <div className="homepage-news">
            <div className="homepage-section-title">
              最新消息
            </div>
            <div
  className="homepage-section-text"
  style={{ textAlign: "center" ,fontSize: "20px"}}
>
  外帶自取 QR Code 訂餐服務正式上線
  <br/>
  即日起可透過外帶自取頁面內 QR Code 連結點餐自取
  <br/>
  如希望較快取餐，仍可於營業時間來電訂餐，我們很樂意為您協助安排
</div>
          </div>
        </div>
      </div>
    );

    const aboutUsBody = (
      <div className="aboutus-body">
        <img className="aboutus-banner-image" src="/images/aboutusbanner.jpg"/>
        <div className="aboutus-paragraph">
          <div className="aboutus-title">
            東門歷史
          </div>
          <div className="aboutus-full-line" style={{textIndent: "2em"}}>
            民國50年的某個傍晚，在台北信義路跟金山南路街口，一對父子正緩緩推著一臺破舊的木製攤車，一路嘰嘎的車輪聲引來了路人的注意，生澀的年輕人不好意思把頭壓得更低了！今日是他們開張的第一天，也是東門餃子館的誕生日，算算看至今已有60餘個寒暑！
          </div>
          <div>
            日子一天天過去，店裡面用的麵粉從一天不到半包慢慢變成兩包，三包，老老闆也退休了，換上剛過門的媳婦，小老闆帶著新婚妻子忙碌地招呼往來的客人，口碑在人來人往中慢慢地傳遞開來，原來的攤車早已經不堪使用！終於在民國57年遷到餃子館現址，在老闆細心研究並參考山東老家道地的口味，水餃從1種 2種 3種，到現在有了蒸餃，鍋貼，生意是一天比一天好。
          </div>
          <img className="aboutus-paragraph-image" src="/images/aboutus1.jpg"/>
          <img className="aboutus-paragraph-image" src="/images/aboutus2.jpg"/>
          <div>
            還記得老人家們提起當年的小故事，有一則是形容當時的生意，一到晚上12點下班時間，小學徒趕忙跑去上門板，準備打烊，而晚到的客人邊跑邊喊“別關門！別關門！等我啊～”，兩人在門裡門外爭執的畫面，在當年外食不方便的年代，可是天天上演的。想當然爾，每次都是客人贏了，而小學徒不免要唉上老闆的一頓罵，也別怪小學徒不懂人情，一天十四、五個鐘頭不停的擀水餃皮，實在是令人吃不消啊！一晃眼，年輕的老闆也變成了滿頭華髮的老人家了。
          </div>
          <div className="aboutus-full-line">
            在他老人家65歲，準備做心臟手術前，他把小兒子叫到跟前，把掌管餃子館的鑰匙交給了他，並仔細訓示經營之道，這是第二次交接也是餃子館第三任的老闆。
          </div>
          <img className="aboutus-paragraph-image" src="/images/aboutus3.jpg"/>
          <img className="aboutus-paragraph-image" src="/images/aboutus4.jpg"/>
        </div>
      </div>
    );

    const menuBody = (
      <div className="menu-body">
        <img className="menu-image" src="/images/menubanner.jpg"/>
        <div className="menu-description">
          <div className="menu-title">
            美食介紹
          </div>
          <div className="menu-container">
            <img
              className="menu-image zoomable-image"
              src="/images/menu-first-page.jpg"
              alt="菜單"
              onClick={() => this.openLightbox("images/menu-first-page.jpg")}
            />
            <div className="menu-image-bottom-text">
              * 更多品項及季節限定菜色請至外帶自取網頁查看 *
            </div>
            <br/><br/><br/><br/>
            <img
              className="menu-image zoomable-image"
              src="/images/menu-second-page.jpg"
              alt="菜單"
              onClick={() => this.openLightbox("images/menu-second-page.jpg")}
            />
            <div className="menu-image-bottom-text">
              * 更多品項及季節限定菜色請至外帶自取網頁查看 *
            </div>
          </div>
        </div>
      </div>
    );

    const deliveryInfoBody = (
      <div className="deliveryinfo-body">
        <img className="deliveryinfo-image" src="/images/deliveryinfobanner_r2.jpg"/>
        <div className="deliveryinfo-description">
          <div className="deliveryinfo-title">
            外送資訊
          </div>
          <div className="deliveryinfo-text">
            東門餃子館目前與 <a href="https://www.foodpanda.com.tw/en/restaurant/w0ll/dong-men-jiao-zi-guan">
               Food Panda 
            </a> 外送服務合作

          </div>
          <div className="deliveryinfo-title">
            宅配資訊
          </div>
          <div className="deliveryinfo-texttwo">
            本店提供冷凍餃類、冷凍蔥油餅、火鍋等品項之宅配服務
            <br/>
            如有訂購需求請來信或來電告知
            <br/><br/>
            * 宅配金額滿$2200，可享免運費優惠；未滿酌收運費$250 *
          </div>
          <div className="deliveryinfo-price">
            <img
              className="deliveryinfo-priceimage zoomable-image"
              src="/images/deliveryprices.jpg"
              alt="宅配價目表"
              onClick={() => this.openLightbox("images/deliveryprices.jpg")}
            />
            <div className="deliveryinfo-priceimage-bottom-text">
              * 如有需其他品項之宅配服務請來電洽詢 *
            </div>
          </div>
        </div>
      </div>
    );

    const contactUsBody = (
      <div className="contactus-body">
        <img className="contactus-image" src="/images/contactusbanner.jpg"/>
        <div className="contactus-description">
          <div className="contactus-title">
            外帶自取
          </div>
          <div className="contactus-text">
            <br/>
            <span  style={{
    textDecoration: "underline",
    textUnderlineOffset: "4px"
  }}>
  若訂單時間較為緊迫，歡迎來電訂餐
</span>
            <br/>
            <br/>
            <br/>
          </div>
          <div className="contactus-text">
<a
  href="https://qrorder.lcc.com.tw:8083/index.aspx?StoreNumber=289&Mode=line"
  target="_blank"
  rel="noopener noreferrer"
>
   <img
    className="contactus-qr"
    src="/images/takeout-qrcode.png"
    alt="外帶自取QRcode"
  />
  </a>
</div>
        </div>
      </div>
    );

    if(this.state.currentPage === "homepage") {
      body = homepageBody;
    } else if(this.state.currentPage === "aboutus") {
      body = aboutUsBody;
    } else if(this.state.currentPage === "menu") {
      body = menuBody;
    } else if(this.state.currentPage === "deliveryinfo") {
      body = deliveryInfoBody;
    } else if(this.state.currentPage === "contactus") {
      body = contactUsBody;
    } else {
      body = homepageBody;
    }

    return (
      <>
        <div className={this.state.hideLoadingPage? "fade-out" : "fade-in"}>
          {loadingPageBody}
        </div>
        {splash}
        {desktopSplash}
        <div className={this.state.showHomepage? "fade-in" : "fade-out"}>
          {navbar}
          {body}
          {footer}
          <DesktopView
            page={this.state.currentPage}
            onNavigate={(next) => {
              rememberPage(next);
              this.setState({ currentPage: next, menuOpen: false });
            }}
            onOpenLightbox={(src) => this.openLightbox(src)}
            lightboxSrc={this.state.lightboxSrc}
            onCloseLightbox={() => this.setState({ lightboxSrc: null })}
          />
          <MobileView
            page={this.state.currentPage}
            menuOpen={this.state.menuOpen}
            onToggleMenu={() => this.setState({ menuOpen: !this.state.menuOpen })}
            onNavigate={(page) => {
              rememberPage(page);
              this.setState({ currentPage: page, menuOpen: false });
            }}
            onOpenLightbox={(src) => this.openLightbox(src)}
            lightboxSrc={this.state.lightboxSrc}
            onCloseLightbox={() => this.setState({ lightboxSrc: null })}
          />
          {this.state.lightboxSrc && (
            <div
              className="lightbox"
              role="dialog"
              aria-modal="true"
              aria-label={t("aria.lightbox")}
              onClick={() => this.setState({ lightboxSrc: null })}
            >
              <button
                type="button"
                className="lightbox-close"
                onClick={() => this.setState({ lightboxSrc: null })}
              >
                關閉
              </button>
              <img
                src={this.state.lightboxSrc}
                alt=""
                onClick={(event) => event.stopPropagation()}
              />
            </div>
          )}
        </div>
      </>
    )
  }
}

export default App;