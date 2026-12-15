# CKDFree

React application built with Vite. Requires Node.js 22.12 or newer.

## Development and verification

- `npm ci` installs the locked dependencies.
- `npm start` starts the development server.
- `npm test` runs the route smoke tests once with Vitest.
- `npm run lint` checks the source with the existing React ESLint rules.
- `npm run build` creates the production application in `build/`.

Production hosting must serve `build/index.html` for application routes such as
`/signin` and `/dashboard`. Public assets remain in `public/`, while the HTML
entry point is `index.html` at the project root. Tailwind is processed by PostCSS.

The former Create React App toolchain was replaced because its dependency tree
has security advisories without compatible upstream fixes. Application routes
and the production output directory are preserved.

---

### Support & Community

If you find this project useful, you can support continuous development:

[![Buy Me A Coffee](https://img.shields.io/badge/Buy%20Me%20A%20Coffee-Donate-FFDD00?style=for-the-badge&logo=buy-me-a-coffee&logoColor=black)](https://ko-fi.com/sasiverse)
