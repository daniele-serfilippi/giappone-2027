# Giappone 2027 – Il nostro viaggio

Sito statico responsive in italiano, pronto per GitHub Pages. HTML, CSS e JavaScript sono in `index.html`; le fotografie sono nella cartella `img/`, che deve restare accanto a `index.html`. Non servono Node.js, npm, servizi esterni o un processo di build.

## Anteprima sul computer

Apri `index.html` con un browser moderno. Le mappe Google incorporate in ogni giorno e i siti ufficiali richiedono Internet (aprendo un giorno, il browser contatta Google); il resto è consultabile senza connessione quando apri il file locale. Le spunte sono salvate in localStorage (se il browser lo consente) e non sincronizzate tra dispositivi.

## Pubblica con GitHub Pages

1. Crea un repository GitHub (ad es. `giappone-2027`). Con GitHub Free in genere deve essere pubblico.
2. Estrai lo ZIP e carica `index.html`, `sw.js`, `manifest.webmanifest`, l’intera cartella `img/`, `.nojekyll` e facoltativamente questo README nella root del repository, nel branch `main`. Se il gestore file nasconde `.nojekyll`, è un file vuoto che puoi creare su GitHub.
3. Vai in **Settings → Pages**. In **Build and deployment**, seleziona **Deploy from a branch**.
4. Seleziona `main` e `/(root)`, quindi **Save**.
5. Quando la pubblicazione è completata, apri il link indicato in Pages, normalmente `https://TUO-USERNAME.github.io/giappone-2027/`.

Documentazione ufficiale: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## Uso offline

Il sito pubblicato su GitHub Pages si salva da solo sul dispositivo (circa 16 MB) tramite `sw.js` e poi si apre anche senza Internet. Il riquadro “Uso senza internet” indica quando il salvataggio è completo.

1. Apri il sito con il Wi-Fi. iPhone: Safari → Condividi → **Aggiungi alla schermata Home**. Android: Chrome → menu → **Installa app** o **Aggiungi a schermata Home**.
2. Apri il sito **dall’icona**, ancora con il Wi-Fi, e attendi il messaggio di salvataggio completato.
3. Prova in modalità aereo prima di partire.

Mappe Google e siti esterni richiedono Internet. Dopo una modifica al sito, riapri la pagina online per aggiornare la copia salvata. Il salvataggio non funziona aprendo `index.html` come file locale.

## Personalizza

Modifica `index.html` in un editor di testo o nell’editor GitHub. I contenuti del viaggio sono nel markup HTML: cerca i titoli dei giorni, degli hotel o dei piatti. Le fotografie sono file locali con licenza libera: `img/nome.jpg` è la versione ingrandita, `img/thumb/nome.jpg` la miniatura. Per sostituirne una, cambia entrambi i file e aggiorna autore e licenza in `data-credit`, pagina originale in `data-source` e link alla licenza in `data-license`: compaiono nella foto ingrandita e vanno mantenuti. I voti delle specialità sono soggettivi; il filtro Must try considera punteggi da 9 in su. Modificare i voti richiede anche aggiornare i dati `foods` nello script.

## Privacy e verifiche

Il sito riprende la guida illustrata e il voucher; non contiene nomi dei viaggiatori, codici di prenotazione o numeri assicurativi. Contiene però date del viaggio, nomi degli hotel e orari di volo: prima di pubblicare, elimina queste informazioni se non vuoi renderle pubbliche. Il tag noindex suggerisce ai motori di ricerca di non indicizzare, ma **non** rende privato il sito. Il sito non è stato pubblicato su GitHub: devi caricarlo tu.

Contattare l’agenzia per verificare l’orario effettivo del transfer di ritorno: nel voucher è indicato alle 08:30 del 25 gennaio 2027, coincidente con il volo. Orari e itinerari sono suggerimenti, salvo le prenotazioni riportate nel voucher. Le fotografie mostrano esempi reali di luoghi e piatti, non locali consigliati. I link esterni richiedono Internet e possono cambiare.
