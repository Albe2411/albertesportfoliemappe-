# Alberte Scheel · Portfolio

Alberte Scheels portfolio til uddannelse, praktik og fremtidigt arbejde. Den viser tre projekter inden for content creation, branding og UX/UI til undervisere og potentielle praktiksteder.

## Åbn lokalt

Åbn `index.html` i PhpStorms browserforhåndsvisning, eller start en lokal server i projektmappen.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Åbn [forsiden](http://127.0.0.1:8000/index.html) og brug menuen til at gå videre. Projektet bruger almindelig HTML, CSS og JavaScript og kræver ingen buildproces.

| Fil eller mappe | Indhold |
| --- | --- |
| `index.html` | Forside med portræt og link til projekter |
| `projekter.html` | Projektmappe og tre links til cases |
| `projekter/` | Café Segall’s, VeelaBody og Dermatch med seks fold-ud-felter hver |
| `om-mig.html` og `kontakt.html` | Portræt, baggrund og kontaktformular |
| `css/style.css` | Farver, typografi, layout og responsive regler |
| `js/main.js` | Afspilningsknapper og klargøring af e-mail |
| `assets/images/figma/` | Eksporterede Figma-lag og videoforhåndsbilleder |
| `assets/video/` og `assets/fonts/` | Lokale videofiler og webfonte |
| `test-results/` | Chrome-screenshots og testresultater |

## Vedligeholdelse

Ret caseteksten i de enkelte `details`-elementer. Figma bruger samme VeelaBody-tekst i alle tre cases, og de viste fold-ud-tekster følger det udgangspunkt. Projektkortene følger den godkendte rækkefølge Café Segall’s, VeelaBody og Dermatch.

Kontaktformularen validerer e-mailfeltet og åbner en kladde til Alberte@scheel.dk i brugerens mailprogram. Direkte e-maillink fungerer også. Websitet sender ingen besked selv.

De to videolag i Segall’s-casen refererer til originalerne `Aflevering SoMe.mov` og `Video fra sebs cafe.MOV`. SHA-1 for hver kildefil blev matchet med videoens hash i Figma. De lokale MP4-filer er webversioner af disse to videoer.

Det eksisterende Segall’s-projektlink `https://segals.birdie.dk` blev bevaret efter den tidligere godkendelse. Domænet kunne ikke slås op under testen. Dermatch-linket i Figma, `https://dermatch.berdi.dk/`, gav fejl på HTTPS-certifikatet. VeelaBody-framen angiver ingen verificeret projektadresse.

Se [designdokumentationen](designdokumentation.md) for valg, designværdier og animationer.
