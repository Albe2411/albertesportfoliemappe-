# Browserkontrol

`chrome.txt` indeholder resultaterne fra lokal Chrome i headless-tilstand. Skærmbredderne 320, 375 og 430 px blev testet i browserens mobile emulering. 768, 1024 og 1440 px blev testet som større viewports. Screenshots er gemt ved 375 og 1440 px, og projektoversigt og kontakt er også gemt med Chromes protanopi-simulering.

Der er udført visuel sammenligning af alle syv sider med Figma. Forsiden bruger den centrerede variant fra seneste screenshot. Projektkortene er omordnet efter den godkendte rækkefølge. Videoforhåndsbillederne er taget fra originalvideoerne, og kontaktboksen forklarer, at den åbner en e-mailkladde.

Safari, fysisk mobil og afsendelse fra en ekstern mailklient var ikke en del af den gennemførte test.

## Scrollende hovedside

Se [den nye kvalitetsgennemgang](scroll/README.md) for før- og efterbilleder, validering, Lighthouse, axe og den afventende tænke-højt-test.

Se også [testen af de nye fold-ud-felter](foldout/README.md) med billedmålinger, længere testtekst og screenshots af åbne felter.

## Organisering af projektet

Efter omdøbning til `js/script.js` og `designanalyse.md` blev alle fire indholdssider og de tre tidligere adresser gentestet i Chrome. Kontrollen dækkede bredder fra 320 til 1440 px, menuer, ankerlinks, projektkort, fold-ud-felter og begge videoer. Billed- og fontstier, ikoner, videofiler og dokumentlinks blev også kontrolleret. Nu Html Checker og CSSTree fandt ingen fejl, og axe fandt ingen automatiske brud.

Sammenligningen ved 375 og 1440 px omfattede 14 screenshotpar. Ti var pixelidentiske. De øvrige fire viste små renderingsforskelle omkring caféfotoet hos Segall’s med samme størrelse og placering.
