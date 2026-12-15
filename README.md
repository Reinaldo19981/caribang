# Caribang

Public site: the TanStack Start app in `frontend`.
Publieke site: de TanStack Start-app in `frontend`.

Local WordPress (optional, not used by the public site): http://localhost:8080
Lokale WordPress (optioneel, niet gebruikt door de publieke site): http://localhost:8080
Frontend: http://localhost:5173

De wachtwoorden in Docker zijn lokale standaardwaarden. Zet deze stack niet op het internet.
The Docker passwords are local defaults. Do not expose this stack on the internet.

## Nederlands

### WordPress starten

Docker met Compose v2.

```bash
docker compose up -d
```

Open http://localhost:8080 en rond de installatie af. Databasegegevens staan in `docker-compose.yml`.
Wil je ze wijzigen, kopieer dan `.env.example` naar `.env` in deze map.

Gegevens blijven in de volumes `db_data` (MariaDB) en `wp_data` (WordPress-bestanden).
`docker compose down` stopt de containers en laat de volumes staan.
`docker compose down -v` verwijdert de volumes ook.

### Frontend starten

Node.js 22.

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173.

`npm run build` bouwt de app met Vite. Nitro’s Netlify-preset schrijft de publiceerbare map `dist` en de serverfunctie.

### Omgevingsvariabelen

- `WORDPRESS_PORT` — hostpoort, standaard `8080`, alleen op localhost. De publieke frontend leest deze URL niet.
- `MYSQL_DATABASE` — standaard `wordpress`.
- `MYSQL_USER` — standaard `wordpress`.
- `MYSQL_PASSWORD` — standaard `wordpress`.
- `MYSQL_ROOT_PASSWORD` — standaard `wordpressroot`.

De MySQL-variabelen en `WORDPRESS_PORT` zijn optioneel.

### Permalinks en de REST API (eenmalig)

Dit geldt alleen voor de lokale WordPress-installatie. De publieke site leest de REST API niet.

Doe dit één keer na de installatie:

1. Ga naar http://localhost:8080/wp-admin
2. Instellingen → Permalinks
3. Kies **Berichtnaam** (niet Gewoon)
4. Klik op **Wijzigingen opslaan**

Opslaan ververst de rewrite-regels. Bij “Gewoon” kan `/wp-json/` een 404 geven. De keuze blijft in het databasevolume staan. Alleen gepubliceerde berichten komen in de lijst; concepten blijven verborgen.

### Netlify

`netlify.toml` bouwt de map `frontend` met Node.js 22 (`npm run build`) en publiceert `dist`. Nitro levert daarbij de Netlify-serverfunctie.

1. Ga naar https://app.netlify.com en log in.
2. Kies **Add new project** → **Import an existing project**.
3. Koppel GitHub als dat gevraagd wordt, en kies de repository **Reinaldo19981/kedaketo**.
4. Zet de productiebranch op **main**. Netlify leest `netlify.toml`. Laat deze waarden staan:
   - Base directory: `frontend`
   - Build command: `npm run build`
   - Publish directory: `dist` (relatief aan de base directory `frontend`)
   - Node.js: `22`
5. Deploy de site. Netlify geeft het site-adres; deze repo legt er geen vast.

## English

### Start WordPress

Docker with Compose v2.

```bash
docker compose up -d
```

Open http://localhost:8080 and finish the installer. Database settings are in `docker-compose.yml`.
To change them, copy `.env.example` to `.env` in this directory.

Data stays in the `db_data` volume (MariaDB) and the `wp_data` volume (WordPress files).
`docker compose down` stops the containers and keeps the volumes.
`docker compose down -v` deletes the volumes too.

### Start the frontend

Node.js 22.

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173.

`npm run build` builds the app with Vite. Nitro’s Netlify preset writes the publishable `dist` directory and the server function.

### Environment variables

- `WORDPRESS_PORT` — host port, default `8080`, bound to localhost only. The public frontend does not read this URL.
- `MYSQL_DATABASE` — default `wordpress`.
- `MYSQL_USER` — default `wordpress`.
- `MYSQL_PASSWORD` — default `wordpress`.
- `MYSQL_ROOT_PASSWORD` — default `wordpressroot`.

The MySQL variables and `WORDPRESS_PORT` are optional.

### Permalinks and the REST API (one time)

This applies only to the local WordPress install. The public site does not read the REST API.

Do this once after installation:

1. Open http://localhost:8080/wp-admin
2. Settings → Permalinks
3. Choose **Post name** (not Plain)
4. Click **Save Changes**

Saving flushes rewrite rules. With “Plain”, `/wp-json/` can 404. The choice stays in the database volume. Only published posts appear; drafts stay hidden.

### Netlify

`netlify.toml` builds the `frontend` directory with Node.js 22 (`npm run build`) and publishes `dist`. Nitro also emits the Netlify server function.

1. Open https://app.netlify.com and log in.
2. Choose **Add new project** → **Import an existing project**.
3. Connect GitHub if asked, then select the repository **Reinaldo19981/kedaketo**.
4. Set the production branch to **main**. Netlify reads `netlify.toml`. Leave these values:
   - Base directory: `frontend`
   - Build command: `npm run build`
   - Publish directory: `dist` (relative to the `frontend` base directory)
   - Node.js: `22`
5. Deploy the site. Netlify assigns the site address; this repo does not set one.
