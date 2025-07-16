"use client";
import styles from "@/styles/ui/navButton.module.scss";
import { useRouter } from "next/navigation";

interface NavButtonProps {
  text: string;
  position: "navMenu" | "footer";
  dark?: boolean;
  link: string;
}

export const NavButton = ({ text, position, dark, link }: NavButtonProps) => {
  const router = useRouter();

  const handleNavigate = () => {
    // Проверяем, является ли ссылка файлом
    if (
      link.includes(".pdf") ||
      link.includes(".docx") ||
      link.includes("/documents/")
    ) {
      // Для файлов открываем в новой вкладке для скачивания
      window.open(link, "_blank");
    } else if (link.startsWith("mailto:") || link.startsWith("http")) {
      // Для внешних ссылок и email
      window.open(link, "_blank");
    } else {
      // Для внутренних ссылок используем router
      router.push(link);
    }
  };

  return (
    <button
      className={`${styles.navButton} ${styles[`navButton_${position}`]} ${
        dark ? styles.DarkButton : ""
      }`}
      onClick={handleNavigate}
    >
      {text}
    </button>
  );
};
