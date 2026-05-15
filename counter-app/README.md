# Counter App

Minimal SolidJS + Vite counter app with Nano Stores state management and LocalStorage persistence.

## Development

```bash
npm install
npm run dev
```

## Local Docker

```bash
docker build -t solidjs-counter-app .
docker run --rm --name solidjs-counter-app -p 3000:3000 solidjs-counter-app
```

## Deployment

```bash
npm run build
```

Deploy the contents of `dist/` to any static hosting provider, or import the `counter-app` directory directly into Vercel.
