# ValorantCM: användarguide

[Huvudsida](../README.md) · Svenska

ValorantCM sparar dina VALORANT-inställningar som konfigar. Du sparar ett kontos inställningar en gång och tillämpar dem sedan på samma konto, flyttar dem till dina andra konton eller delar dem med kompisar som en kod eller en fil.

## Innehåll

- [Ladda ner](#ladda-ner)
- [Innan du börjar](#innan-du-börjar)
- [Spara dina inställningar](#spara-dina-inställningar)
- [Visa och redigera en konfig](#visa-och-redigera-en-konfig)
- [Tillämpa en konfig](#tillämpa-en-konfig)
- [Flera konton](#flera-konton)
- [Dela och importera](#dela-och-importera)
- [Säkerhetskopior](#säkerhetskopior)
- [Appinställningar](#appinställningar)
- [Vad en konfig innehåller](#vad-en-konfig-innehåller)
- [Säkerhet](#säkerhet)
- [Vanliga problem](#vanliga-problem)
- [Ansvarsfriskrivning](#ansvarsfriskrivning)

## Ladda ner

1. Öppna [den senaste releasen](https://github.com/ItzRxg3/ValorantCM/releases/latest) och ladda ner `ValorantCM.exe`.
2. Kör filen. Det finns inget installationsprogram: appen är en enda fil och du kan ha den i vilken mapp som helst.

Den körs på Windows 10 och 11 (64-bitars). Den behöver WebView2 Runtime, som Windows 11 och en uppdaterad Windows 10 redan har.

För att vara säker på att filen är den officiella jämför du dess SHA-256-hash med hashen i release-anteckningarna och i `SHA256SUMS.txt`:

```powershell
(Get-FileHash .\ValorantCM.exe -Algorithm SHA256).Hash.ToLower()
```

Appen kan göra samma kontroll själv: **Om** → **Jämför med releasen på GitHub**.

## Innan du börjar

- **Riot Client** måste köras och vara inloggad. Kortet högst upp i sidofältet visar det inloggade kontot och om Riot Client är ansluten.
- **VALORANT** måste vara stängt medan inställningar ändras: spelet skriver tillbaka sina egna inställningar när det avslutas. Riot Client kan vara öppet.
- Ett konto dyker upp i appen när det har startat VALORANT på den här datorn minst en gång.

## Spara dina inställningar

![Spara inställningar som en konfig](screenshots/sv/save.webp)

1. Öppna **Konfigar** och tryck på **Spara nuvarande inställningar**.
2. Ge konfigen ett namn, eller lämna fältet tomt så får den namn efter kontot och datumet.
3. Under **Vad som ska sparas** avmarkerar du de kategorier du inte vill ha med i konfigen.
4. Tryck på **Spara konfig**.

Du kan också spara inställningarna för vilket annat konto som helst på den här datorn: **Konton** → **Spara som konfig**. För det inloggade kontot kommer ögonblicksbilden från Riots moln, för de andra från den här datorns kopia av deras inställningar (som de var efter deras senaste session här).

## Visa och redigera en konfig

![En konfig på fliken Hårkors](screenshots/sv/config.webp)

En konfig öppnas i samma flikar som spelets inställningar: **Allmänt**, **Kontroller**, **Hårkors**, **Video** och **Ljud**, med läsbara värden i stället för råa siffror. Ett värde som skiljer sig från spelets standard har en återställningsikon bredvid sig: **Tillbaka till spelets standard**.

- Brickorna under **I den här konfigen:** visar vilka kategorier konfigen innehåller. Avmarkera en så rörs de inställningarna inte när konfigen tillämpas.
- Ändra ett värde så går konfigen över i redigeringsläge. Tryck längst ned på **Spara ändringar**, **Spara som kopia** eller **Ignorera**.
- **Hårkors**: varje hårkorsprofil med live-förhandsvisning. **Duplicera** kopierar en profil, **Ta bort profil** tar bort den, **Gör det här till det valda hårkorset** väljer det som spelet visar. **Använd avancerade alternativ** öppnar hårkorsen för sikte och prickskytt, som i spelet.

![Fliken Kontroller](screenshots/sv/controls.webp)

- **Kontroller**: känslighet och alla tangentbindningar, även bindningar för enskilda agenter. Klicka på en tangent och tryck den nya (en musknapp eller ett steg på hjulet fungerar också). Högerklicka på en tangent för att ta bort bindningen, och Esc avbryter.

## Tillämpa en konfig

![Dialogrutan för tillämpning](screenshots/sv/apply.webp)

1. Öppna konfigen och tryck på **Tillämpa**.
2. Dialogrutan listar kategorierna med antalet värden som var och en skulle ändra. **redan likadant** betyder att det inte finns något att ändra.
3. Tryck på siffran bredvid en kategori för att se varje värde som ”nu → efter” och avmarkera de du vill behålla som de är.
4. Hårkors kan antingen ersätta dina (**Ersätt mina hårkors**) eller läggas till bland dina (**Lägg till i mina**, bocka sedan för profilerna som ska läggas till).
5. Tryck på **Tillämpa**.

Dina nuvarande inställningar säkerhetskopieras först. Om du inte gillar resultatet trycker du på **Ångra** i meddelandet som visas, eller återställer säkerhetskopian på fliken **Säkerhetskopior**. Du ser ändringarna nästa gång du startar VALORANT.

Bra att veta:

- **Skärm** (upplösning och fönsterläge) beror på bildskärmen, så den är avmarkerad från början när konfigen kommer från ett annat konto.
- **Grafik** och **Skärm** lagras på den här datorn, inte i Riots moln. Om den här datorn inte har några filer för kontot än, starta VALORANT med det en gång.
- **Tystade ord** är personliga. De står under **Gränssnitt och spel** och följer bara med om du markerar dem.

## Flera konton

![Konton på den här datorn](screenshots/sv/accounts.webp)

**Konton** listar varje konto som har spelat VALORANT på den här datorn, med dess hårkors och känslighet.

Riot låter bara molninställningarna ändras för det konto som är inloggat i Riot Client. För att lägga en konfig på flera konton samtidigt öppnar du den och trycker på **Till konton…**, väljer konton och **Vad som ska överföras** och trycker sedan på **Synka**:

- det inloggade kontot får allt direkt;
- de andra kontona får grafik och skärm direkt, och resten väntar i en kö. När du loggar in på ett sådant konto i Riot Client tillämpar appen (den måste köra) konfigen själv.

En ny synkning för ett konto ersätter den som väntar på det. En synkning i kön kan avbrytas på sidan **Konton**.

Papperskorgsikonen bredvid ett konto tar bort det från den här datorn: appen säkerhetskopierar dess inställningsfiler och raderar dess VALORANT-inställningsmapp. Inställningarna som lagras hos Riot (hårkors, tangentbindningar, känslighet och de flesta spelinställningar) ändras inte.

## Dela och importera

**Dela** på en konfigs sida skapar en kopia åt andra:

- välj vilka kategorier som ska ingå;
- **Kopiera kod** lägger en `VCM1-…`-kod i Urklipp, **Spara fil…** sparar en `.vcm`-fil.

Personliga uppgifter kommer aldrig med: ljudenheter, godkända avtal, bildskärms-ID och ditt Riot ID. Tystade ord kommer bara med om du markerar dem.

För att lägga till någon annans konfig trycker du på **Importera** på sidan **Konfigar** och klistrar in koden, eller väljer `.vcm`-filen (du kan också dra filen till fönstret). En importerad konfig hamnar i ditt bibliotek och ingenting ändras förrän du tillämpar den. Appen behåller bara de kända inställningarna från den, var och en i sin egen kategori.

## Säkerhetskopior

Appen gör en säkerhetskopia före varje tillämpning, synkning och återställning och sparar de 50 senaste för varje konto. En säkerhetskopia innehåller kontots molninställningar och dess grafikfiler.

**Återställ** sätter tillbaka kontots inställningar till det tillstånd som finns i säkerhetskopian. Det kräver att kontot är inloggat i Riot Client och att VALORANT är stängt, och det säkerhetskopierar det nuvarande tillståndet först, så även en återställning kan ångras. **Öppna mapp** visar säkerhetskopiornas filer.

## Appinställningar

![Inställningar](screenshots/sv/settings.webp)

- **Språk**: 26 språk, eller Windows-språket.
- **Tema**: åtta teman, eller **System** som följer Windows ljusa eller mörka läge.
- **Animationer**: fulla eller reducerade. Reducerade används automatiskt när Windows-inställningen ”Visa animeringar” är avstängd.
- **Öppna datamappen**: konfigar och säkerhetskopior lagras i `%APPDATA%\ValorantCM`.

**Om** visar versionen och SHA-256 för filen som körs och jämför den med releasen på GitHub.

## Vad en konfig innehåller

| Kategori | Vad den omfattar | Lagras |
| --- | --- | --- |
| Hårkors | varje hårkorsprofil och det valda | Riots moln |
| Mus | känslighet | Riots moln |
| Tangentbindningar | tangenter, även bindningar för enskilda agenter | Riots moln |
| Ljud | volym, röstchatt, mikrofon | Riots moln |
| Gränssnitt och spel | minikarta, prestandastatistik, övriga inställningar | Riots moln |
| Grafik | kvalitet, FPS-gränser, Reflex | den här datorn |
| Skärm | upplösning och fönsterläge | den här datorn |

Överförs aldrig: ljudenheter, godkända avtal, valet av bildskärm och ditt Riot ID. Några alternativ hör till ditt Riot-konto snarare än till spelets inställningar (till exempel att dölja ditt Riot ID), så de ingår inte heller i en konfig.

## Säkerhet

- ValorantCM rör aldrig spelprocessen eller Riot Vanguard: inga processhandtag, ingen minnesläsning, ingen injektion, inga drivrutiner, ingen simulerad inmatning. För att se om spelet körs läser den bara listan över processnamn.
- Inställningarna läses och skrivs på samma sätt som spelet gör det: via Riot Clients lokala anslutning och Riots inställningstjänst, och via spelets konfigurationsfiler i `%LOCALAPPDATA%\VALORANT\Saved\Config`.
- Ingenting skickas någonstans utom till Riots egna tjänster.
- Inställningstjänsten är inte ett officiellt publikt API. Riot kan ändra den när som helst, och du använder appen på egen risk.

## Vanliga problem

- **”Kräver att Riot Client körs och är inloggad”**: starta Riot Client och logga in.
- **”Stäng VALORANT för att tillämpa”**: avsluta spelet. Riot Client kan vara öppet.
- **”inga filer på den här datorn”** bredvid Grafik eller Skärm: det här kontot har inte spelat på den här datorn än. Starta VALORANT med det en gång.
- **Kontot finns inte i listan**: starta VALORANT med det en gång och tryck sedan på **Uppdatera** på sidan **Konton**.
- **Något gick fel efter en tillämpning**: tryck på **Ångra**, eller återställ säkerhetskopian från fliken **Säkerhetskopior**.

## Ansvarsfriskrivning

ValorantCM är ett gratis, inofficiellt verktyg som tillhandahålls ”i befintligt skick”, utan någon som helst garanti. Du använder det på egen risk.

ValorantCM isn't endorsed by Riot Games and doesn't reflect the views or opinions of Riot Games or anyone officially involved in producing or managing Riot Games properties. Riot Games and all associated properties are trademarks or registered trademarks of Riot Games, Inc.
