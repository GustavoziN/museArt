import styles from '../styles/ProdutoPage.module.css'
import {Link} from 'react-router-dom'
import Menu from "../components/Menu";

function ProdutoPage() {
    return (
        
        <>
        <Menu />
            <div className={styles.container}>
                <div className={styles.post}>
                     <img
                      className={styles.imagem}
                      src="https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/55348071-96de-4ca7-b1c4-a41eb8ee9429/dei8xso-195f5764-59ad-407f-851d-8b6b90561bb5.jpg/v1/fill/w_1280,h_1707,q_75,strp/pokemon_team_comm__by_tammsart_dei8xso-fullview.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7ImhlaWdodCI6Ijw9MTcwNyIsInBhdGgiOiIvZi81NTM0ODA3MS05NmRlLTRjYTctYjFjNC1hNDFlYjhlZTk0MjkvZGVpOHhzby0xOTVmNTc2NC01OWFkLTQwN2YtODUxZC04YjZiOTA1NjFiYjUuanBnIiwid2lkdGgiOiI8PTEyODAifV1dLCJhdWQiOlsidXJuOnNlcnZpY2U6aW1hZ2Uub3BlcmF0aW9ucyJdfQ.ogFMCjq1XJyte8OZhFnbt2GsFsV3bmB2cyEZYZq3TDU"
                      alt=""
                    />
                    <p className={styles.description}>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy</p>
                </div>
                <div className={styles.comment}>
                    <div className={styles.itenComment}>
                        <div>
                            <p>Comentarios</p>
                        </div>

                        <div>
                            <img className={styles.commentIcon} src="./src/assets/comente.png" />
                        </div>
                    </div>
                </div>
           </div>
        </>
    )
}


export default ProdutoPage;