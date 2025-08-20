import { createSignal } from "solid-js";
import styles from "./styles.module.css";

export default function Counter() {
  const [count, setCount] = createSignal(0);

  return (
    <div class={styles.counter}>
      <h2 class={styles.title}>Counter</h2>
      <div class={styles.interface}>
        <button class={styles.button} onClick={() => setCount(count() - 1)}>
          -
        </button>
        <output class={styles.count}>{count()}</output>
        <button class={styles.button} onClick={() => setCount(count() + 1)}>
          +
        </button>
      </div>
    </div>
  );
}
