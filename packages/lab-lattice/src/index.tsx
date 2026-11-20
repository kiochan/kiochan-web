"use client";
import {
  defaultTranslate,
  formatMessage,
  type Translate,
} from "@kiochan/lab-ui/localization";
import styles from "@kiochan/lab-ui/styles.module.css";
import { useEffect, useState } from "react";
import { patternSvg } from "./pattern";

const colorLabels = ["Base color", "Stripe color", "Line color"];

export function LatticeGenerator({
  t = defaultTranslate,
}: {
  t?: Translate;
} = {}) {
  const [repeat, setRepeat] = useState(72);
  const [stripe, setStripe] = useState(18);
  const [cross, setCross] = useState(true);
  const [colors, setColors] = useState<[string, string, string] | null>(null);
  const [error, setError] = useState("");
  useEffect(() => {
    const css = getComputedStyle(document.documentElement);
    setColors([
      css.getPropertyValue("--kio-pattern-base").trim(),
      css.getPropertyValue("--kio-pattern-stripe").trim(),
      css.getPropertyValue("--kio-pattern-line").trim(),
    ]);
  }, []);
  const svg = colors ? patternSvg({ repeat, stripe, cross, colors }) : "";
  function download(content: Blob, filename: string) {
    const url = URL.createObjectURL(content);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = filename;
    anchor.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  async function exportPng() {
    try {
      setError("");
      const image = new Image();
      image.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
      await image.decode();
      const canvas = document.createElement("canvas");
      canvas.width = 720;
      canvas.height = 440;
      const context = canvas.getContext("2d");
      if (!context) throw new Error("Canvas export is unavailable.");
      context.drawImage(image, 0, 0);
      const blob = await new Promise<Blob | null>((resolve) =>
        canvas.toBlob(resolve, "image/png"),
      );
      if (!blob) throw new Error("Could not create the PNG.");
      download(blob, "kiochan-lattice.png");
    } catch {
      setError("PNG export failed. Try downloading the SVG instead.");
    }
  }
  return (
    <div className={styles.panel}>
      <div className={styles.toolbar}>
        <label className={styles.field}>
          {formatMessage(t, "Repeat: {size}px", { size: repeat })}
          <input
            type="range"
            min={24}
            max={160}
            value={repeat}
            onChange={(e) => setRepeat(Number(e.target.value))}
          />
        </label>
        <label className={styles.field}>
          {formatMessage(t, "Stripe: {size}px", { size: stripe })}
          <input
            type="range"
            min={2}
            max={36}
            value={stripe}
            onChange={(e) => setStripe(Number(e.target.value))}
          />
        </label>
        <label>
          <input
            type="checkbox"
            checked={cross}
            onChange={(e) => setCross(e.target.checked)}
          />{" "}
          {t("Cross stripes")}
        </label>
        {colors?.map((color, i) => (
          <label className={styles.field} key={colorLabels[i]}>
            {t(colorLabels[i])}
            <input
              type="color"
              value={color}
              onChange={(e) =>
                setColors((current) =>
                  current
                    ? (current.map((c, index) =>
                        index === i ? e.target.value : c,
                      ) as [string, string, string])
                    : null,
                )
              }
            />
          </label>
        ))}
      </div>
      <div className={styles.body}>
        {svg ? (
          <img
            className={styles.preview}
            width={720}
            height={440}
            src={`data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`}
            alt={t("Live preview of your repeating plaid pattern")}
          />
        ) : (
          <p>{t("Preparing your pattern…")}</p>
        )}
      </div>
      <div className={styles.controls}>
        <button
          type="button"
          disabled={!svg}
          className={styles.button}
          onClick={() =>
            download(
              new Blob([svg], { type: "image/svg+xml" }),
              "kiochan-lattice.svg",
            )
          }
        >
          {t("Download SVG")}
        </button>
        <button
          type="button"
          disabled={!svg}
          className={styles.button}
          onClick={exportPng}
        >
          {t("Download PNG")}
        </button>
      </div>
      {error && (
        <p role="alert" className={styles.status}>
          {t(error)}
        </p>
      )}
      <p className={styles.status}>
        {t(
          "An SVG implementation inspired by Lattice-Generator, with original design by MoonMoonCha and upstream work by Torrekie.",
        )}{" "}
        <a href="https://github.com/kiochan/lattice-generator">
          {t("Original project")}
        </a>{" "}
        ·{" "}
        <a href="https://creativecommons.org/licenses/by/4.0/">
          {t("CC BY 4.0 attribution")}
        </a>
        {". "}
        {t("No images leave your browser.")}
      </p>
    </div>
  );
}
