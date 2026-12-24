"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import styles from "./SearchPanel.module.css";

const modes = ["Buy", "Rent", "AI"] as const;

/** A plain GET form: the server reads the query string and renders the results. */
export function SearchPanel({ defaultQuery }: { defaultQuery: string }) {
  const [mode, setMode] = useState<(typeof modes)[number]>("Buy");

  return (
    <div>
      <div className={styles.tabs} role="group" aria-label="Search mode">
        {modes.map((item) => (
          <button key={item} type="button" aria-pressed={mode === item} onClick={() => setMode(item)}>
            {item}
            {item === "AI" && <Icon name="sparkle" />}
          </button>
        ))}
      </div>

      <form className={styles.form} action="/#projects" method="get">
        <label className={styles.type}>
          <span>Type</span>
          <span className={styles.select}>
            <select name="type" defaultValue="residential">
              <option value="residential">Residential</option>
              <option value="commercial">Commercial</option>
            </select>
            <Icon name="chevron" />
          </span>
        </label>

        <label className={styles.where}>
          <span>Where</span>
          <span className={styles.input}>
            <Icon name="search" size="2rem" />
            <input type="search" name="q" defaultValue={defaultQuery} placeholder="Search by location, project, builder, PIN code, or ask AI..." />
            <Icon name="sparkle" />
          </span>
        </label>

        <button type="submit" className={`button ${styles.submit}`}>Browse Properties</button>
      </form>
    </div>
  );
}
