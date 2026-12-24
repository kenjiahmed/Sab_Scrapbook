import { useState, useEffect, useMemo } from "react";
import { PostRepository } from "../services/PostRepository";
import { Post } from "../models/Post";
import { ALBUM_DEFAULT } from "../constants";

const repository = new PostRepository();

/** Owns the list of posts: loading, saving, filtering, adding, deleting. */
export function usePosts(activeAlbum) {
  const [posts, setPosts] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const [saveError, setSaveError] = useState(false);

  useEffect(() => {
    (async () => {
      const stored = await repository.loadAll();
      setPosts(stored);
      setLoaded(true);
    })();
  }, []);

  useEffect(() => {
    if (!loaded) return;
    (async () => {
      const ok = await repository.saveAll(posts);
      setSaveError(!ok);
    })();
  }, [posts, loaded]);

  const albums = useMemo(() => {
    return Array.from(new Set(posts.map((p) => p.album || ALBUM_DEFAULT)));
  }, [posts]);

  const filteredAndSorted = useMemo(() => {
    const filtered =
      activeAlbum === "all"
        ? posts
        : posts.filter((p) => (p.album || ALBUM_DEFAULT) === activeAlbum);
    return [...filtered].sort((a, b) => new Date(b.date) - new Date(a.date));
  }, [posts, activeAlbum]);

  function addPost(formInput) {
    const post = Post.fromFormInput(formInput);
    setPosts((prev) => [post, ...prev]);
  }

  function deletePost(id) {
    setPosts((prev) => prev.filter((p) => p.id !== id));
  }

  function clearAll() {
    setPosts([]);
  }

  return { posts: filteredAndSorted, albums, loaded, saveError, addPost, deletePost, clearAll };
}
