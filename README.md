# sabrina, mostly.

A little scrapbook/pinboard web app: photos + notes, organized into albums/eras, saved to your browser's localStorage.

## Project structure

```
src/
  main.jsx              entry point, mounts <App />
  App.jsx                composes everything together
  constants.js            shared constants (e.g. default album name)
  models/
    Post.js               Post class — one pinned entry (images, caption, album, tags, date)
  services/
    StorageRepository.js  generic localStorage key/value wrapper (swap this for a real API later)
    PostRepository.js     loads/saves the list of Posts through StorageRepository
  hooks/
    usePosts.js            React state + persistence for posts (uses PostRepository)
    useTheme.js             React state + persistence for dark/light mode
  styles/
    theme.js                LIGHT_THEME / DARK_THEME color tokens
    styles.js                shared inline-style objects
  utils/
    helpers.js               small pure functions (hashing, rotation, date formatting, file reading)
  components/
    Header.jsx, PinCard.jsx, NewPostModal.jsx, Lightbox.jsx,
    EmptyState.jsx, Footer.jsx, Sparkles.jsx
```

**Why it's split this way:** `models` and `services` don't know anything about React — they're plain classes you could unit test or reuse in a different UI. `hooks` are the bridge between that logic and React state. `components` are purely presentational — they receive data and callbacks as props and don't touch storage directly.

If you later want a real backend instead of localStorage, you only need to change `PostRepository.js` (and maybe add an `ApiStorageRepository.js`) — nothing else in the app needs to know.

## Running it

```bash
npm install
npm run dev
```

Then open the printed local URL (usually `http://localhost:5173`).

## Building for production

```bash
npm run build
npm run preview
```
