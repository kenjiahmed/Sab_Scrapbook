import { ALBUM_DEFAULT } from "../constants";

/**
 * A single pinned entry on the wall: one or more photos and/or a caption,
 * grouped into an album/era, with optional tags.
 */
export class Post {
  constructor({ id, images = [], caption = "", album = ALBUM_DEFAULT, tags = [], date } = {}) {
    this.id = id || crypto.randomUUID();
    this.images = images;
    this.caption = caption;
    this.album = album || ALBUM_DEFAULT;
    this.tags = tags;
    this.date = date || new Date().toISOString();
  }

  hasImages() {
    return Array.isArray(this.images) && this.images.length > 0;
  }

  /** Builds a Post from the raw values collected in the "new pin" form. */
  static fromFormInput({ images, caption, album, tagsInput }) {
    return new Post({
      images,
      caption: caption.trim(),
      album: album.trim() || ALBUM_DEFAULT,
      tags: tagsInput
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean),
    });
  }
}
