"use client";
import styles from "@/styles/ui/actionButton.module.scss";
import clsx from "clsx";
import Link from "next/link";
import { useLocale } from "next-intl";

interface ActionButtonProps {
  text: string;
  secondaryColor?: boolean;
  width?: string;
  href: string;
}

export const ActionButton = ({
  text,
  secondaryColor,
  width,
  href,
}: ActionButtonProps) => {
  const locale = useLocale();

  const localizedHref =
    href.startsWith("/") && !href.startsWith(`/${locale}`)
      ? `/${locale}${href}`
      : href;

  return (
    <Link
      href={localizedHref}
      className={clsx(
        styles.actionButton,
        secondaryColor && styles.actionButton_secondaryColor
      )}
      style={{ width: `${width}` }}
    >
      {text}
    </Link>
  );
};
