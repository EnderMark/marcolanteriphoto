# Marco Lanteri — Photography Portfolio (`marcolanteri.com`)

Sito portfolio minimale dark, trilingue (**EN / DE / IT**), statico e pronto per **GitHub Pages**.

## 1. Come aggiungere le tue foto

1. Crea (o usa) queste cartelle dentro il progetto:
   - `photos/portraits/`
   - `photos/events/`
   - `photos/urban/`
2. Esporta le foto migliori da Lightroom/Capture One (lato lungo **max 2000px**, qualità **80–85%**, ~250–500 KB a foto così il sito carica istantaneamente).
   - **Privacy / EXIF:** prima di caricare le foto nel repo, **rimuovi sempre i metadati EXIF** (imposta *Metadata → Copyright Only* o *None* in fase di export) per evitare di esporre coordinate GPS, seriale fotocamera o altre info personali.
3. Apri `config.js` e aggiorna:
   - `contact` (email, Instagram, e opzionalmente `whatsappNumber` se attivi WhatsApp Business)
   - l'array `photos` con i nomi dei file, titolo e location.

## 2. Anteprima locale

```bash
python3 -m http.server 8080
```
Poi apri `http://localhost:8080`.

## 3. Deploy su GitHub Pages + dominio `marcolanteri.com`

1. Crea un repository su GitHub (es. `marcolanteri-photo`) e fai push di questa cartella:
   ```bash
   git init
   git add .
   git commit -m "Initial photography portfolio"
   git branch -M main
   git remote add origin git@github.com:<TUO_USERNAME>/marcolanteri-photo.git
   git push -u origin main
   ```
2. Su GitHub vai in **Settings → Pages**:
   - **Source:** `Deploy from a branch` → `main` / `/ (root)`
   - **Custom domain:** `marcolanteri.com` (il file `CNAME` è già incluso)
   - Spunta **Enforce HTTPS** appena il certificato è pronto.
3. Nel pannello DNS del tuo registrar per `marcolanteri.com`, imposta:
   - **4 record `A`** per `@` (root domain) che puntano agli IP ufficiali di GitHub Pages:
     - `185.199.108.153`
     - `185.199.109.153`
     - `185.199.110.153`
     - `185.199.111.153`
   - **1 record `CNAME`** per `www` → `<TUO_USERNAME>.github.io`
