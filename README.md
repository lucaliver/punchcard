# Punchcard

Deckbuilder roguelike **in tempo reale a nastro trasportatore**, per browser mobile in verticale.
**Un'avventura fantasy trattata come un lavoro in fabbrica**, con satira sociale.

> Panoramica del gioco, senza numeri né elenchi di contenuti (vivono nei dati del codice e cambiano a ogni patch).
> La parte tecnica è in [CLAUDE.md](CLAUDE.md).

**Avvio rapido:** `npm install`, poi `npm run dev` (apribile anche dal telefono sulla stessa Wi-Fi).

---

## 1. Il gioco in breve

Scegli un eroe, timbra il cartellino e scendi piano per piano. Ogni scontro è **in tempo reale**: le carte del mazzo
scorrono su un nastro e vanno giocate prima che cadano nel buio. Il mana si ricarica col tempo, il nemico telegrafa le
mosse. Tra uno scontro e l'altro migliori il mazzo.

### Ambientazione e tono

- **L'avventura è un lavoro.** Una run è una **giornata lavorativa**, ogni atto un **turno** (mattino, pomeriggio, notte):
  il tono passa dal comico al dark.
- **Satira sociale** che colpisce il sistema (dirigenti, burocrazia) e i colleghi (il tossico, la spia, il boomer).
- **Fantasy mischiato:** golem, automi e steampunk convivono con goblin, scheletri e rospi.
- **Eroi fantasy**, con appena un tocco di mansione.
- **Nomi da ufficio** per carte, nemici, mosse e maledizioni; stati e parole chiave restano nomi di gioco (Poison, Block…).
  Testi in inglese, pronti per altre lingue.

### Le idee chiave

- **Un nastro a cadenza fissa:** le carte arrivano a ritmo costante, giocare veloce non fa pescare di più.
- **Mana a cristalli:** si parte con poco mana e si cresce durante lo scontro.
- **Nemici sempre telegrafati:** un attacco base lento e pesante più una mossa speciale periodica.
- **Ricompensa = sempre uno scambio:** il mazzo ha dimensione fissa.
- **Sleeve:** pochi slot per tenere carte da parte.

---

## 2. Regole

### Combattimento

- **Clock in:** lo scontro parte solo quando lo avvii. Prima e durante puoi **tenere premuto** qualsiasi cosa per leggerla.
- **Nastro:** tocca una carta per giocarla, trascinala nella sleeve per tenerla. Una carta che cade dal fondo finisce negli
  scarti; finito il mazzo, gli scarti si rimescolano.
- **Mana:** si ricarica col tempo. Il massimo parte basso e cresce con le carte **cristallo**.
- **Nemici:** un attacco base e, a intervalli, una mossa speciale. La **barra minaccia** mostra la mossa in carica.
- **Difesa:** il **Blocco** assorbe i danni ma svanisce col tempo, quindi va giocato poco prima del colpo.
- **Abilità dell'eroe:** una mossa potente a mana alto, usabile una sola volta per atto (si ricarica al turno successivo).
- **Regole dei nemici:** passive e maledizioni cambiano il modo di giocare (carte bloccate, nastro rallentato o ruotato…).
- **Faccende a mano:** certe mosse nemiche chiedono di fare qualcosa subito (preparare un caffè alla macchinetta, seguire
  il gioco delle tre carte…). Se ci riesci in tempo la mossa salta e il nemico resta stordito; se sbagli, paghi.
- **Supplica:** la prima volta che una run sta per finire puoi implorare di restare, una sola volta per run.
- **Stati e parole chiave** si leggono tenendoli premuti. Il manuale (*How to play*, *Handbook*) spiega come leggere una carta.

### La run

