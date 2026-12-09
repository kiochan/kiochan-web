import type { ReactNode } from "react";
import styles from "./observations.module.css";

export default function ObservationsLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <div className={styles.observations}>{children}</div>;
}
