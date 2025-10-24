# Vite + React demo

This repository contains a minimal Vite + React app and example deployment configs for Apache and Nginx. It also includes Dockerfiles to build the app and serve the `dist` output with either Nginx or Apache.

## Quick local build

1. Open PowerShell and change to the project directory:

```powershell
cd c:/Users/HUAWEI/Desktop/SCD_Lab-9_Task-2/vite-react-app
```

2. Install dependencies and build:

```powershell
npm install
npm run build
```

3. The production files will be in `dist/`. You can preview with `npm run preview`.

## Apache deployment (system install)

1. Copy `dist/` to your server, for example `/var/www/vite-react-app/dist`.
2. Example Apache site config (see `deploy/apache-site.conf`): set `DocumentRoot` to the `dist` directory and enable `mod_rewrite` to route SPA requests to `index.html`.
3. Restart Apache and visit the site.

## Nginx deployment (system install)

1. Copy `dist/` to `/var/www/vite-react-app/dist` or similar.
2. Example Nginx server block in `deploy/nginx.conf` includes `try_files $uri $uri/ /index.html;` to support the SPA.

## Docker-based deployment

Two Dockerfiles are provided:
- `Dockerfile.nginx` builds the app and serves with an Nginx image.
- `Dockerfile.apache` builds the app and serves with an Apache HTTPD image.

A `docker-compose.yml` is included to run either image on different ports.

## Files created
- `package.json`, `vite.config.js` - build configuration
- `src/` - React source
- `deploy/nginx.conf`, `deploy/apache-site.conf` - example server configs
- `Dockerfile.nginx`, `Dockerfile.apache`, `docker-compose.yml`

## Notes
- This scaffold is intentionally minimal. For production, enable HTTPS, harden server configs, and set proper user/permissions.
