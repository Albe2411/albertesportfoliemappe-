# Kvalitetsgennemgang af den scrollende portfolio

## Målinger på localhost

Chrome 157.0.8103.81 og Lighthouse 13.8.0. Tallene står i rækkefølgen **Performance / Accessibility / Best Practices / SEO**. De tre tidligere adresser er kompatibilitetsadresser, som straks fører til hovedsiden. Deres destination er testet separat, og Lighthouse måler selve indholdssiderne.

| Side | Nu HTML | axe mobil/desktop | Lighthouse mobil | Lighthouse desktop | Særligt testet |
| --- | --- | --- | --- | --- | --- |
| `index.html` | 0 fejl | 0/0 brud | 98 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | Menu, springlink, projektkort, e-mailfelt |
| `projekter/segalls.html` | 0 fejl | 0/0 brud | 99 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | Seks fold-ud-felter, begge videoer |
| `projekter/veelabody.html` | 0 fejl | 0/0 brud | 98 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | Seks fold-ud-felter, menu og retur |
| `projekter/dermatch.html` | 0 fejl | 0/0 brud | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | Seks fold-ud-felter, menu og retur |
| `projekter.html` | 0 fejl | Destinationen er testet | Se hovedsiden | Se hovedsiden | Åbner `index.html#projekter` uden JavaScript |
| `om-mig.html` | 0 fejl | Destinationen er testet | Se hovedsiden | Se hovedsiden | Åbner `index.html#om-mig` uden JavaScript |
| `kontakt.html` | 0 fejl | Destinationen er testet | Se hovedsiden | Se hovedsiden | Åbner `index.html#kontakt` uden JavaScript |

- Nu Html Checker meldte ingen fejl eller advarsler i de syv HTML-filer. CSSTree-validering af fælles CSS rapporterede ingen fejl.
- Chrome testede 320, 375, 430, 768, 1024 og 1440 px. Der var ingen vandret overflow, manglende billeder, ødelagte interne links eller JavaScript-fejl. Alle fire indholdssider blev også kontrolleret med Chromes sidezoom sat til 200 %. Ved 1440 px viste browseren 720 CSS-pixels uden vandret scroll. Se `zoom.txt`.
- Browserkontrollen dækkede tastaturfokus, native menulinks, CTA, projektvalg, returnavigation, validering af e-mailfelt og reduceret bevægelse. Videoerne blev startet med simuleret berøring og med Enter, viste brugerens afspilningskontroller og kunne pauses. `controls.txt` viser tastaturkontrollen. Afsendelse af e-mail blev ikke testet.
- De mindre WebP-filer indlæser de samme motiver, og den mindste portrætvariant blev valgt på mobil. Begge videospor havde `readyState=0` før afspilning.
- Helsides billeder i 375 og 1440 px ligger i `before/` og `after/`. De blev gennemgået visuelt. Resultater kan findes i `browser.json`, `nu-html.txt`, `css.txt` og `lighthouse/`.

## Åbne punkter

Axe bad om manuel vurdering af kontrast på CTA, projektoverskriften og projektkortene. Efterregningen gav 9,78:1 for den mørkebrune CTA og projektoverskrift på sidens baggrund. Projektdetaljerne på de lyse kort har mindst 5,92:1. Kontaktteksten har 7,38:1 mod kortets baggrund. Den lille PORTFOLIO-tekst blev mørkere. En vurdering af, om videolydsporene kræver tekstning, afventer fortsat.

Segall’s og Dermatch bruger de tidligere VeelaBody-tekster fra Figma, så det direkte overblik over Albertes rolle er begrænset på de to cases. Der er tilføjet et faktuelt resumé og en forklaring på de midlertidige tekster. VeelaBody har den eksisterende rollebeskrivelse i fold-ud-feltet. Den eksterne Segall’s-adresse kunne ikke slås op, og Dermatch-adressen gav HTTPS-certifikatfejl. Den ugyldige Segall’s-genvej blev fjernet fra casen.

Se [tænke-højt-testen](brugertest.md). Testen med en rigtig person afventer, og resultater fra en fysisk telefon eller et publiceret webhotel indgår endnu ikke.
