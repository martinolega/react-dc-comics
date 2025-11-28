import style from "./UpperMain.module.css";

import Jumbo from "../../assets/img/jumbotron.jpg";
import comics from "../../assets/comics.js";

import Card from "./Card.jsx";

function UpperMain() {
  return (
    <div className={`${style.paddingHeader} ${style.bgDark}`}>
      <img className={`${style.jumbo}`} src={Jumbo} alt="Jumbo" />
      <div className={`${style.flex} ${style.justifyCenter}`}>
        <div className={`${style.container} ${style.positionRelative}`}>
          <div className={`${style.blueTag} ${style.currentSeriesPosition}`}>CURRENT SERIES</div>

          <div className={`${style.comicBox}`}>
            <div className={`${style.row}`}>
              {comics.map((item) => (
                <Card 
                  key={item.id}
                  thumb={item.thumb}
                  series={item.series}/>
              ))}

            </div>
          </div>

          <div className={`${style.loadMoreSection} ${style.flex} ${style.justifyCenter}`}>
            <a href="">
              <div className={`${style.blueTag} ${style.larger}`}>
                LOAD MORE
              </div>
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default UpperMain;