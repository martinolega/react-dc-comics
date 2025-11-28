import style from "./UpperFooter.module.css";

import Background from "../../assets/img/footer-bg.jpg";
import Logo from "../../assets/img/dc-logo-bg.png";

function UpperFooter() {
  const DCComics = [
    {
      title: "Characters",
      link: "./characters"
    },
    {
      title: "Comics",
      link: "./comics"
    },
    {
      title: "Movies",
      link: "./movies"
    },
    {
      title: "TV",
      link: "./tv"
    },
    {
      title: "Games",
      link: "./games"
    },
    {
      title: "Videos",
      link: "./videos"
    },
    {
      title: "News",
      link: "./news"
    },
  ];

  const Shop = [
    {
      title: "Shop DC",
      link: "./shopdc"
    },
    {
      title: "Shop DC Collectibles",
      link: "./shopdccollectibles"
    }
  ];

  const DC = [
    {
      title: "Terms of Use",
      link: "./termsofuse"
    },
    {
      title: "Privacy Policy (New)",
      link: "./privacypolicy"
    },
    {
      title: "Ad Choices",
      link: "./adchoices"
    },
    {
      title: "Advertising",
      link: "./ad"
    },
    {
      title: "Jobs",
      link: "./jobs"
    },
    {
      title: "Subscriptions",
      link: "./subscriptions"
    },
    {
      title: "Talent Workshops",
      link: "./talentworkshops"
    },
    {
      title: "CPSC Certificates",
      link: "./cpsccertificates"
    },
    {
      title: "Ratings",
      link: "./ratings"
    },
    {
      title: "Shop Help",
      link: "./shophelp"
    },
    {
      title: "Contact Us",
      link: "./contactus"
    }
  ];

  const Sites = [
    {
      title: "DC",
      link: "./dc"
    },
    {
      title: "MAD Magazine",
      link: "./madmagazine"
    },
    {
      title: "DC Kids",
      link: "./dckids"
    },
    {
      title: "DC Universe",
      link: "./dcuniverse"
    },
    {
      title: "DC Power Visa",
      link: "./dcpowervisa"
    }
  ];

  return (
    <div className={`${style.relative} ${style.width} ${style.padding}`}>
      <div className={`${style.backgroundMain} ${style.width} ${style.absolute} ${style.height100}`}></div>
      <div className={`${style.backgroundLogo} ${style.width} ${style.absolute} ${style.height100}`}></div>

      <div className={`${style.white} ${style.flex} ${style.justifyCenter}`}>
        <div className={`${style.container} ${style.flex} ${style.justifyStart}`}>
          <div className={`${style.columnZone}`}>
            <div className={`${style.column}`}>
              <h3 className={style.sectionTitle}>DC COMICS</h3>
              <nav>
                <ul>
                  {DCComics.map((element, index) => (
                    <li key={index} className={style.elementPadding}>
                      <a className={`${style.sectionElement}`}href={element.link}>{element.title}</a>
                    </li>
                  ))}
                </ul>
              </nav>
              <h3 className={style.sectionTitle}>SHOP</h3>
              <nav>
                <ul>
                  {Shop.map((element, index) => (
                    <li key={index} className={style.elementPadding}>
                      <a className={style.sectionElement} href={element.link}>{element.title}</a>
                    </li>
                  ))}
                </ul>
              </nav>

            </div>
            <div className={`${style.column}`}>
              <h3 className={style.sectionTitle}>DC</h3>
              <nav>
                <ul>
                  {DC.map((element, index) => (
                    <li key={index} className={style.elementPadding}>
                      <a className={style.sectionElement} href={element.link}>{element.title}</a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
            <div className={`${style.column}`}>
              <h3 className={style.sectionTitle}>Sites</h3>
              <nav>
                <ul>
                  {Sites.map((element, index) => (
                    <li key={index} className={style.elementPadding}>
                      <a className={style.sectionElement} href={element.link}>{element.title}</a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default UpperFooter;