import type { Product } from "../data/products";
import { MEASURE_LABELS, formatRange, sizeChartFor, type SizeLabel } from "../data/sizes";
import styles from "./SizeChart.module.css";

export default function SizeChart({ product, highlight, compact = false }: { product: Product; highlight?: SizeLabel; compact?: boolean }) {
  const chart = sizeChartFor(product);
  return (
    <div className={`${styles.wrapper} ${compact ? styles.compact : ""}`}>
      <table className={styles.table}>
        <caption className={styles.caption}>{chart.title} · {product.name.replace(/^Pawshion /, "")}</caption>
        <thead>
          <tr>
            <th scope="col">Size</th>
            {chart.measures.map(measure => <th scope="col" key={measure}>{MEASURE_LABELS[measure]}</th>)}
            {!compact && <th scope="col">Usually fits</th>}
          </tr>
        </thead>
        <tbody>
          {chart.rows.map(row => (
            <tr key={row.size} className={row.size === highlight ? styles.highlight : undefined} aria-current={row.size === highlight ? "true" : undefined}>
              <th scope="row">{row.size}</th>
              {chart.measures.map(measure => { const range = row[measure]; return <td key={measure}>{range ? formatRange(range) : "–"}</td>; })}
              {!compact && <td>{row.guide}</td>}
            </tr>
          ))}
        </tbody>
      </table>
      <p className={styles.note}>{chart.note}</p>
    </div>
  );
}
