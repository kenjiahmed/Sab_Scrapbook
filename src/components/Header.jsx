import styles from "../styles/styles";

export default function Header({ t, dark, onToggleDark, albums, activeAlbum, onSelectAlbum }) {
  return (
    <header style={{ ...styles.header, position: "relative", zIndex: 2 }}>
      <div style={styles.headerInner}>
        <div>
          <h1 style={{ ...styles.title, color: t.headline }}>sabrina, mostly. ✨</h1>
          <p style={{ ...styles.subtitle, color: t.subtitle }}>
            a scrapbook of pics + little notes — pin something new whenever
          </p>
        </div>
        <button
          onClick={onToggleDark}
          style={{
            ...styles.themeToggle,
            background: dark ? "#3A2438" : "#FBE4EE",
            color: t.headline,
            borderColor: t.tabBorder,
          }}
          aria-label="Toggle dark mode"
          title="Toggle dark mode"
        >
          {dark ? "☾ dark" : "☀ light"}
        </button>
      </div>

      <div style={styles.tabRow}>
        <button
          className="tab-btn"
          onClick={() => onSelectAlbum("all")}
          style={
            activeAlbum === "all"
              ? styles.tabActive
              : { ...styles.tab, borderColor: t.tabBorder, color: t.tabText }
          }
        >
          all
        </button>
        {albums.map((a) => (
          <button
            key={a}
            className="tab-btn"
            onClick={() => onSelectAlbum(a)}
            style={
              activeAlbum === a
                ? styles.tabActive
                : { ...styles.tab, borderColor: t.tabBorder, color: t.tabText }
            }
          >
            {a}
          </button>
        ))}
      </div>
    </header>
  );
}
