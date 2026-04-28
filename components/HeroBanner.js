import Image from 'next/image';
import styles from './HeroBanner.module.css';

export default function HeroBanner({ theme }) {
  return (
    <div className={`${styles.hero} ${theme === 'dark' ? styles.dark : styles.light}`}>

      {/* Rectangle 57 – inner card shape (prominent in dark theme, subtle in light) */}
      <div className={styles.rect57}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/Rectangle 57.png" alt="" className={styles.rect57Img} aria-hidden />
      </div>

      {/* Decorative circles */}
      <div className={styles.circle1} />
      <div className={styles.circle2} />

      {/* Lion watermark */}
      <div className={styles.lionWrap}>
        <Image src="/pl-lion.png" alt="" width={210} height={250} className={styles.lionImg} aria-hidden priority />
      </div>

      {/* Player */}
      <div className={styles.playerWrap}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/player.png" alt="Featured player" className={styles.playerImg} />
      </div>

      {/* Match info */}
      <div className={styles.info}>
        {/* BARCELONA + two diagonal slashes on same row */}
        <div className={styles.team1Row}>
          <div className={styles.team1}>BARCELONA</div>
          <div className={styles.slashWrap}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/Vector 3.png" alt="" className={styles.vector3} aria-hidden />
            <img src="/Vector 1.png" alt="" className={styles.vector1} aria-hidden />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/Vector 3.png" alt="" className={styles.vector2} aria-hidden />
          </div>
        </div>
        <div className={styles.team2}>REAL MADRID</div>

        <div className={styles.vsRow}>
          <div className={styles.badgeWrap}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/Group 3077.png" alt="Barcelona" className={styles.badgeImg} />
          </div>
          <span className={styles.vsBadge}>VS</span>
          <div className={styles.badgeWrap}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/Group 3078.png" alt="Barcelona" className={styles.badgeImg} />
          </div>        </div>

        <div className={styles.meta}>
          <div className={styles.metaItem}>
            <svg width="13" height="13" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
            </svg>
            5:00 PM
          </div>
          <div className={styles.metaItem}>
            <svg width="13" height="13" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
            </svg>
            Spain
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className={styles.cta}>
        <div className={styles.offer}>
          <strong>Up To $50</strong>
         <strong> Free Matched</strong>
        </div>
        <button className={styles.joinBtn}>Join Now ›</button>
      </div>
    </div>
  );
}
