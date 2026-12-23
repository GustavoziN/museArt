import { useState } from "react";
import { MessageCircle, Heart, EllipsisVertical } from "lucide-react";
import styles from "../styles/Perfil.module.css";

function ItemCollection({ imagem }) {
  const [curtiu, setCurtiu] = useState(false);

  return (
    <div className={styles.itemCollection}>
      <img className={styles.filterImg} src={imagem} alt="" />

      <div className={styles.controlsFeed}>
        <div className={styles.containerControls}>
          <button
            type="button"
            onClick={() => setCurtiu(!curtiu)}
            aria-label="Curtir"
            aria-pressed={curtiu}
          >
            <Heart
              className={`${styles.coracao} ${curtiu ? styles.curtido : ""}`}
              size={28}
            />
          </button>
          <p className={styles.statistics}>{curtiu ? 101 : 100}</p>

          <MessageCircle size={28} />
          <p className={styles.statistics}>20</p>
        </div>

        <EllipsisVertical size={28} />
      </div>
    </div>
  );
}

export default ItemCollection;