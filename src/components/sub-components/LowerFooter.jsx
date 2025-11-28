import style from "./LowerFooter.module.css";

import Facebook from "../../assets/img/footer-facebook.png";
import Twitter from "../../assets/img/footer-twitter.png";
import Youtube from "../../assets/img/footer-youtube.png";
import Pinterest from "../../assets/img/footer-pinterest.png";
import Periscope from "../../assets/img/footer-periscope.png";




function LowerFooter() {
  const socialMedia = [
    {
      title: "Facebook",
      img: Facebook,
      link: "./"
    },
    {
      title: "Twitter",
      img: Twitter,
      link: "./"
    },
    {
      title: "Youtube",
      img: Youtube,
      link: "./"
    },
    {
      title: "Pinterest",
      img: Pinterest,
      link: "./"
    },
    {
      title: "Periscope",
      img: Periscope,
      link: "./"
    },
  ];

  return (
    <div className={`${style.bgDark} ${style.flex} ${style.justifyCenter}`}>
      <div className={`${style.container} ${style.justifyBetween} ${style.flex} ${style.alignCenter}`}>
        <a className={`${style.fakeButton}`} href="./">SIGN-UP NOW!</a>
        <nav className={`${style.flex} ${style.flexEnd} ${style.alignCenter}`}>
          <p className={`${style.followUs}`}>FOLLOW US</p>
          <ul className={`${style.flex} ${style.gap20}`}>
            {socialMedia.map((sm, index) => (
              <li key={index}>
                <a href={sm.link}>
                  <img src={sm.img} alt={sm.title} className={`${style.icon}`} />
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  )
}

export default LowerFooter;