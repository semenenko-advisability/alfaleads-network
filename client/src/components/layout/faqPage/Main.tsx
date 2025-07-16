"use client";
import SearchIcon from "@/assets/icons/search.svg";
import { observer } from "mobx-react-lite";
import styles from "@/styles/sections/faqPage/main.module.scss";
import { faqSearchStore } from "@/store/faqSearchStore";
import { useTranslations } from "next-intl";

export const Main = observer(() => {
  const t = useTranslations();

  const handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    faqSearchStore.setSearchValue(value);
  };

  return (
    <header className={styles.main}>
      <div className={styles.titleContainer}>
        <h1 className={styles.title}>
          {t("faq_page_title")}
          <br />
          {t("faq_page_subtitle")}
        </h1>
      </div>

      <label htmlFor="search" className={styles.label}>
        <SearchIcon className={styles.searchIcon} />
        <input
          id="search"
          name="search"
          placeholder={t("faq_page_search_placeholder")}
          type="text"
          autoComplete="off"
          className={styles.input}
          value={faqSearchStore.searchValue}
          onChange={handleSearch}
        />
      </label>
    </header>
  );
});
