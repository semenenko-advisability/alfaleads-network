"use client";
import SearchIcon from "@/assets/icons/search.svg";
import { observer } from "mobx-react-lite";
import styles from "@/styles/sections/faqPage/main.module.scss";
import { faqSearchStore } from "@/store/faqSearchStore";

export const Main = observer(() => {
  const handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    faqSearchStore.setSearchValue(value);
  };

  return (
    <main className={styles.main}>
      <div className={styles.titleContainer}>
        <h1 className={styles.title}>
          Got questions?
          <br />
          We will help you
        </h1>
      </div>

      <label htmlFor="search" className={styles.label}>
        <SearchIcon className={styles.searchIcon} />
        <input
          id="search"
          name="search"
          placeholder="Search"
          type="text"
          autoComplete="off"
          className={styles.input}
          value={faqSearchStore.searchValue}
          onChange={handleSearch}
        />
      </label>
    </main>
  );
});
