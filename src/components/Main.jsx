import style from "./Main.module.css";

import UpperMain from "./sub-components/UpperMain";
import LowerMain from "./sub-components/LowerMain";

function Main() {
    return (
        <main>
          <UpperMain />
          <LowerMain />
        </main>
    )
}

export default Main;