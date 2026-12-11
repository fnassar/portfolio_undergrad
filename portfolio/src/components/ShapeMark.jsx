import styles from "./ShapeMark.module.css";

const outlines = {
  square: <rect x="1" y="1" width="14" height="14" />,
  triangle: <polygon points="8,1.5 15,14.5 1,14.5" />,
};

// Square = code, triangle = art.
export default function ShapeMark({ shape, filled = false, className }) {
  return (
    <svg
      className={className ? `${styles.mark} ${className}` : styles.mark}
      data-filled={filled}
      viewBox="0 0 16 16"
      aria-hidden="true"
    >
      {outlines[shape]}
    </svg>
  );
}
