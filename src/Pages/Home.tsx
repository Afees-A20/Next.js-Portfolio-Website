import styles from '../styles/Home.module.css';

export default function Home() {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Welcome to My Portfolio</h1>
      {/* Display profile picture using standard img tag */}
      <img src="/profile.jpg" alt="Profile Picture" width={200} height={200} />
    </div>
  );
}
