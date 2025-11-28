import style from "./LowerMain.module.css";

// import Logo from "../assets/img/dc-logo.png";
import DigitalComics from "../../assets/img/buy-comics-digital-comics.png";
import DCMerchandise from "../../assets/img/buy-comics-merchandise.png";
import Subscription from "../../assets/img/buy-comics-subscriptions.png";
import ComicShopLocation from "../../assets/img/buy-comics-shop-locator.png";
import DCPowerVisa from "../../assets/img/buy-dc-power-visa.svg";

function LowerMain() {

  const sections = [
    {
      title: "Digital Comics",
      img: DigitalComics,
      link: "/digitalcomics",
    },
    {
      title: "DC Merchandise",
      img: DCMerchandise,
      link: "/dcmerchandise",
    },
    {
      title: "Subscription",
      img: Subscription,
      link: "/subscription",
    },
    {
      title: "Comic Shop Location",
      img: ComicShopLocation,
      link: "/comicshoplocation",
    },
    {
      title: "DC Power Visa",
      img: DCPowerVisa,
      link: "/dcpowervisa",
    },
  ]

  return (
    <div className={`${style.bgBlue} ${style.flex} ${style.justifyCenter}`}>
      <nav className={`${style.container}`}>
        <ul className={`${style.flex} ${style.justifyBetween} ${style.width100}`}>
          {sections.map((cur, index) => (
            <li key={index} className={`${style.flex} ${style.gap20} ${style.alignCenter}`}>
              <a href={cur.link}><img className={`${style.icon}`} src={cur.img} alt={cur.title} /></a>
              <a className={`${style.iconText}`} href={cur.link}>{cur.title.toUpperCase()}</a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  )
}

export default LowerMain;