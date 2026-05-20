import { memo } from 'react'
import { useMovies } from '../context/MovieContext'
import styles from './Notification.module.css'

const Notification = memo(function Notification() {
  const { notification } = useMovies()
  if (!notification) return null
  return (
    <div className={`${styles.toast} ${styles[notification.type] || ''}`}>
      <span className={styles.icon}>{notification.type === 'success' ? '♥' : notification.type === 'info' ? '✓' : '!'}</span>
      {notification.msg}
    </div>
  )
})

export default Notification
