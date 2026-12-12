import styles from "./ShapeMark.module.css";

const outlines = {
  square: <rect x="1" y="1" width="14" height="14" />,
  triangle: <polygon points="8,1.5 15,14.5 1,14.5" />,
};

const inner = {
  square: <rect x="5" y="5" width="6" height="6" />,
  triangle: <polygon points="8,7 11.2,12.6 4.8,12.6" />,
};

// Square = code, triangle = art. `double` draws a second, smaller shape inside (a variant of the same
// family, e.g. research vs. work on the timeline).
export default function ShapeMark({ shape, filled = false, double = false, className }) {
  return (
    <svg
      className={className ? `${styles.mark} ${className}` : styles.mark}
      data-filled={filled}
      viewBox="0 0 16 16"
      aria-hidden="true"
    >
      {outlines[shape]}
      {double ? inner[shape] : null}
    </svg>
  );
}
