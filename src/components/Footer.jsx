import style from "./Footer.module.css";

import UpperFooter from "./sub-components/UpperFooter";
import LowerFooter from "./sub-components/LowerFooter";

function Footer() {
    return (
        <>
          <UpperFooter />
          <LowerFooter />
        </>
    );
}

export default Footer;