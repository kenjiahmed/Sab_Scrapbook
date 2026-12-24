/**
 * Thin wrapper around localStorage with a JSON-friendly, async-shaped API.
 *
 * Kept async (even though localStorage itself is synchronous) so this class
 * can be swapped later for a real backend (fetch calls to a Node/Express or
 * ASP.NET API) without changing any code that calls it.
 */
export class StorageRepository {
  constructor(prefix = "sabrina-scrapbook") {
    this.prefix = prefix;
  }

  _key(name) {
    return `${this.prefix}:${name}`;
  }

  async get(name) {
    try {
      const raw = localStorage.getItem(this._key(name));
      return raw === null ? null : JSON.parse(raw);
    } catch (err) {
      console.error(`StorageRepository.get(${name}) failed`, err);
      return null;
    }
  }

  async set(name, value) {
    try {
      localStorage.setItem(this._key(name), JSON.stringify(value));
      return true;
    } catch (err) {
      console.error(`StorageRepository.set(${name}) failed`, err);
      return false;
    }
  }

  async remove(name) {
    try {
      localStorage.removeItem(this._key(name));
      return true;
    } catch (err) {
      console.error(`StorageRepository.remove(${name}) failed`, err);
      return false;
    }
  }
}
