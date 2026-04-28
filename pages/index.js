import { useState, useEffect } from 'react';
import Head from 'next/head';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import LeftPanel from '../components/LeftPanel';
import HeroBanner from '../components/HeroBanner';
import MatchList from '../components/MatchList';
import styles from '../styles/Home.module.css';

export default function Home() {
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme(t => t === 'light' ? 'dark' : 'light');

  return (
    <>
      <Head>
        <title>SportsPulse — Live Matches Dashboard</title>
        <meta name="description" content="Live sports scores, matches, and league standings" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className={styles.wrapper}>
        <Navbar theme={theme} toggleTheme={toggleTheme} />
        <div className={styles.layout}>
          <Sidebar />
          <div className={styles.main}>
            <LeftPanel />
            <div className={styles.content}>
              <HeroBanner theme={theme} />
              <MatchList />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
