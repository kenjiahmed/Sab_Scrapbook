import styles from "../styles/styles";
import { rotationFor, tapeColorFor, formatDate } from "../utils/helpers";

export default function PinCard({ post, t, onDelete, onOpenImage }) {
  const rot = rotationFor(post.id);
  const hasImages = post.hasImages ? post.hasImages() : post.images?.length > 0;
  const tape = tapeColorFor(post.id, "a", t.tapeColors);

  return (
    <div className="pin-card fade-in" style={{ transform: `rotate(${rot}deg)` }}>
      <div style={{ ...styles.card, background: t.cardBg, boxShadow: t.cardShadow }}>
        <button className="del-btn" onClick={onDelete} style={styles.delBtn} aria-label="Remove pin" title="Remove pin">
          ×
        </button>
        <div
          style={{
            ...styles.tape,
            background: tape,
            left: "50%",
            transform: "translateX(-50%) rotate(-3deg)",
          }}
        />

        {hasImages && (
          <div style={styles.imageWrap(post.images.length)}>
            {post.images.slice(0, 4).map((src, i) => (
              <img
                key={i}
                src={src}
                alt={post.caption || "pinned photo"}
                style={styles.image}
                onClick={() => onOpenImage(i)}
              />
            ))}
          </div>
        )}

        {post.caption && (
          <p
            style={
              hasImages
                ? { ...styles.captionUnderPhoto, color: t.ink }
                : {
                    ...styles.captionOnly,
                    color: t.ink,
                    background: `repeating-linear-gradient(${t.cardBg} 0px, ${t.cardBg} 27px, ${t.lineColor} 28px)`,
                  }
            }
          >
            {post.caption}
          </p>
        )}

        <div style={styles.cardFooter}>
          <span style={{ ...styles.dateStamp, color: t.subtitle }}>{formatDate(post.date)}</span>
          {post.tags && post.tags.length > 0 && (
            <div style={styles.tagRow}>
              {post.tags.map((tag) => (
                <span key={tag} style={{ ...styles.tagChip, background: t.tagBg, color: t.headline }}>
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
