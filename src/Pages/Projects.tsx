import styles from '../styles/Projects.module.css';

export default function Projects() {
  return (
    <div className={styles.container}>
      <h1>My Projects</h1>
      {<img src="https://picsum.photos/400/250" alt="Project 1" />}
      


      <p>Project 1: A TypeScript React App</p>
    </div>
  );
}

