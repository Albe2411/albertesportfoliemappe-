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
| `index.html` | Scrollende hovedside med forside, projektmappe, Om mig og Kontakt |
| `projekter.html`, `om-mig.html` og `kontakt.html` | Tidligere adresser der fører til de tilsvarende sektioner |
| `projekter/` | Café Segall’s, VeelaBody og Dermatch med seks fold-ud-felter hver |
| `css/style.css` | Farver, typografi, layout og responsive regler |
| `js/script.js` | Afspilningsknapper og klargøring af e-mail |
| `assets/icons/` | Favicon |
| `assets/images/figma/` | Eksporterede Figma-lag og videoforhåndsbilleder |
| `assets/images/web/` | WebP-versioner af de billeder der vises på websitet |
| `assets/video/` og `assets/fonts/` | Lokale videofiler og webfonte |
| `designanalyse.md` og `ai-dokumentation.md` | Figma-referencer, designvalg og brug af AI |
| `test-results/` | Før- og efterbilleder, browserkontroller og testrapporter |

## Vedligeholdelse

Ret caseteksten i de enkelte `details`-elementer. Hver case har sine egne tekster. Rollen i den anden Segall’s-video er endnu ikke beskrevet. VeelaBody-casen har ingen testresultater, og Dermatch-casen beskriver brugertest som næste skridt. Projektkortene følger den godkendte rækkefølge Café Segall’s, VeelaBody og Dermatch.

Kontaktformularen validerer e-mailfeltet og åbner en kladde til Alberte@scheel.dk i brugerens mailprogram. Direkte e-maillink fungerer også. Websitet sender ingen besked selv.

De to videolag i Segall’s-casen refererer til originalerne `Aflevering SoMe.mov` og `Video fra sebs cafe.MOV`. SHA-1 for hver kildefil blev matchet med videoens hash i Figma. De lokale MP4-filer er webversioner af disse to videoer.

Den tidligere Segall’s-projektadresse `https://segals.birdie.dk` kunne fortsat ikke slås op. Casen viser de eksisterende webmockups. Tilføj et link fra casen, hvis projektet får en ny fungerende adresse. Dermatch-linket i Figma, `https://dermatch.berdi.dk/`, gav fejl på HTTPS-certifikatet. VeelaBody-framen angiver ingen verificeret projektadresse.

## Publicering

Det endelige offentlige domæne er endnu ukendt. Når adressen er klar, kan de fire indholdssider få deres egne absolutte canonical-adresser og komme med i `sitemap.xml`. De tidligere adresser er markeret med `noindex` og kan viderestilles på serveren, hvis webhotellet understøtter det.

Kør Lighthouse fra Chrome DevTools mod hver af de fire offentlige sider i mobil- og desktoptilstand. Offentlige URL-tjenester som PageSpeed Insights kan også måle den publicerede side. Gentest kontaktflowet i et mailprogram og videofilerne fra webhotellet.

Se [designanalysen](designanalyse.md) for valg, designværdier og animationer.
