import { useState } from 'react';
import styles from './LeftPanel.module.css';

const premierLeague = [
  { team: 'Liverpool',      logo: '/liverpool.png',                color: '#EF4444', d: 6, l: 2, ga: 21, gd: 16, pts: 33 },
  { team: 'Man United',    logo: '/manutd.png',                   color: '#EF4444', d: 3, l: 3, ga: 24, gd: 9,  pts: 33 },
  { team: 'Leicester City', logo: '/FC_Leicester_City_Logo 1.png', color: '#3B82F6', d: 2, l: 5, ga: 21, gd: 10, pts: 32 },
  { team: 'Villarreal',    logo: '/villarreal.png',               color: '#F59E0B', d: 8, l: 2, ga: 10, gd: 16, pts: 32 },
  { team: 'Chelsea',       logo: '/FC_Chelsea_Logo 1.png',        color: '#1D4ED8', d: 8, l: 2, ga: 10, gd: 16, pts: 32 },
];

function TeamLogo({ logo, name, color, size = 20 }) {
  const [failed, setFailed] = useState(false);
  if (logo && !failed) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={logo} alt={name}
        width={size} height={size}
        className={styles.teamLogoImg}
        onError={() => setFailed(true)}
      />
    );
  }
  return (
    <div className={styles.teamDot} style={{ background: color, width: size, height: size }}>
      {name[0]}
    </div>
  );
}

function LeagueTable({ flag, name, country, teams }) {
  return (
    <div className={styles.leagueSection}>
      <div className={styles.leagueHeader}>
        <div className={styles.leagueName}>
          <span>{flag}</span>
          {name}
          <span className={styles.leagueCountry}>{country}</span>
        </div>
        <button className={styles.chevronBtn}>›</button>
      </div>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Team</th><th>D</th><th>L</th><th>Ga</th><th>Gd</th><th>Pts</th>
          </tr>
        </thead>
        <tbody>
          {teams.map((t, i) => (
            <tr key={i}>
              <td>
                <div className={styles.teamRow}>
                  <TeamLogo logo={t.logo} name={t.team} color={t.color} size={20} />
                  {t.team}
                </div>
              </td>
              <td>{t.d}</td><td>{t.l}</td><td>{t.ga}</td><td>{t.gd}</td>
              <td className={styles.pts}>{t.pts}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function LeftPanel() {
  return (
    <div className={styles.panel}>
      {/* Live Matches */}
      <div>
        <div className={styles.sectionTitle}>
          Live Matches
          <div className={styles.arrows}>
            <button className={styles.arrowBtn}>‹</button>
            <button className={styles.arrowBtn}>›</button>
          </div>
        </div>
        <div className={styles.liveCard}>
          <div className={styles.liveLeague}>Premier League</div>
          <div className={styles.liveTeams}>
            <div className={styles.liveTeam}>
              <div className={styles.teamLogo}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/FC_Chelsea_Logo 1.png" alt="Chelsea" width={36} height={36} className={styles.teamLogoImg} />
              </div>
              <span className={styles.teamNameSm}>Chelsea</span>
            </div>
            <div className={styles.scoreBox}>
              <div className={styles.scoreMain}>1:2</div>
              <div className={styles.scoreTime}>
                <span className={styles.liveDot} />
                <span>49:30</span>
              </div>
            </div>
            <div className={styles.liveTeam}>
              <div className={styles.teamLogo}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/FC_Leicester_City_Logo 1.png" alt="Leicester City" width={36} height={36} className={styles.teamLogoImg} />
              </div>
              <span className={styles.teamNameSm}>Leicester C</span>
            </div>
          </div>
          <div className={styles.oddsRow}>
            {['1.8', '2.1', '1.3'].map(odd => (
              <button key={odd} className={styles.oddBtn}>{odd}</button>
            ))}
          </div>
        </div>
      </div>

      <LeagueTable flag="🏴󠁧󠁢󠁥󠁮󠁧󠁿" name="Premier League" country="England" teams={premierLeague} />
      <LeagueTable flag="🇪🇸" name="La Liga" country="Spain" teams={premierLeague} />

      {/* Trending Now */}
      <div>
        <div className={styles.sectionTitle}>
          Trending Now
          <div className={styles.arrows}>
            <button className={styles.arrowBtn}>‹</button>
            <button className={styles.arrowBtn}>›</button>
          </div>
        </div>
        <div className={styles.trendingCard}>
          <div style={{ flex: 1 }}>
            <div className={styles.trendingLeague}>Premier League</div>
            <div className={styles.trendingRow}>
              <div className={styles.tLogo}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/FC_Chelsea_Logo 1.png" alt="Chelsea" width={28} height={28} className={styles.teamLogoImg} />
              </div>
              <div className={styles.tScore}>1:2</div>
              <div className={styles.tLogo}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/FC_Leicester_City_Logo 1.png" alt="Leicester City" width={28} height={28} className={styles.teamLogoImg} />
              </div>
            </div>
            <div className={styles.tTime}>
              <span className={styles.liveDot} />
              49:30
            </div>
          </div>
          <div style={{ fontSize: '10px', color: 'var(--text-muted)', textAlign: 'right', lineHeight: 1.8 }}>
            <div style={{ fontWeight: 600, color: 'var(--text)' }}>Chelsea</div>
            <div>vs</div>
            <div style={{ fontWeight: 600, color: 'var(--text)' }}>Leicester C</div>
          </div>
        </div>
      </div>
    </div>
  );
}
