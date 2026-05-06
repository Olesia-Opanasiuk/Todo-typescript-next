import React from "react";
import TaskList from "./components/TaskList";
import styles from "./page.module.css";

export default function Home(): JSX.Element {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <TaskList />
      </main>
    </div>
  )
}
