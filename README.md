# TWO40° – Webseite

Eine lange Seite, die die 3D-Druck-Modelle zeigt. Gebaut mit **Astro** (Webseite) und **Sveltia CMS** (Admin-Bereich unter `/admin`).

## Ein neues Modell hinzufügen (für TWO40°)

1. Admin-Bereich öffnen: `[deine-seite]/admin` (auf dem eigenen Rechner: <http://localhost:4321/admin/index.html>, nur in **Chrome oder Edge**)
2. Anmelden (online) – oder auf dem eigenen Rechner „Mit lokalem Repository arbeiten“ und den Ordner `webseite` auswählen
3. Links **Modelle** → **Neu**
4. Name eingeben, Kategorie wählen, Datum setzen
5. Fotos hineinziehen (das erste wird groß gezeigt)
6. Zwei, drei Sätze Beschreibung, optional Material / Druckzeit / Schichthöhe
7. **Speichern** – online ist das Modell nach ca. 1–2 Minuten sichtbar

Neue Kategorie? Links **Kategorien** → **Neu**. Die Zahl bei „Reihenfolge“ bestimmt, wie weit oben sie steht.
Künstlername und Google-Beschreibung: links **Texte der Seite**.

**Bitte nie:** Nachnamen, Schule, Wohnort oder Fotos mit Gesicht hochladen.

## Wo liegt was?

| Was | Wo |
|---|---|
| Modelle (Text + Fotos) | `src/content/modelle/<name>/` |
| Kategorien | `src/content/kategorien/` |
| Texte der Seite | `src/content/einstellungen/seite.json` |
| Logo | `src/assets/two40-logo.png` |
| Farben, Schriften | `src/styles/global.css` |
| Admin-Einstellungen | `public/admin/config.yml` |

Die vier Modelle `beispiel-…` sind nur Platzhalter und können gelöscht werden, sobald echte Modelle da sind.

## Für Technik-Interessierte

```sh
npm install          # einmalig
npx astro dev        # Vorschau auf http://localhost:4321
npx astro build      # fertige Seite in dist/
```

Fotos werden beim Hochladen im Admin-Bereich zu WebP verkleinert (dabei gehen GPS-Daten verloren) und beim Bauen nochmals optimiert. Schriften liegen direkt in der Seite (keine Google-Anfragen), es gibt keine Cookies und kein Tracking.
