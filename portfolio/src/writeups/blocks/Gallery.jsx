import styles from "./blocks.module.css";

// Images are shared by both languages; an optional `caption` is an { en, ar } pair.
export default function Gallery({ images, columns = 3 }) {
  return (
    <div className={styles.gallery} style={{ "--columns": columns }}>
      {images.map((image) => (
        <figure key={image.src} className={styles.figure}>
          <img
            src={image.src}
            alt={image.alt ?? image.caption?.en ?? ""}
            loading="lazy"
          />
          {image.caption ? (
            <figcaption>
              <span lang="en">{image.caption.en}</span>
              <span lang="ar" dir="rtl">
                {image.caption.ar}
              </span>
            </figcaption>
          ) : null}
        </figure>
      ))}
    </div>
  );
}
