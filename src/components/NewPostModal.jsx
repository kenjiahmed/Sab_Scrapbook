import { useState, useRef } from "react";
import styles from "../styles/styles";
import { fileToDataUrl } from "../utils/helpers";

export default function NewPostModal({ albums, t, onClose, onSave }) {
  const [images, setImages] = useState([]);
  const [urlInput, setUrlInput] = useState("");
  const [caption, setCaption] = useState("");
  const [album, setAlbum] = useState("");
  const [tagsInput, setTagsInput] = useState("");
  const [busy, setBusy] = useState(false);
  const fileInput = useRef(null);

  async function handleFiles(fileList) {
    setBusy(true);
    try {
      const urls = await Promise.all(Array.from(fileList).map(fileToDataUrl));
      setImages((prev) => [...prev, ...urls]);
    } catch (e) {
      // ignore failed reads
    }
    setBusy(false);
  }

  function addUrl() {
    const trimmed = urlInput.trim();
    if (!trimmed) return;
    setImages((prev) => [...prev, trimmed]);
    setUrlInput("");
  }

  function removeImage(i) {
    setImages((prev) => prev.filter((_, idx) => idx !== i));
  }

  function handleSave() {
    if (images.length === 0 && !caption.trim()) return;
    onSave({ images, caption, album, tagsInput });
  }

  return (
    <div style={styles.modalOverlay} onClick={onClose}>
      <div style={{ ...styles.modal, background: t.modalBg }} onClick={(e) => e.stopPropagation()}>
        <div style={styles.modalHeader}>
          <h2 style={{ ...styles.modalTitle, color: t.headline }}>new pin</h2>
          <button onClick={onClose} style={{ ...styles.modalClose, color: t.headline }} aria-label="Close">×</button>
        </div>

        <div style={styles.modalBody}>
          <label style={{ ...styles.label, color: t.subtitle }}>photos</label>
          <div style={styles.uploadRow}>
            <button
              style={{ ...styles.uploadBtn, background: t.uploadBg, borderColor: t.uploadBorder, color: t.headline }}
              onClick={() => fileInput.current.click()}
              type="button"
            >
              {busy ? "reading…" : "upload from device"}
            </button>
            <input
              ref={fileInput}
              type="file"
              accept="image/*"
              multiple
              style={{ display: "none" }}
              onChange={(e) => e.target.files && handleFiles(e.target.files)}
            />
          </div>
          <div style={styles.urlRow}>
            <input
              type="text"
              placeholder="or paste an image URL"
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              style={{ ...styles.textInput, background: t.inputBg, borderColor: t.inputBorder, color: t.inputText }}
              onKeyDown={(e) => e.key === "Enter" && addUrl()}
            />
            <button style={styles.smallBtn} onClick={addUrl} type="button">add</button>
          </div>

          {images.length > 0 && (
            <div style={styles.thumbRow}>
              {images.map((src, i) => (
                <div key={i} style={styles.thumbWrap}>
                  <img src={src} alt="preview" style={{ ...styles.thumb, borderColor: t.inputBorder }} />
                  <button style={styles.thumbRemove} onClick={() => removeImage(i)} type="button">×</button>
                </div>
              ))}
            </div>
          )}

          <label style={{ ...styles.label, color: t.subtitle }}>caption</label>
          <textarea
            placeholder="write a little note…"
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            style={{ ...styles.textarea, background: t.inputBg, borderColor: t.inputBorder, color: t.inputText }}
            rows={3}
          />

          <div style={styles.twoCol}>
            <div style={{ flex: 1 }}>
              <label style={{ ...styles.label, color: t.subtitle }}>album / era</label>
              <input
                list="album-options"
                type="text"
                placeholder="e.g. short n sweet"
                value={album}
                onChange={(e) => setAlbum(e.target.value)}
                style={{ ...styles.textInput, background: t.inputBg, borderColor: t.inputBorder, color: t.inputText }}
              />
              <datalist id="album-options">
                {albums.map((a) => (
                  <option key={a} value={a} />
                ))}
              </datalist>
            </div>
            <div style={{ flex: 1 }}>
              <label style={{ ...styles.label, color: t.subtitle }}>tags (comma separated)</label>
              <input
                type="text"
                placeholder="tour, aesthetic, mood"
                value={tagsInput}
                onChange={(e) => setTagsInput(e.target.value)}
                style={{ ...styles.textInput, background: t.inputBg, borderColor: t.inputBorder, color: t.inputText }}
              />
            </div>
          </div>

          <button style={styles.saveBtn} onClick={handleSave} type="button">pin it</button>
        </div>
      </div>
    </div>
  );
}
