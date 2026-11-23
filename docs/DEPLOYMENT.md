# DEPLOYMENT – `apps/web`

Aplikasi adalah situs statis (Vite build) tanpa backend dan tanpa secret. `base: './'` membuat hasil build dapat dihosting di root domain maupun subpath.

## 1. Prasyarat lokal

Node ≥ 20 (diuji pada Node 22) dan npm.

```bash
npm install            # dari root repo (npm workspaces)
npm run dev            # http://localhost:5173
npm run check          # typecheck + tes + build
npm run preview        # sajikan hasil build
```

## 2. GitHub Pages (utama, otomatis)

1. Push repo ke GitHub (cabang `main`).
2. **Settings → Pages → Build and deployment → Source: GitHub Actions.**
3. Workflow `.github/workflows/deploy-web.yml` berjalan pada push yang mengubah `apps/web/**`: `npm ci` → typecheck → test → build → deploy.
4. URL: `https://<pengguna>.github.io/<nama-repo>/`.

`ci.yml` menjalankan typecheck, tes, dan build pada setiap push dan pull request.

## 3. Docker (alternatif)

```bash
docker build -f apps/web/Dockerfile -t dana-recovery-web .
docker run --rm -p 8080:80 dana-recovery-web      # http://localhost:8080
```

Image akhir berbasis `nginx:alpine` dengan header keamanan dasar dan cache aset.

## 4. Vercel / Netlify (alternatif)

| Pengaturan | Nilai |
|---|---|
| Root directory | repo root |
| Install command | `npm ci` |
| Build command | `npm run build` |
| Output directory | `apps/web/dist` |

Tidak ada variabel lingkungan yang dibutuhkan.

## 5. Pengujian E2E dan aksesibilitas (opsional, lokal)

Skrip Playwright (Python) di `apps/web/e2e/` menguji build produksi di browser sungguhan.

```bash
pip install playwright && playwright install chromium
npm run build && (cd apps/web/dist && python3 -m http.server 4173 &)
BASE_URL=http://localhost:4173/ OUT=e2e-out python3 apps/web/e2e/e2e.py    # viewport, alur, reload
BASE_URL=http://localhost:4173/ OUT=e2e-out python3 apps/web/e2e/axe.py    # axe-core WCAG A–AA
BASE_URL=http://localhost:4173/ OUT=e2e-out python3 apps/web/e2e/shots.py  # screenshot semua halaman
```

Gunakan `CHROME=/path/ke/chrome` bila ingin memakai browser yang sudah terpasang.

## 6. Keamanan & operasional

- Tidak ada secret, token, atau backend; `.env*` diabaikan oleh git (`.env.example` hanya penanda).
- Data prototipe disimpan di `localStorage` browser pengguna dan tidak pernah dikirim ke server.
- Dependensi dipantau dengan `npm audit` (CI melaporkan; status terakhir: 0 kerentanan).
- Rollback: deploy ulang commit sebelumnya (Pages) atau tag image Docker sebelumnya.
