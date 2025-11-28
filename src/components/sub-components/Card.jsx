import style from "./UpperMain.module.css";

function Card ({thumb, series})
{
    return (
        <div className={style.card}>
            <img src={thumb} alt={series} />
            <h5>{series}</h5>
        </div>
    )
}

export default Card;