import styles from "./Display.module.css";

const Display = ({ dispalyvalue }) => {
  return (
    <input
      type="text"
      className={styles.display}
      value={dispalyvalue}
      readonly
    />
  );
};

export default Display;
