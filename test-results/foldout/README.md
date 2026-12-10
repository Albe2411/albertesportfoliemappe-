# Fold-ud-felter og case-layout

Før ændringen kunne flere felter stå åbne, og højden på tekstens grid-række skubbede det efterfølgende galleri. I den nye struktur ligger alle medier i samme topjusterede kolonne på brede skærme. På mobil ligger medierne lige efter afsnittet med felterne. Forløbet viser de samme billeder uanset åbent felt.

- Chrome testede alle 18 felter ved 320, 375, 430, 768, 1024 og 1440 px. Et nyt felt lukkede det aktive, og det sidste felt kunne lukkes igen. Tastatur, fokus, navigation med JavaScript slået fra og videoafspilning blev kontrolleret.
- Midlertidig tekst på over 2.000 tegn samt et ubrudt ord blev kun tilføjet i testsessionen. Ved 1440 px blev testafsnittet 1.011 px højt. Alle tre billedkolonner og deres billeder beholdt position og bredde. Ved 375 px blev teksten 1.563 px høj, og billedkolonnen fulgte direkte efter tekstafsnittet.
- Chrome målte gradvis ændring i højden ved både åbning og lukning på alle tre cases ved 375 og 1440 px. Animationen tager 180 ms i browsere med understøttelse af `::details-content` og `interpolate-size`. Reduceret bevægelse slår animationen fra.
- Nu Html Checker og CSSTree fandt ingen fejl. Axe fandt ingen automatiske brud ved 375 eller 1440 px. Vurdering af eventuelle videoundertekster afventer fortsat.
- `before.txt` viser placeringen før ændringen. `browser.json` viser målingerne efter. PNG-filerne viser forsiden og samtlige cases, med åbne og lukkede felter.

## Lighthouse på localhost

Tal i rækkefølgen Performance / Accessibility / Best Practices / SEO.

| Side | Mobil | Desktop |
| --- | --- | --- |
| index | 98 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| segalls | 99 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| veelabody | 98 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| dermatch | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
