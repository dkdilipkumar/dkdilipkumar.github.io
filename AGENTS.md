# Project architecture

- Keep React/Vite with build-time prerendering for the finite public route set and centralize editable content under `src/content`; bundle media for standalone hosting because Lovable asset paths are not guaranteed off-platform.