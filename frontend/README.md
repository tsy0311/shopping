# Shopping frontend

React storefront built with Vite. Displays the existing sample catalog in `src/data.json`; it is not a live checkout or inventory service. The prior unused request to a hard-coded local backend was removed.

Use a supported Node version (Node 24.x or newer recommended).

- `npm ci --ignore-scripts`
- `npm start` starts the loopback development server.
- `npm test` runs the Vitest UI tests.
- `npm run build` outputs to `build/` (the previous CRA output directory).
- `npm run preview` serves the built site over loopback.

Before deploying, configure the frontend root/build/output explicitly in the hosting project. No backend secrets belong in the frontend, and the backend migration is separate.