- **Atti:** ogni atto è una mappa a **due percorsi** disegnata come pianta d'ufficio, che si ricongiungono nel **boss**.
  Battuto il boss, ci si cura e si passa al turno successivo. Tre atti: il turno del mattino, quello del pomeriggio e il
  **turno di notte**, con l'orologio che arriva fino all'alba e il consiglio di amministrazione (o l'Algoritmo) come boss finale.
  Ogni turno ha due boss possibili: chi ti aspetta in fondo cambia da una run all'altra.
- **Weekend (atto bonus):** un eroe che ha già vinto una giornata intera, ai piedi dell'ultimo boss può timbrare e
  andare a casa oppure fare anche il weekend, dal sabato mattina alla domenica sera. Lavoretti di casa e di quartiere
  (la spesa alla cassa automatica, il vicino col soffiafoglie, il barbecue, il DJ del matrimonio), ognuno nel suo posto,
  élite di famiglia e di condominio, cancellerie e stanze tutte sue (il **pranzo della domenica** e la **tabaccheria** coi
  gratta e vinci) e il boss finale del gioco: il **Lunedì**, una sveglia in tre fasi. La prima volta la mappa è disegnata a mano.
- **Stanze:** lavori (scontri), élite (ispezioni), **sala pausa** (cura o potenziamento), **promozioni** (vantaggi permanenti
  per una carta), **sala fotocopie** (distruggi o duplica una carta), **sartoria** (una cancelleria che
  aggiunge uno slot manica, oppure più vita massima), **oggetti smarriti** (scegli una tra tre cancellerie),
  **distributore automatico** (una carta rara o epica a caso, pagata in vita), **formazione incrociata** (scegli una tra quattro
  carte delle altre classi, due per classe), **ristrutturazione** (una volta a run: fino a due carte diventano altre carte della
  stessa rarità, a caso o, pagando vita, a tua scelta), **lotteria aziendale** (gira la ruota: quello che esce, un potenziamento o un
  vantaggio o uno svantaggio permanente, tocca a tre carte del mazzo a tua scelta). Le **cancellerie** (stationery) sono oggetti con un effetto permanente per la run.
- **Ricompensa:** scegli una carta e **scambiala** con una del mazzo, oppure **salta** per un po' di vita massima. Élite e boss
  danno carte più rare.
- **Paga:** ogni scontro vinto paga, di più se in fretta. È il punteggio della run, mostrato nella busta paga finale.
- **Salvataggio** a ogni piano. Dalla pausa: *Main menu* (la run resta) o *Call in sick* (abbandona).
- **Prima run guidata:** mappa e nemici fissi, con un tour del primo scontro. Anche la prima volta che raggiungi un atto la
  sua mappa è fissa.
- **Scala di carriera:** ogni eroe ha una carriera a gradini, con vantaggi e doveri suoi. Ogni giornata intera vinta al tuo grado massimo ti promuove al successivo: ogni grado porta un vantaggio e un dovere, si sommano a quelli dei gradi sotto, e puoi sempre rigiocare un grado più basso. La targhetta nella selezione eroe mostra il grado e apre l'intera scala; la promozione si festeggia lì.
- **Storico:** le ultime run restano nell'Handbook, con busta paga, cancellerie e mazzo finale.

---

## 3. Eroi

| | Guerriero | Mago | Negromante | Ladro |
| --- | --- | --- | --- | --- |
| Mestiere | Ha perso un braccio all'ora di punta | Il tecnico I.T. che sa la tua password | Leader di un culto sindacale | Il precario che ti ha preso la spillatrice |
| Archetipo | Blocco e attacchi pesanti | Catene di attacchi, gelo, fuoco | Veleno | Carte che cadono dal nastro, sconti nella sleeve |
| Sblocco | Subito | Finisci una run col Guerriero | Arriva al boss dell'Atto 1 | Batti il boss di ogni atto con gli altri eroi |

Ognuno ha una passiva, un'abilità a mana e un numero diverso di slot sleeve. I mazzi iniziali hanno solo carte base e
cristalli; il resto arriva come ricompensa.

### Archetipi per classe

Ogni classe si gioca in più modi: i mazzi si costruiscono attorno a uno o due di questi filoni (le carte neutrali
completano il resto).

- **Guerriero**
  - *Fortezza*: il Blocco diventa danno, e le difese durano più a lungo.
  - *Forza e colpi multipli*: accumulare Forza e darle tanti colpi su cui agire.
  - *Vulnerabile*: rendere il bersaglio fragile e colpirlo mentre lo è.
  - *Dolore e spine*: farsi male o farsi colpire per rendere indietro.
  - *Crescita lenta*: carte che migliorano durante lo scontro, e catene di carte che pagano alla fine.
- **Mago**
  - *Fuoco e gelo*: bruciatura e raffreddamento, con combo tra i due stati.
  - *Multitasking*: catene di attacchi veloci che si potenziano a vicenda.
  - *Ritmo del nastro*: accelerare il nastro e premiare chi gioca in fretta.
  - *Schivata*: evitare i colpi per periodi brevi e trarne vantaggio.
  - *Mana e sleeve*: motore di mana e carte tenute da parte da giocare tutte insieme.
- **Negromante**
  - *Veleno*: danno nel tempo, da accumulare, moltiplicare e sfruttare con le altre carte.
  - *Debolezza e controllo*: indebolire il nemico e usare quella finestra.
  - *Vita come risorsa*: spendere o rubare punti vita, tra cura e rischio.
  - *Cimitero*: carte esaurite che si contano, si recuperano e si rigiocano.
  - *Maledizioni e collaboratori temporanei*: carte ingiocabili che pagano solo quando cadono dal nastro.
- **Ladro**
  - *Sleeve*: tenere carte da parte, ridurne il costo e giocarle in blocco.
  - *Cadute*: far cadere le carte dal nastro di proposito e trarne vantaggio.
  - *Furti*: carte rubate agli altri eroi e mosse rubate ai nemici.
  - *Varietà*: premiare il giocare carte diverse tra loro.
  - *Mana oltre il massimo*: accumulare mana oltre il limite e spenderlo in un colpo.

## 4. Contenuti

- **Carte:** un set per eroe, **neutrali** per tutti, **maledizioni** date dai nemici (durano lo scontro). Cinque rarità; ogni
  carta ha una versione potenziata. Alcune cambiano mentre viaggiano sul nastro, altre vivono nella sleeve, altre ancora
  chiedono un gesto (trascinare, tenere premuto).
- **Nemici:** normali, élite e boss per atto, ognuno con una trovata (passiva, maledizione o meccanica del nastro).
  La difficoltà cresce scendendo di piano.
- **Handbook:** carte e nemici si scoprono giocando; contiene anche i record di carriera, con la tua **nemesi** (il nemico
  che ti ha licenziato più volte). Il cedolino di una run persa riporta il motivo dell'uscita: chi ti ha fatto fuori.

### Nota di bilanciamento

In generale **le cure e gli stordimenti sono di base molto forti**: per questo sono sempre limitati o controbilanciati nelle
carte (un costo alto, un prezzo in vita o in tempo, un effetto che si paga altrove, pochi usi per scontro). Nuove carte
con cura o stordimento vanno pensate con un freno incluso.

---

## 5. Interfaccia

- **Avvio:** contratto di assunzione da firmare tenendo premuto; poi un manifesto di propaganda con il boss e il
  cartellino da timbrare (*New run* o *Back to work*).
- **Mappa:** la pianta dell'ufficio con nebbia sulle stanze lontane; le stanze in vista mostrano la sagoma di ciò che le aspetta e il cartellino dell'eroe, come una pedina, cammina fino a quella scelta; il boss è un orologio che segna l'ora del turno.
- **Scontro:** si entra da una doppia porta d'ufficio; tutto ciò che serve (nemico, minaccia, vita, nastro, mana, sleeve)
  sta in una colonna sola, senza distogliere lo sguardo dalle carte.
- **Fine run:** busta paga stampata, timbrata *Paid* o *Void*, condivisibile; se sblocca un eroe, un biglietto lo presenta.
- **Impostazioni:** volumi, riduci animazioni, vibrazione, lingua (inglese, italiano, spagnolo, cinese).
- **Desktop:** sopra una certa larghezza la colonna diventa un poster; si gioca anche con la tastiera e il tasto destro ispeziona.

## 6. Direzione artistica e audio

- **Riso pop + pixel, un po' dark:** notte viola retinata; carte e bottoni come stampe su carta con ombre nette.
  Quattro inchiostri (rosa fluo, blu, giallo, scuro) più le sovrastampe.
- **Temi principali:** fabbrica/lavoro/ufficio.
- **Pixel art** generata all'avvio da disegni vettoriali. Animazioni a scatti (tranne le finestre).
- **Colori delle carte:** banda del nome = classe; illustrazione = categoria; gemma = rarità.
- **Font:** Silkscreen per i titoli, Jersey 10 per interfaccia e numeri, Chakra Petch per i testi lunghi.
- **Musica chiptune procedurale** (per ogni turno una traccia di mappa, una di scontro, una per gli élite e una per il
  boss, più pausa, vittoria e sconfitta) ed effetti sintetizzati.
- **Si installa come un'app** (aggiungi alla schermata Home) e, dopo la prima apertura, **si gioca anche offline**.
