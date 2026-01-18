import type { SuperheroListItem } from '../../../../entities/superhero/types/superhero.types'
import { resolveApiUrl } from '../../../../shared/lib/resolveUrl'
import styles from './SuperheroCard.module.css'
import { useNavigate } from 'react-router-dom';

const SuperheroCard = ({ hero }: { hero: SuperheroListItem }) => {
  const navigate = useNavigate()
  const imgSrc = resolveApiUrl(hero.image)

  return (
    <div className={styles.card} onClick={() => navigate(`/superheroes/${hero.id}`)}>
      <div className={styles.media}>
        {imgSrc ? (
          <img className={styles.img} src={imgSrc} alt={hero.nickname} />
        ) : (
          <div className={styles.noImage}>No image</div>
        )}
      </div>

      <div className={styles.footer}>
        <div className={styles.name}>{hero.nickname}</div>

        <div className={styles.phrase}>
          {hero.catch_phrase?.trim()
            ? hero.catch_phrase
            : 'No catch phrase yet'}
        </div>
      </div>
    </div>
  )
}

export default SuperheroCard
