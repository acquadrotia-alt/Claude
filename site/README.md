# Office Solution — sito multipagina

Sito vetrina premium per **Office Solution** (CMAV di Albertini Valentina), Oleggio (NO):
soluzioni per il punto cassa, registratori telematici (RT touch e meccaniche),
software gestionali e assistenza. Contenuti ispirati a officesolutionoleggio.com.

## Pagine
| File | Sezione |
| --- | --- |
| `index.html` | Home — hero, servizi, perché noi, processo, testimonianze, FAQ |
| `punto-cassa.html` | Postazioni punto cassa complete |
| `rt-touch.html` | Registratori telematici touch |
| `rt-meccaniche.html` | Registratori meccanici + confronto |
| `gestionali.html` | Software gestionali |
| `assistenza.html` | Assistenza, manutenzione, SLA |
| `chi-siamo.html` | Azienda, valori, territorio |
| `contatti.html` | Form, recapiti, mappa, WhatsApp |

## Stack & scelte
- **HTML statico + CSS + JS vanilla** — nessun build step, apri e funziona.
- **Design system** in `assets/css/styles.css`: palette ink/ivory + accento lime,
  font Clash Display + Satoshi (Fontshare), card double-bezel, nav glass pill.
- **Motion** in `assets/js/main.js`: GSAP ScrollTrigger + Lenis (smooth scroll),
  reveal on-scroll, parallax, contatori, magnetic buttons, cursore custom, marquee,
  accordion. Le librerie sono caricate da CDN.
- **Progressive enhancement**: se le CDN non sono raggiungibili o JS è disattivato,
  il contenuto resta **sempre visibile** (fallback sincrono) — niente sezioni vuote.
- **Accessibilità**: `prefers-reduced-motion` rispettato, hover gating, focus visibili.
- **Immagini**: mockup dispositivi e grafica realizzati in **SVG inline** (nessuna
  dipendenza da immagini esterne), così l'anteprima è robusta anche offline.

## Anteprima locale
```bash
cd site
python3 -m http.server 8000
# apri http://localhost:8000
```

## Note
Recapiti e dati (indirizzo, P.IVA, telefoni) ripresi dall'attività reale.
Il form di contatto è dimostrativo (gestione lato client): collegarlo a un
endpoint/email service per l'invio reale.
