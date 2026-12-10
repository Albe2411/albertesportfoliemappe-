# Designvalg og Figma

| Side | Frame |
| --- | --- |
| Forside | `2046:542` følger det seneste screenshot med den centrerede overskrift. Sammenlignet med `1:2` |
| Projektoversigt | `2038:512` |
| Café Segall’s | `2140:294` |
| VeelaBody | `2059:599` |
| Dermatch | `2356:513` |
| Om mig | `2088:706` |
| Kontakt | `269:1045` |

Kilde er [portfolioens Figma-fil](https://www.figma.com/design/jEHBUQW3LJ9iJwDVOKCZrj/Tema-1-opgave--Copy-?node-id=0-1). Billedbeskæringerne følger de konkrete lag, hvor layoutet tillader det. Projektoversigten følger den godkendte rækkefølge på tværs af kort og cases.

## Farver og typografi

- Figma lægger et 55 % lyst lag over `#EADECD`. Baggrund og navigation bruger de tilsvarende færdigblandede farver `#F4EDE7` og `#F2ECE5`.
- Teksten bruger `#4D3525`, den store titel `#491008`, kortene `#F8F2EA` og skillelinjerne brun med reduceret opacitet.
- Forsiden bruger Instrument Serif Regular og Italic i 165 px på desktop. Korttitlerne bruger Libre Bodoni Regular omkring 40 px. Inter Regular anvendes til navigation og brødtekst, og Inter Medium bruges til kortnumrene.
- Kontaktteksten forklarer den faktiske e-mailhandling. Mørk tekst på kontaktkortet gør den lettere at læse. Sociale links kræver en bekræftet adresse.

## Layout og tilgængelighed

Mappens to originale lag danner fælles grund for projektrækkerne. Nærhed samler miniature, navn og kompetencer. Gentagelse i navigation og fold-ud-felter gør bevægelsen mellem cases forudsigelig. Cases bruger et bredt grid til de asymmetriske billedplaceringer. På små skærme følger hovedindhold og medier en naturlig læserækkefølge.

Hele projektrækken kan vælges. Fokusmarkering, springlink og native `details` gør siden betjenelig med tastatur. Åbnede fold-ud-felter har en kort animation. Hovermarkeringer og animationer respekterer brugerens indstilling for reduceret bevægelse.


## Den scrollende hovedside

Forside, projekter, Om mig og Kontakt læses i naturlig rækkefølge. De tre menupunkter er HTML-ankre. På brede skærme med plads til det følges menuen med ned, og ankerne får afstand til den faste kant. På mobil ruller menuen ud af billedet for at give plads til indholdet. Reduceret bevægelse slår glidende scroll og de korte CSS-animationer fra.

Projektbillederne har samme beskæring og står først i hvert kort. Profilteksten har mindre bogstavafstand, og portræt og tekst placeres med grid, så de tilpasser sig pladsen. Kontaktkortet har synlig label, tydelig feltkant og en knap, der beskriver mailhandlingen. Den lille PORTFOLIO-tekst bruger den mørkere, eksisterende brune nuance for bedre kontrast. Det tidligere Facebook-ikon vises som en del af kompositionen. Et fungerende socialt link kræver en bekræftet adresse.

De originale billeder er bevaret. Siderne indlæser mindre WebP-filer med billeddimensioner, og billeder længere nede kan indlæses efter behov. Videoerne bevarer forhåndsbilleder og afspilningskontrol og begynder først at hente video efter brugerens valg.

På cases ligger tekst og medier i to uafhængige kolonner på brede skærme. Mobilvisningen følger rækkefølgen titel, forklaring, fold-ud-felter og billeder. Hver case bruger ét fælles `name` på sine native `details`-elementer, så browseren håndterer de åbne og lukkede tilstande. Moderne browsere kan animere feltets naturlige højde, også når teksten udvides.
