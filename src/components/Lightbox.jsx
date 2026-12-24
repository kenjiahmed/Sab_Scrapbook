import { useEffect } from "react";
import styles from "../styles/styles";

export default function Lightbox({ post, idx, onClose, onNav }) {
  const images = post.images || [];

  useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNav((idx + 1) % images.length);
      if (e.key === "ArrowLeft") onNav((idx - 1 + images.length) % images.length);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [idx, images.length]);

  return (
    <div style={styles.lightboxOverlay} onClick={onClose}>
      <button style={styles.lightboxClose} onClick={onClose} aria-label="Close">×</button>
      {images.length > 1 && (
        <button
          style={{ ...styles.lightboxNav, left: 16 }}
          onClick={(e) => { e.stopPropagation(); onNav((idx - 1 + images.length) % images.length); }}
        >
          ‹
        </button>
      )}
      <div style={styles.lightboxContent} onClick={(e) => e.stopPropagation()}>
        <img src={images[idx]} alt={post.caption || "photo"} style={styles.lightboxImage} />
        {post.caption && <p style={styles.lightboxCaption}>{post.caption}</p>}
      </div>
      {images.length > 1 && (
        <button
          style={{ ...styles.lightboxNav, right: 16 }}
          onClick={(e) => { e.stopPropagation(); onNav((idx + 1) % images.length); }}
        >
          ›
        </button>
      )}
    </div>
  );
}
