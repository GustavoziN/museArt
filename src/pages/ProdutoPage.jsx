import styles from '../styles/ProdutoPage.module.css'
import {Link} from 'react-router-dom'

function ProdutoPage() {
    return (
          <div className={styles.container}>
                <div className={styles.post}>
                     <img
                      className="block w-full h-full object-contain"
                      src="https://i.imgur.com/UHd5vGv_d.webp?maxwidth=520&shape=thumb&fidelity=high"
                      alt=""
                    />
                </div>
                <div className={styles.comment}>
                    <div>
                        <img className={styles.commentIcon} src="./src/assets/coracao.png" />
                    </div>
                </div>
          </div>
    )
}


export default ProdutoPage;