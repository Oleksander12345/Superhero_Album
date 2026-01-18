import type { SuperheroListItem } from '../../../../entities/superhero/types/superhero.types'
import SuperheroCard from '../SuperheroCard/SuperheroCard'
import styles from './SuperheroGrid.module.css'

type Props = {
  items: SuperheroListItem[]
}

const SuperheroGrid = ({ items }: Props) => {

  return (
    <div className={styles.grid}>
      {items.map(hero => (
        <SuperheroCard key={hero.id} hero={hero} />
      ))}
    </div>
  )
}

export default SuperheroGrid
