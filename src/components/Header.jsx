import style from "./Header.module.css";

import Logo from "../assets/img/dc-logo.png";

function Header() {

    const links = [
        {
            title: "Characters",
            path: "/characters",
        },
        {
            title: "Comics",
            path: "/comics",
        },
        {
            title: "Movies",
            path: "/movies",
        },
        {
            title: "Tv",
            path: "/tv",
        },
        {
            title: "Games",
            path: "/Games",
        },
        {
            title: "Collectibles",
            path: "/collectibles",
        },
        {
            title: "Videos",
            path: "/videos",
        },
        {
            title: "Fans",
            path: "/fans",
        },
        {
            title: "News",
            path: "/news",
        },
        {
            title: "Shop",
            path: "/shop",
        },
    ];

    return (
        <header className={`${style.positionFixed} ${style.bgWhite} ${style.width100}`}>
            <div className={`${style.flex} ${style.alignCenter} ${style.justifyBetween} ${style.container}`}>
                <a href="">
                    <img className={style.logo} src={Logo} alt="Logo DC" />
                </a>
                <nav>
                    <ul className={`${style.flex} ${style.gap20}`}>
                        {links.map((curLink, index) => (
                            <li key={index} className={`${style.gap20} ${style.colorDark}`}>
                                <a className={`${style.colorDark} ${style.textDecorationNone}`} href={curLink.path}>{curLink.title.toUpperCase()}</a>
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>
        </header>
    );
}

export default Header;