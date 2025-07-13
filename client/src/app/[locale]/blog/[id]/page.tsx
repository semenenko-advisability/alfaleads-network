import { Article } from "@/components/layout/articlePage/Article";
import { Main } from "@/components/layout/articlePage/Main";
import styles from "@/styles/sections/articlePage/page.module.scss";
import { Suggestions } from "@/components/layout/articlePage/Suggestions";

export default function ArticlePage() {
  return (
    <>
      <div className={styles.articlePage}>
        <>
          <Main />
        </>

        <>
          <Article />
        </>
      </div>

      <div className={styles.suggestionsContainer}>
        <Suggestions />
      </div>
    </>
  );
}
