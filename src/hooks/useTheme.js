import { useState, useEffect } from "react";
import { StorageRepository } from "../services/StorageRepository";
import { LIGHT_THEME, DARK_THEME } from "../styles/theme";

const storage = new StorageRepository();

/** Owns dark/light mode and persists the choice. Returns [dark, toggle, theme]. */
export function useTheme() {
  const [dark, setDark] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    (async () => {
      const saved = await storage.get("theme");
      if (saved) setDark(saved === "dark");
      setLoaded(true);
    })();
  }, []);

  useEffect(() => {
    if (!loaded) return;
    storage.set("theme", dark ? "dark" : "light");
  }, [dark, loaded]);

  const toggle = () => setDark((d) => !d);
  const theme = dark ? DARK_THEME : LIGHT_THEME;

  return { dark, toggle, theme };
}
