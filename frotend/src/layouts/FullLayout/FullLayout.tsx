// src/layouts/FullLayout.tsx
import Header from '../Header/Header'
import styles from './FullLayout.module.css'

const FullLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className={styles.layout}>
      <Header />
      <main className={styles.content}>{children}</main>
    </div>
  )
}

export default FullLayout
