import { Link } from 'react-router-dom'
import styles from './NotFound.module.css'

export default function NotFound() {
  return (
    <div className={styles.page}>
      <div className={styles.number}>404</div>
      <h1 className={styles.title}>Scene Not Found</h1>
      <p className={styles.text}>The page you're looking for has been cut from the script.</p>
      <Link to="/" className={styles.link}>← Return to Gallery</Link>
    </div>
  )
}
