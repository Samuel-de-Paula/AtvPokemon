import styles from "./CardPokemon.module.css"

function CardPokemon({nome, tipo, poder, foto}) {

    return (
        <>
            <div className={styles.card}>
                <img src={foto} className={styles.foto}/>
                <h2 className={styles.nome}>{nome}</h2>
                <p className={styles.tipo}>{tipo}</p>
                <p className={styles.poder}>{poder}</p>
            </div>
        </>
    )
}

export default CardPokemon
