import styles from './Sidebar.module.css';

const icons = [
  { icon: '⊞', label: 'Dashboard', active: true },
  { icon: '👥', label: 'Players' },
  { icon: '📊', label: 'Stats' },
];

const sports = [
  { icon: '⚽', label: 'Football', active: true },
  { icon: '🏈', label: 'Rugby' },
  { icon: '🏏', label: 'Cricket' },
  { icon: '🎾', label: 'Tennis' },
  { icon: '⛳', label: 'Golf' },
  { icon: '⚾', label: 'Baseball' },
  { icon: '🏀', label: 'Basketball' },
];

export default function Sidebar() {
  return (
    <aside className={styles.sidebar}>
      {icons.map(({ icon, label, active }) => (
        <div key={label} className={`${styles.icon} ${active ? styles.active : ''}`} title={label}>
          {icon}
        </div>
      ))}
      <div className={styles.divider} />
      {sports.map(({ icon, label, active }) => (
        <div key={label} className={`${styles.icon} ${active ? styles.active : ''}`} title={label}>
          {icon}
        </div>
      ))}
      <button className={styles.fab} title="Add">+</button>
    </aside>
  );
}
