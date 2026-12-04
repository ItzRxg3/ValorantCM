# ValorantCM: handleiding

[Hoofdpagina](../README.md) · Nederlands

ValorantCM bewaart je VALORANT-instellingen als configs. Je slaat de instellingen van een account één keer op en past ze later toe op hetzelfde account, zet ze over naar je andere accounts of deelt ze met vrienden als code of als bestand.

## Inhoud

- [Downloaden](#downloaden)
- [Voordat je begint](#voordat-je-begint)
- [Je instellingen opslaan](#je-instellingen-opslaan)
- [Een config bekijken en bewerken](#een-config-bekijken-en-bewerken)
- [Een config toepassen](#een-config-toepassen)
- [Meerdere accounts](#meerdere-accounts)
- [Delen en importeren](#delen-en-importeren)
- [Back-ups](#back-ups)
- [App-instellingen](#app-instellingen)
- [Wat een config bevat](#wat-een-config-bevat)
- [Veiligheid](#veiligheid)
- [Veelvoorkomende problemen](#veelvoorkomende-problemen)
- [Disclaimer](#disclaimer)

## Downloaden

1. Open de [nieuwste release](https://github.com/ItzRxg3/ValorantCM/releases/latest) en download `ValorantCM.exe`.
2. Start het bestand. Er is geen installatieprogramma: de app is één bestand en je kunt het in elke map bewaren.

Het werkt op Windows 10 en 11 (64-bits). Het heeft de WebView2 Runtime nodig, die Windows 11 en een up-to-date Windows 10 al hebben.

Om zeker te weten dat het bestand het officiële is, vergelijk je de SHA-256-hash ervan met de hash in de releasenotities en in `SHA256SUMS.txt`:

```powershell
(Get-FileHash .\ValorantCM.exe -Algorithm SHA256).Hash.ToLower()
```

De app kan dezelfde controle zelf uitvoeren: **Over** → **Controleren met de GitHub-release**.

## Voordat je begint

- **Riot Client** moet actief zijn en je moet ingelogd zijn. De kaart bovenaan de zijbalk toont het ingelogde account en of Riot Client verbonden is.
- **VALORANT** moet gesloten zijn terwijl instellingen worden gewijzigd: de game schrijft bij het afsluiten haar eigen instellingen terug. Riot Client mag open blijven.
- Een account verschijnt in de app nadat het VALORANT minstens één keer op deze pc heeft gestart.

## Je instellingen opslaan

![Instellingen opslaan als config](screenshots/nl/save.webp)

1. Open **Configs** en klik op **Huidige instellingen opslaan**.
2. Geef de config een naam, of laat het veld leeg om hem naar het account en de datum te vernoemen.
3. Schakel onder **Wat opslaan** de categorieën uit die je niet in de config wilt.
4. Klik op **Config opslaan**.

Je kunt ook de instellingen van elk ander account op deze pc opslaan: **Accounts** → **Opslaan als config**. Voor het ingelogde account komt de momentopname uit de cloud van Riot, voor de andere accounts uit de kopie van hun instellingen op deze pc (zoals na hun laatste sessie hier).

## Een config bekijken en bewerken

![Een config op het tabblad Richtkruis](screenshots/nl/config.webp)

Een config opent in dezelfde tabbladen als de instellingen van de game: **Algemeen**, **Besturing**, **Richtkruis**, **Video** en **Audio**, met leesbare waarden in plaats van kale getallen. Een waarde die afwijkt van de standaard van de game heeft ernaast een resetpictogram: **Terug naar de standaard van het spel**.

- De chips onder **In deze config:** laten zien welke categorieën de config bevat. Schakel er een uit om die instellingen met rust te laten wanneer de config wordt toegepast.
- Wijzig een waarde en de config gaat naar de bewerkmodus. Klik onderaan op **Wijzigingen opslaan**, **Opslaan als kopie** of **Verwerpen**.
- **Richtkruis**: elk richtkruisprofiel met een live voorbeeld. **Dupliceren** kopieert een profiel, **Profiel verwijderen** verwijdert het, **Instellen als geselecteerd richtkruis** kiest het richtkruis dat de game toont. **Geavanceerde opties gebruiken** opent de richtkruizen voor het richten door het vizier en de sniper, zoals in de game.

![Het tabblad Besturing](screenshots/nl/controls.webp)

- **Besturing**: gevoeligheid en alle toetsbindingen, inclusief bindingen voor afzonderlijke agents. Klik op een toets en druk op de nieuwe (een muisknop of een stap van het wiel werkt ook). Klik met de rechtermuisknop op een toets om de binding te wissen, en Esc annuleert.

## Een config toepassen

![Het dialoogvenster voor toepassen](screenshots/nl/apply.webp)

1. Open de config en klik op **Toepassen**.
2. Het venster toont de categorieën met het aantal waarden dat elke categorie zou wijzigen. **al hetzelfde** betekent dat er niets te wijzigen is.
3. Klik op het getal naast een categorie om elke waarde te zien als ‘nu → daarna’, en schakel de waarden uit die je zo wilt laten.
4. Richtkruizen kunnen je huidige richtkruizen vervangen (**Mijn richtkruizen vervangen**) of aan de jouwe worden toegevoegd (**Toevoegen aan de mijne**, vink daarna de profielen aan die je wilt toevoegen).
5. Klik op **Toepassen**.

Eerst wordt een back-up van je huidige instellingen gemaakt. Bevalt het resultaat niet, klik dan op **Ongedaan maken** in het bericht dat verschijnt, of herstel de back-up op het tabblad **Back-ups**. Je ziet de wijzigingen de volgende keer dat je VALORANT start.

Goed om te weten:

- **Beeldscherm** (resolutie en venstermodus) hangt af van de monitor, dus staat het standaard uit wanneer de config van een ander account komt.
- **Beeldkwaliteit** en **Beeldscherm** worden op deze pc bewaard, niet in de cloud van Riot. Heeft deze pc nog geen bestanden voor het account, start dan één keer VALORANT ermee.
- **Gedempte woorden** zijn persoonlijk. Ze staan onder **Interface en spel** en gaan alleen mee als je ze aanvinkt.

## Meerdere accounts

![Accounts op deze pc](screenshots/nl/accounts.webp)

**Accounts** toont elk account dat VALORANT op deze pc heeft gespeeld, met het richtkruis en de gevoeligheid ervan.

Riot staat alleen toe dat de cloudinstellingen worden gewijzigd van het account dat in Riot Client is ingelogd. Om een config op meerdere accounts tegelijk te zetten, open je hem en klik je op **Op accounts…**, kies je de accounts en **Wat overzetten**, en klik je op **Synchroniseren**:

- het ingelogde account krijgt direct alles;
- de andere accounts krijgen direct beeldkwaliteit en beeldscherm, en de rest wacht in een wachtrij. Wanneer je in Riot Client op zo'n account inlogt, past de app (die moet dan wel draaien) de config zelf toe.

Een nieuwe synchronisatie voor een account vervangt de synchronisatie die erop wacht. Een synchronisatie in de wachtrij kun je annuleren op de pagina **Accounts**.

Het prullenbakpictogram naast een account verwijdert het van deze pc: de app maakt een back-up van de instellingenbestanden en verwijdert de VALORANT-instellingenmap van het account. De instellingen die bij Riot staan (richtkruis, toetsbindingen, gevoeligheid en de meeste spelinstellingen) blijven zoals ze zijn.

## Delen en importeren

**Delen** op de pagina van een config maakt een kopie voor anderen:

- kies de categorieën die je wilt opnemen;
- **Code kopiëren** zet een `VCM1-…`-code op het klembord, **Bestand opslaan…** slaat een `.vcm`-bestand op.

Persoonlijke gegevens gaan er nooit in: audioapparaten, geaccepteerde overeenkomsten, monitor-ID's en je Riot ID. Gedempte woorden gaan er alleen in als je ze aanvinkt.

Om de config van iemand anders toe te voegen, klik je op **Importeren** op de pagina **Configs** en plak je de code, of kies je het `.vcm`-bestand (je kunt het bestand ook in het venster slepen). Een geïmporteerde config komt in je bibliotheek en er verandert niets totdat je hem toepast. De app houdt alleen de bekende instellingen eruit over, elk in zijn eigen categorie.

## Back-ups

De app maakt een back-up vóór elke toepassing, synchronisatie en herstelactie, en bewaart de laatste 50 per account. Een back-up bevat de cloudinstellingen van het account en de bestanden voor de beeldkwaliteit.

**Herstellen** zet de instellingen van het account terug naar de staat in de back-up. Daarvoor moet dat account zijn ingelogd in Riot Client en VALORANT zijn gesloten. Eerst wordt een back-up van de huidige staat gemaakt, dus ook een herstelactie kun je ongedaan maken. **Map openen** toont de back-upbestanden.

## App-instellingen

![Instellingen](screenshots/nl/settings.webp)

- **Taal**: 26 talen, of de taal van Windows.
- **Thema**: acht thema's, of **Systeem** om de lichte of donkere modus van Windows te volgen.
- **Animaties**: volledig of beperkt. Beperkt wordt automatisch gebruikt wanneer de Windows-instelling ‘Animaties weergeven’ uit staat.
- **Gegevensmap openen**: configs en back-ups staan in `%APPDATA%\ValorantCM`.

**Over** toont de versie en de SHA-256 van het draaiende bestand, en vergelijkt die met de GitHub-release.

## Wat een config bevat

| Categorie | Wat het omvat | Opgeslagen |
| --- | --- | --- |
| Richtkruizen | elk richtkruisprofiel en het geselecteerde | cloud van Riot |
| Muis | gevoeligheid | cloud van Riot |
| Toetsen | toetsen, inclusief bindingen voor afzonderlijke agents | cloud van Riot |
| Audio | volume, voicechat, microfoon | cloud van Riot |
| Interface en spel | minimap, prestatiestatistieken, overige instellingen | cloud van Riot |
| Beeldkwaliteit | kwaliteit, FPS-limieten, Reflex | deze pc |
| Beeldscherm | resolutie en venstermodus | deze pc |

Wordt nooit overgezet: audioapparaten, geaccepteerde overeenkomsten, de monitorkeuze en je Riot ID. Een paar opties horen bij je Riot-account en niet bij de instellingen van de game (bijvoorbeeld het verbergen van je Riot ID), dus ook die zitten niet in een config.

## Veiligheid

- ValorantCM raakt het proces van de game en Riot Vanguard nooit aan: geen process handles, geen geheugen lezen, geen injectie, geen drivers, geen gesimuleerde invoer. Om te zien of de game draait, leest het alleen de lijst met procesnamen.
- Instellingen worden gelezen en geschreven zoals de game het doet: via de lokale verbinding van Riot Client en de instellingenservice van Riot, en via de configbestanden van de game in `%LOCALAPPDATA%\VALORANT\Saved\Config`.
- Er wordt nergens iets naartoe gestuurd behalve naar de eigen services van Riot.
- De instellingenservice is geen officiële openbare API. Riot kan hem op elk moment wijzigen, en je gebruikt de app op eigen risico.

## Veelvoorkomende problemen

- **“Vereist een actieve Riot Client met een ingelogd account”**: start Riot Client en log in.
- **“Sluit VALORANT om toe te passen”**: sluit de game af. Riot Client mag open blijven.
- **“geen bestanden op deze pc”** naast Beeldkwaliteit of Beeldscherm: dit account heeft nog niet op deze pc gespeeld. Start één keer VALORANT ermee.
- **Het account staat niet in de lijst**: start één keer VALORANT ermee en klik dan op **Vernieuwen** op de pagina **Accounts**.
- **Er ging iets mis na het toepassen**: klik op **Ongedaan maken**, of herstel de back-up op het tabblad **Back-ups**.

## Disclaimer

ValorantCM is een gratis, onofficiële tool die wordt geleverd “zoals hij is”, zonder enige garantie. Je gebruikt hem op eigen risico.

ValorantCM isn't endorsed by Riot Games and doesn't reflect the views or opinions of Riot Games or anyone officially involved in producing or managing Riot Games properties. Riot Games and all associated properties are trademarks or registered trademarks of Riot Games, Inc.
