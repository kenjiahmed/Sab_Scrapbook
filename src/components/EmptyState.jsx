import styles from "../styles/styles";

export default function EmptyState({ t, onAddClick }) {
  return (
    <div style={styles.emptyState}>
      <p style={{ ...styles.emptyTitle, color: t.headline }}>nothing pinned yet</p>
      <p style={{ ...styles.emptyText, color: t.subtitle }}>add your first photo or note to start the wall.</p>
      <button onClick={onAddClick} style={styles.emptyBtn}>+ new pin</button>
    </div>
  );
}
