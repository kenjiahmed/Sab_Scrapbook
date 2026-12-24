import { useState } from "react";
import styles from "../styles/styles";

export default function Footer({ t, saveError, onClearAll }) {
  const [confirmClear, setConfirmClear] = useState(false);

  return (
    <footer style={{ ...styles.footer, position: "relative", zIndex: 2, color: t.footerText }}>
      {saveError && (
        <span style={styles.saveError}>couldn't save just now — your pin is still here for this session</span>
      )}
      {!confirmClear ? (
        <button style={{ ...styles.clearLink, color: t.footerText }} onClick={() => setConfirmClear(true)}>
          clear whole scrapbook
        </button>
      ) : (
        <span>
          really clear everything?{" "}
          <button
            style={styles.clearConfirm}
            onClick={() => { onClearAll(); setConfirmClear(false); }}
          >
            yes, clear it
          </button>{" "}
          <button style={{ ...styles.clearCancel, color: t.footerText }} onClick={() => setConfirmClear(false)}>
            never mind
          </button>
        </span>
      )}
    </footer>
  );
}
