import { useState } from "react";
import { usePosts } from "./hooks/usePosts";
import { useTheme } from "./hooks/useTheme";
import Sparkles from "./components/Sparkles";
import Header from "./components/Header";
import EmptyState from "./components/EmptyState";
import PinCard from "./components/PinCard";
import NewPostModal from "./components/NewPostModal";
import Lightbox from "./components/Lightbox";
import Footer from "./components/Footer";
import styles from "./styles/styles";

export default function App() {
  const [activeAlbum, setActiveAlbum] = useState("all");
  const { dark, toggle: toggleDark, theme: t } = useTheme();
  const { posts, albums, loaded, saveError, addPost, deletePost, clearAll } = usePosts(activeAlbum);

  const [showModal, setShowModal] = useState(false);
  const [lightbox, setLightbox] = useState(null);

  function handleSave(formInput) {
    addPost(formInput);
    setShowModal(false);
  }

  return (
    <div
      style={{
        ...styles.page,
        background: t.pageBg,
        backgroundImage: `radial-gradient(circle at 1px 1px, ${t.pageDot} 1px, transparent 0)`,
        color: t.ink,
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Caveat:wght@500;700&family=Poppins:wght@400;500;600&family=Space+Mono:wght@400;700&display=swap');
        * { box-sizing: border-box; }
        @keyframes twinkle { 0%, 100% { opacity: 0.15; transform: scale(0.7); } 50% { opacity: ${t.sparkleOpacity}; transform: scale(1.25); } }
        .pin-grid { columns: 1; column-gap: 22px; }
        @media (min-width: 640px) { .pin-grid { columns: 2; } }
        @media (min-width: 960px) { .pin-grid { columns: 3; } }
        @media (min-width: 1280px) { .pin-grid { columns: 4; } }
        .pin-card { break-inside: avoid; margin-bottom: 22px; display: inline-block; width: 100%; }
        .pin-card:hover { z-index: 5; }
        .fade-in { animation: fadeIn 0.35s ease both; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(6px);} to { opacity: 1; transform: translateY(0);} }
        .del-btn { opacity: 0; transition: opacity 0.15s ease; }
        .pin-card:hover .del-btn { opacity: 1; }
        .tab-btn { transition: background 0.15s ease, color 0.15s ease; }
        .fab:hover { transform: scale(1.06) rotate(-4deg); }
        input, textarea { font-family: 'Poppins', sans-serif; }
        ::selection { background: #FF4FA3; color: white; }
      `}</style>

      <Sparkles dark={dark} />

      <Header
        t={t}
        dark={dark}
        onToggleDark={toggleDark}
        albums={albums}
        activeAlbum={activeAlbum}
        onSelectAlbum={setActiveAlbum}
      />

      <main style={{ ...styles.main, position: "relative", zIndex: 2 }}>
        {!loaded && <p style={{ ...styles.emptyText, color: t.subtitle }}>unpacking your scrapbook…</p>}

        {loaded && posts.length === 0 && <EmptyState t={t} onAddClick={() => setShowModal(true)} />}

        {loaded && posts.length > 0 && (
          <div className="pin-grid">
            {posts.map((post) => (
              <PinCard
                key={post.id}
                post={post}
                t={t}
                onDelete={() => deletePost(post.id)}
                onOpenImage={(idx) => setLightbox({ post, idx })}
              />
            ))}
          </div>
        )}
      </main>

      <Footer t={t} saveError={saveError} onClearAll={clearAll} />

      <button className="fab" onClick={() => setShowModal(true)} style={styles.fab} aria-label="Add new pin">
        +
      </button>

      {showModal && (
        <NewPostModal albums={albums} t={t} onClose={() => setShowModal(false)} onSave={handleSave} />
      )}

      {lightbox && (
        <Lightbox
          post={lightbox.post}
          idx={lightbox.idx}
          onClose={() => setLightbox(null)}
          onNav={(idx) => setLightbox({ ...lightbox, idx })}
        />
      )}
    </div>
  );
}
