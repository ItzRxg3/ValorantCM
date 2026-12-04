# ValorantCM: guida per l'utente

[Pagina principale](../README.md) · Italiano

ValorantCM conserva le tue impostazioni di VALORANT sotto forma di config. Salvi le impostazioni di un account una volta sola, poi le applichi allo stesso account, le trasferisci sugli altri tuoi account o le condividi con gli amici come codice o file.

## Indice

- [Scarica](#scarica)
- [Prima di iniziare](#prima-di-iniziare)
- [Salva le tue impostazioni](#salva-le-tue-impostazioni)
- [Visualizza e modifica una config](#visualizza-e-modifica-una-config)
- [Applica una config](#applica-una-config)
- [Più account](#più-account)
- [Condividi e importa](#condividi-e-importa)
- [Backup](#backup)
- [Impostazioni dell'app](#impostazioni-dellapp)
- [Cosa contiene una config](#cosa-contiene-una-config)
- [Sicurezza](#sicurezza)
- [Problemi comuni](#problemi-comuni)
- [Esclusione di responsabilità](#esclusione-di-responsabilità)

## Scarica

1. Apri l'[ultima release](https://github.com/ItzRxg3/ValorantCM/releases/latest) e scarica `ValorantCM.exe`.
2. Avvialo. Non c'è un programma di installazione: l'app è un unico file e puoi tenerlo in qualsiasi cartella.

Funziona su Windows 10 e 11 (64 bit). Richiede WebView2 Runtime, già presente in Windows 11 e in un Windows 10 aggiornato.

Per essere sicuro che il file sia quello ufficiale, confronta il suo hash SHA-256 con quello nelle note di rilascio e in `SHA256SUMS.txt`:

```powershell
(Get-FileHash .\ValorantCM.exe -Algorithm SHA256).Hash.ToLower()
```

L'app può eseguire lo stesso controllo da sola: **Info** → **Verifica con la release su GitHub**.

## Prima di iniziare

- **Riot Client** deve essere aperto e con l'accesso effettuato. La scheda in alto nella barra laterale mostra l'account connesso e se Riot Client è collegato.
- **VALORANT** deve essere chiuso mentre le impostazioni vengono modificate: il gioco riscrive le proprie impostazioni quando esce. Riot Client può restare aperto.
- Un account compare nell'app dopo aver avviato VALORANT almeno una volta su questo PC.

## Salva le tue impostazioni

![Salvare le impostazioni come config](screenshots/it/save.webp)

1. Apri **Config** e premi **Salva impostazioni attuali**.
2. Dai un nome alla config, oppure lascia vuoto il campo per chiamarla come l'account e la data.
3. Sotto **Cosa salvare**, deseleziona le categorie che non vuoi nella config.
4. Premi **Salva config**.

Puoi salvare anche le impostazioni di qualsiasi altro account su questo PC: **Account** → **Salva come config**. Per l'account connesso l'istantanea arriva dal cloud di Riot, per gli altri dalla copia delle loro impostazioni su questo PC (com'erano nella loro ultima sessione qui).

## Visualizza e modifica una config

![Una config nella scheda Mirino](screenshots/it/config.webp)

Una config si apre nelle stesse schede delle impostazioni del gioco: **Generali**, **Comandi**, **Mirino**, **Video** e **Audio**, con valori leggibili al posto dei numeri grezzi. Un valore diverso da quello predefinito del gioco ha accanto un'icona di ripristino: **Torna al valore predefinito del gioco**.

- I chip sotto **In questa config:** mostrano quali categorie include la config. Deseleziona una categoria per lasciare intatte quelle impostazioni quando la config viene applicata.
- Cambia un valore qualsiasi e la config passa in modalità di modifica. In basso premi **Salva modifiche**, **Salva come copia** o **Annulla modifiche**.
- **Mirino**: ogni profilo di mirino con anteprima dal vivo. **Duplica** copia un profilo, **Elimina profilo** lo rimuove, **Imposta come mirino selezionato** sceglie quello che mostra il gioco. **Usa opzioni avanzate** apre i mirini per la mira e quelli da cecchino, come nel gioco.

![La scheda Comandi](screenshots/it/controls.webp)

- **Comandi**: sensibilità e tutti i tasti, compresi quelli dei singoli agenti. Clicca su un tasto e premi quello nuovo (va bene anche un pulsante del mouse o uno scatto della rotellina). Il clic destro su un tasto lo scollega, e Esc annulla.

## Applica una config

![La finestra di applicazione](screenshots/it/apply.webp)

1. Apri la config e premi **Applica**.
2. La finestra elenca le categorie con il numero di valori che ognuna cambierebbe. **già uguale** significa che non c'è nulla da cambiare.
3. Premi il numero accanto a una categoria per vedere ogni valore come «adesso → dopo» e deseleziona quelli che vuoi lasciare come sono.
4. Per i mirini puoi scegliere **Sostituisci i miei mirini** oppure aggiungerli ai tuoi (**Aggiungi ai miei**, poi spunta i profili da aggiungere).
5. Premi **Applica**.

Prima viene fatto un backup delle tue impostazioni attuali. Se il risultato non ti piace, premi **Annulla** nel messaggio che compare, oppure ripristina il backup dalla scheda **Backup**. Vedrai le modifiche al prossimo avvio di VALORANT.

Da sapere:

- **Schermo** (risoluzione e modalità finestra) dipende dal monitor, quindi parte deselezionato quando la config proviene da un altro account.
- **Grafica** e **Schermo** sono salvati su questo PC, non nel cloud di Riot. Se questo PC non ha ancora i file dell'account, avvia VALORANT con quell'account una volta.
- Le **Parole silenziate** sono personali. Si trovano sotto **Interfaccia e gioco** e vengono trasferite solo se le selezioni.

## Più account

![Account su questo PC](screenshots/it/accounts.webp)

**Account** elenca ogni account che ha giocato a VALORANT su questo PC, con il suo mirino e la sua sensibilità.

Riot permette di modificare le impostazioni nel cloud solo dell'account connesso in Riot Client. Per mettere una config su più account insieme, aprila e premi **Su account…**, scegli gli account e cosa trasferire, poi premi **Sincronizza**:

- l'account connesso riceve tutto subito;
- gli altri account ricevono subito grafica e schermo, mentre il resto aspetta in coda. Quando accedi a uno di questi account in Riot Client, l'app (deve essere aperta) applica la config da sola.

Una nuova sincronizzazione per un account sostituisce quella che lo aspetta. Una sincronizzazione in coda si può annullare nella pagina **Account**.

L'icona del cestino accanto a un account lo rimuove da questo PC: l'app fa un backup dei suoi file delle impostazioni ed elimina la sua cartella delle impostazioni di VALORANT. Le impostazioni conservate da Riot (mirino, tasti, sensibilità e la maggior parte delle impostazioni di gioco) restano come sono.

## Condividi e importa

**Condividi**, nella pagina di una config, crea una copia per altre persone:

- scegli le categorie da includere;
- **Copia codice** mette negli appunti un codice `VCM1-…`, **Salva file…** salva un file `.vcm`.

I dati personali non finiscono mai dentro: dispositivi audio, accordi accettati, ID dei monitor e il tuo Riot ID. Le parole silenziate ci sono solo se le selezioni.

Per aggiungere la config di qualcun altro, premi **Importa** nella pagina **Config** e incolla il codice, oppure scegli il file `.vcm` (puoi anche trascinare il file nella finestra). Una config importata va nella tua libreria e non cambia nulla finché non la applichi. L'app ne conserva solo le impostazioni note, ciascuna nella propria categoria.

## Backup

L'app crea un backup prima di ogni applicazione, sincronizzazione e ripristino, e conserva gli ultimi 50 per ogni account. Un backup contiene le impostazioni dell'account nel cloud e i suoi file della grafica.

**Ripristina** riporta le impostazioni dell'account allo stato del backup. Serve che quell'account sia connesso in Riot Client e che VALORANT sia chiuso. Prima viene salvato un backup dello stato attuale, quindi anche un ripristino si può annullare. **Apri cartella** mostra i file dei backup.

## Impostazioni dell'app

![Impostazioni](screenshots/it/settings.webp)

- **Lingua**: 26 lingue, oppure la lingua di Windows.
- **Tema**: otto temi, oppure **Sistema** per seguire la modalità chiara o scura di Windows.
- **Animazioni**: complete o ridotte. Quelle ridotte si attivano da sole quando in Windows «Mostra animazioni» è disattivato.
- **Apri cartella dati**: config e backup si trovano in `%APPDATA%\ValorantCM`.

**Info** mostra la versione e lo SHA-256 del file in esecuzione, e lo verifica con la release su GitHub.

## Cosa contiene una config

| Categoria | Cosa copre | Dove è salvato |
| --- | --- | --- |
| Mirini | ogni profilo di mirino e quello selezionato | cloud di Riot |
| Mouse | sensibilità | cloud di Riot |
| Tasti | tasti, compresi quelli dei singoli agenti | cloud di Riot |
| Audio | volume, chat vocale, microfono | cloud di Riot |
| Interfaccia e gioco | minimappa, statistiche sulle prestazioni, altre impostazioni | cloud di Riot |
| Grafica | qualità, limiti FPS, Reflex | questo PC |
| Schermo | risoluzione e modalità finestra | questo PC |

Non vengono mai trasferiti: i dispositivi audio, gli accordi accettati, la scelta del monitor e il tuo Riot ID. Alcune opzioni appartengono al tuo account Riot e non alle impostazioni del gioco (per esempio nascondere il tuo Riot ID), quindi non fanno parte di una config nemmeno loro.

## Sicurezza

- ValorantCM non tocca mai il processo del gioco né Riot Vanguard: nessun handle di processo, nessuna lettura della memoria, nessuna iniezione, nessun driver, nessun input simulato. Per sapere se il gioco è in esecuzione legge solo l'elenco dei nomi dei processi.
- Le impostazioni vengono lette e scritte come fa il gioco: tramite la connessione locale di Riot Client e il servizio impostazioni di Riot, e tramite i file di configurazione del gioco in `%LOCALAPPDATA%\VALORANT\Saved\Config`.
- Non viene inviato nulla da nessuna parte, tranne ai servizi di Riot.
- Il servizio impostazioni non è un'API pubblica ufficiale. Riot può cambiarlo in qualsiasi momento e usi l'app a tuo rischio.

## Problemi comuni

- **«Serve il Riot Client aperto e con accesso effettuato»**: avvia Riot Client e accedi.
- **«Chiudi VALORANT per applicare»**: esci dal gioco. Riot Client può restare aperto.
- **«nessun file su questo PC»** accanto a Grafica o Schermo: questo account non ha ancora giocato su questo PC. Avvia VALORANT con quell'account una volta.
- **L'account non è nell'elenco**: avvia VALORANT con quell'account una volta, poi premi **Aggiorna** nella pagina **Account**.
- **Qualcosa è andato storto dopo un'applicazione**: premi **Annulla** oppure ripristina il backup dalla scheda **Backup**.

## Esclusione di responsabilità

ValorantCM è uno strumento gratuito e non ufficiale, fornito «così com'è», senza alcuna garanzia. Lo usi a tuo rischio.

ValorantCM isn't endorsed by Riot Games and doesn't reflect the views or opinions of Riot Games or anyone officially involved in producing or managing Riot Games properties. Riot Games and all associated properties are trademarks or registered trademarks of Riot Games, Inc.
