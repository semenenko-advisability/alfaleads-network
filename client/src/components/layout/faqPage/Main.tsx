import SearchIcon from "@/assets/icons/search.svg";
import styles from "@/styles/sections/faqPage/main.module.scss";

export const Main = () => {
  return (
    <main className={styles.main}>

      <div className={styles.titleContainer}>
        <h1 className={styles.title}>
          Got questions?
          <br />
          We will help you
        </h1>
      </div>

      <div className={styles.inputContainer}>
        <label htmlFor="search" className={styles.label}>
          <SearchIcon className={styles.searchIcon} />
          <input
            id="search"
            name="search"
            placeholder="Search"
            type="text"
            autoComplete="off"
            className={styles.input}
          />
        </label>
      </div>
    </main>
  );
};
