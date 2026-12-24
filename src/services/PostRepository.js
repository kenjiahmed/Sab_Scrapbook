import { StorageRepository } from "./StorageRepository";
import { Post } from "../models/Post";

const POSTS_KEY = "posts";

/**
 * Handles reading/writing the list of Posts. Everything that touches
 * "where posts live" is isolated here — if you move from localStorage to a
 * real API later, this is the only file that needs to change.
 */
export class PostRepository {
  constructor(storage = new StorageRepository()) {
    this.storage = storage;
  }

  async loadAll() {
    const raw = await this.storage.get(POSTS_KEY);
    if (!Array.isArray(raw)) return [];
    return raw.map((p) => new Post(p));
  }

  async saveAll(posts) {
    return this.storage.set(POSTS_KEY, posts);
  }
}
