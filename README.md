## Elementum Landing Page (React)

Production-ready, responsive React landing page implemented from the provided design screenshot.

### Running locally

```bash
npm install
npm run dev
```

### Production build

```bash
npm run build
npm run preview
```

### Docker (submission)

Build and run the production image (nginx serving `dist/`):

```bash
docker build -t elementum-landing .
docker run --rm -p 8080:80 elementum-landing
```

Open `http://localhost:8080`.
