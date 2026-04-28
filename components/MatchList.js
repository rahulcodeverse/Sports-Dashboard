import Image from 'next/image';
import styles from './MatchList.module.css';

const matches = [
  {
    team1: 'Barcelona',  logo1: '/Group 3077.png',
    team2: 'Real Madid', logo2: '/Group 3078.png', fallbackColor2: 'linear-gradient(135deg,#FEBE10,#00529F)', fallbackLetter2: 'R',
    time: '5:00 PM', location: 'Spain', featured: true,
  },
  {
    team1: 'NY Yorks', logo1: '/Ellipse 6.png',
    team2: 'NY Yorks', logo2: '/Ellipse 8.png',
    time: '5:00 PM', location: 'London', featured: false,
  },
  {
    team1: 'NY Yorks', logo1: '/Ellipse 6 (1).png',
    team2: 'NY Yorks', logo2: '/Ellipse 8 (1).png',
    time: '5:00 PM', location: 'London', featured: false,
  },
  {
    team1: 'NY Yorks', logo1: '/Ellipse 6 (3).png',
    team2: 'NY Yorks', logo2: '/Ellipse 8 (2).png',
    time: '5:00 PM', location: 'London', featured: false,
  },
];

function TeamBadge({ logo, name, fallbackColor, fallbackLetter, size = 36 }) {
  if (logo) {
    return (
      <div className={styles.logoWrap} style={{ width: size, height: size }}>
        <Image src={logo} alt={name} width={size} height={size} className={styles.logoImg} />
      </div>
    );
  }
  return (
    <div className={styles.logoWrap} style={{ width: size, height: size, background: fallbackColor || '#6366F1' }}>
      <span>{fallbackLetter || name[0]}</span>
    </div>
  );
}

export default function MatchList() {
  return (
    <div>
      <div className={styles.header}>
        <h2 className={styles.title}>Latest Matches</h2>
        <div className={styles.filters}>
          <span className={styles.filterLabel}>Filter :</span>
          <button className={styles.filterChip}>Football ▾</button>
          <button className={styles.filterChip}>Anywhere ▾</button>
          <a href="#" className={styles.viewAll}>View All</a>
        </div>
      </div>
      <div className={styles.list}>
        {matches.map((m, i) => (
          <div
            key={i}
            className={`${styles.row} ${m.featured ? styles.featured : ''}`}
            style={{ animationDelay: `${i * 0.05}s` }}
          >
            <div className={styles.teamSide}>
              <TeamBadge logo={m.logo1} name={m.team1} />
              <span className={styles.teamName}>{m.team1}</span>
            </div>
            <span className={styles.vs}>VS</span>
            <div className={`${styles.teamSide} ${styles.right}`}>
              <TeamBadge logo={m.logo2} name={m.team2} fallbackColor={m.fallbackColor2} fallbackLetter={m.fallbackLetter2} />
              <span className={styles.teamName}>{m.team2}</span>
            </div>
            <div className={styles.divider} />
            <div className={styles.meta}>
              <svg width="13" height="13" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
              </svg>
              {m.time}
            </div>
            <div className={styles.meta}>
              <svg width="13" height="13" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
              </svg>
              {m.location}
            </div>
            <span className={styles.fav}>❤️</span>
            <span className={styles.details}>View Details →</span>
          </div>
        ))}
      </div>
    </div>
  );
}
