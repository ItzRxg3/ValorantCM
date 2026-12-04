# ValorantCM: felhasználói útmutató

[Főoldal](../README.md) · Magyar

A ValorantCM a VALORANT beállításait konfigokként tárolja. Egyszer elmented egy fiók beállításait, aztán később ugyanarra a fiókra alkalmazod, átviszed a többi fiókodra, vagy kód vagy fájl formájában megosztod a barátaiddal.

## Tartalom

- [Letöltés](#letöltés)
- [Mielőtt belekezdesz](#mielőtt-belekezdesz)
- [Beállítások mentése](#beállítások-mentése)
- [Konfig megtekintése és szerkesztése](#konfig-megtekintése-és-szerkesztése)
- [Konfig alkalmazása](#konfig-alkalmazása)
- [Több fiók](#több-fiók)
- [Megosztás és importálás](#megosztás-és-importálás)
- [Biztonsági mentések](#biztonsági-mentések)
- [Az alkalmazás beállításai](#az-alkalmazás-beállításai)
- [Mit tartalmaz egy konfig](#mit-tartalmaz-egy-konfig)
- [Biztonság](#biztonság)
- [Gyakori problémák](#gyakori-problémák)
- [Jogi nyilatkozat](#jogi-nyilatkozat)

## Letöltés

1. Nyisd meg a [legújabb kiadást](https://github.com/ItzRxg3/ValorantCM/releases/latest), és töltsd le a `ValorantCM.exe` fájlt.
2. Futtasd. Nincs telepítő: az alkalmazás egyetlen fájl, bármelyik mappában tarthatod.

Windows 10 és 11 (64 bites) rendszeren fut. Szüksége van a WebView2 Runtime-ra, amely a Windows 11-ben és a naprakész Windows 10-ben már megvan.

Hogy megbizonyosodj róla, hogy a fájl hivatalos, vesd össze az SHA-256 hash-ét a kiadás leírásában és a `SHA256SUMS.txt` fájlban szereplő hash-sel:

```powershell
(Get-FileHash .\ValorantCM.exe -Algorithm SHA256).Hash.ToLower()
```

Az alkalmazás ugyanezt az ellenőrzést magától is el tudja végezni: **Névjegy** → **Összevetés a GitHub-kiadással**.

## Mielőtt belekezdesz

- A **Riot Client** legyen elindítva, és legyen benne bejelentkezett fiók. Az oldalsáv tetején lévő kártya megmutatja a bejelentkezett fiókot, és azt, hogy a Riot Client csatlakozik-e.
- A **VALORANT** legyen zárva, amíg a beállítások változnak: a játék kilépéskor visszaírja a saját beállításait. A Riot Client nyitva maradhat.
- Egy fiók azután jelenik meg az alkalmazásban, hogy legalább egyszer elindította a VALORANT-ot ezen a gépen.

## Beállítások mentése

![Beállítások mentése konfigként](screenshots/hu/save.webp)

1. Nyisd meg a **Konfigok** oldalt, és nyomd meg a **Jelenlegi beállítások mentése** gombot.
2. Adj nevet a konfignak, vagy hagyd üresen a mezőt, és a fiók és a dátum alapján kap nevet.
3. A **Mit mentesz** résznél vedd ki a pipát azokból a kategóriákból, amelyeket nem akarsz a konfigban.
4. Nyomd meg a **Konfig mentése** gombot.

Bármelyik másik fiók beállításait is elmentheted ezen a gépen: **Fiókok** → **Mentés konfigként**. A bejelentkezett fióknál a pillanatkép a Riot felhőjéből jön, a többinél a beállításaik ezen a gépen lévő másolatából (az itteni utolsó munkamenet állapotában).

## Konfig megtekintése és szerkesztése

![Egy konfig a Célkereszt lapon](screenshots/hu/config.webp)

A konfig ugyanazokon a füleken nyílik meg, mint a játék beállításai: **Általános**, **Irányítás**, **Célkereszt**, **Videó** és **Hang**, nyers számok helyett olvasható értékekkel. Az az érték, amely eltér a játék alapértelmezettjétől, mellett egy visszaállító ikon látszik: **Vissza a játék alapértékére**.

- Az **Ebben a konfigban:** alatti címkék megmutatják, mely kategóriákat tartalmazza a konfig. Vedd ki egynek a pipáját, hogy a konfig alkalmazásakor ezek a beállítások érintetlenek maradjanak.
- Változtass meg bármilyen értéket, és a konfig szerkesztési módba kerül. Alul nyomd meg a **Változások mentése**, a **Mentés másolatként** vagy az **Elvetés** gombot.
- **Célkereszt**: minden célkereszt-profil élő előnézettel. A **Másolás** lemásol egy profilt, a **Profil törlése** eltávolítja, a **Legyen ez a kiválasztott célkereszt** azt választja ki, amelyet a játék mutat. A **Speciális beállítások használata** megnyitja a célzás közbeni és a mesterlövész célkeresztet, ahogy a játékban.

![Az Irányítás lap](screenshots/hu/controls.webp)

- **Irányítás**: az érzékenység és minden billentyűkiosztás, az egyes ügynökökhöz tartozók is. Kattints egy billentyűre, és nyomd le az újat (egérgomb vagy görgőlépés is jó). A billentyűre jobb gombbal kattintva törlöd a kiosztást, az Esc megszakítja.

## Konfig alkalmazása

![Az alkalmazás ablaka](screenshots/hu/apply.webp)

1. Nyisd meg a konfigot, és nyomd meg az **Alkalmaz** gombot.
2. Az ablak felsorolja a kategóriákat azzal, hogy melyik hány értéket változtatna meg. A **már egyezik** azt jelenti, hogy nincs mit változtatni.
3. Nyomd meg a kategória melletti számot, hogy lásd az egyes értékeket „most → utána” formában, és vedd ki a pipát azokból, amelyeket úgy akarsz hagyni, ahogy vannak.
4. A célkeresztek vagy lecserélhetik a tieidet (**Célkereszteim cseréje**), vagy hozzáadódhatnak (**Hozzáadás az enyéimhez**, majd pipáld be a hozzáadandó profilokat).
5. Nyomd meg az **Alkalmaz** gombot.

Előbb biztonsági mentés készül a jelenlegi beállításaidról. Ha nem tetszik az eredmény, nyomd meg a **Visszavonás** gombot a megjelenő üzenetben, vagy állítsd vissza a mentést a **Biztonsági mentések** fülön. A változásokat a VALORANT következő indításakor látod.

Jó tudni:

- A **Kijelző** (felbontás és ablakmód) a monitortól függ, ezért másik fiók konfigjánál alapból nincs bejelölve.
- A **Grafika** és a **Kijelző** ezen a gépen van tárolva, nem a Riot felhőjében. Ha ezen a gépen még nincsenek meg a fiók fájljai, egyszer indítsd el vele a VALORANT-ot.
- A **Némított szavak** személyesek. A **Felület és játékmenet** alatt találod őket, és csak akkor kerülnek át, ha bejelölöd őket.

## Több fiók

![Fiókok ezen a gépen](screenshots/hu/accounts.webp)

A **Fiókok** oldal felsorol minden fiókot, amely játszott VALORANT-tal ezen a gépen, a célkeresztjükkel és az érzékenységükkel.

A Riot csak a Riot Clientbe bejelentkezett fiók felhőbeállításait engedi módosítani. Ha egy konfigot egyszerre több fiókra szeretnél tenni, nyisd meg, nyomd meg a **Fiókokra…** gombot, válaszd ki a fiókokat és azt, hogy **Mit viszel át**, majd nyomd meg a **Szinkronizálás** gombot:

- a bejelentkezett fiók azonnal mindent megkap;
- a többi fiók azonnal megkapja a grafikát és a kijelzőt, a többi pedig sorban vár. Amikor a Riot Clientben bejelentkezel egy ilyen fiókba, az alkalmazás (futnia kell) magától alkalmazza a konfigot.

Egy fiók új szinkronizálása lecseréli a rá váró régit. A sorban álló szinkronizálás a **Fiókok** oldalon visszavonható.

A fiók melletti kuka ikon eltávolítja a fiókot erről a gépről: az alkalmazás biztonsági mentést készít a beállításfájljairól, és törli a fiók VALORANT-beállítási mappáját. A Riotnál tárolt beállítások (célkereszt, billentyűkiosztás, érzékenység és a játékbeállítások többsége) változatlanok maradnak.

## Megosztás és importálás

A konfig oldalán a **Megosztás** másolatot készít másoknak:

- válaszd ki a belefoglalandó kategóriákat;
- a **Kód másolása** egy `VCM1-…` kódot tesz a vágólapra, a **Fájl mentése…** egy `.vcm` fájlt ment.

Személyes adat soha nem kerül bele: hangeszközök, elfogadott szerződések, monitorazonosítók és a Riot ID-d. A némított szavak csak akkor kerülnek bele, ha bejelölöd őket.

Más konfigjának hozzáadásához nyomd meg az **Importálás** gombot a **Konfigok** oldalon, és illeszd be a kódot, vagy válaszd ki a `.vcm` fájlt (a fájlt az ablakba is behúzhatod). Az importált konfig bekerül a könyvtáradba, és semmi sem változik, amíg nem alkalmazod. Az alkalmazás csak az ismert beállításokat tartja meg belőle, mindegyiket a saját kategóriájában.

## Biztonsági mentések

Az alkalmazás minden alkalmazás, szinkronizálás és visszaállítás előtt biztonsági mentést készít, és fiókonként az utolsó 50-et őrzi meg. Egy mentés tartalmazza a fiók felhőbeállításait és a grafikai fájljait.

A **Visszaállítás** a fiók beállításait a mentésben szereplő állapotba állítja vissza. Ehhez az adott fióknak be kell lennie jelentkezve a Riot Clientben, és a VALORANT-nak zárva kell lennie. A jelenlegi állapotról előbb mentést készít, így a visszaállítás is visszavonható. A **Mappa megnyitása** megmutatja a mentési fájlokat.

## Az alkalmazás beállításai

![Beállítások](screenshots/hu/settings.webp)

- **Nyelv**: 26 nyelv, vagy a Windows nyelve.
- **Téma**: nyolc téma, vagy a **Rendszer**, amely a Windows világos vagy sötét módját követi.
- **Animációk**: teljes vagy csökkentett. A csökkentett magától bekapcsol, ha a Windows „Animációk megjelenítése” beállítása ki van kapcsolva.
- **Adatmappa megnyitása**: a konfigok és a mentések a `%APPDATA%\ValorantCM` mappában vannak.

A **Névjegy** megmutatja a verziót és a futó fájl SHA-256 értékét, és összeveti a GitHub-kiadással.

## Mit tartalmaz egy konfig

| Kategória | Mit fed le | Hol tárolódik |
| --- | --- | --- |
| Célkeresztek | minden célkereszt-profil és a kiválasztott | Riot felhője |
| Egér | érzékenység | Riot felhője |
| Billentyűk | billentyűk, az egyes ügynökökhöz tartozó kiosztásokkal együtt | Riot felhője |
| Hang | hangerő, hangcsevegés, mikrofon | Riot felhője |
| Felület és játékmenet | minitérkép, teljesítménystatisztikák, egyéb beállítások | Riot felhője |
| Grafika | minőség, FPS-korlátok, Reflex | ez a gép |
| Kijelző | felbontás és ablakmód | ez a gép |

Soha nem kerül át: hangeszközök, elfogadott szerződések, a monitorválasztás és a Riot ID-d. Néhány opció a Riot-fiókodhoz tartozik, nem a játék beállításaihoz (például a Riot ID elrejtése), ezért ezek sem részei a konfignak.

## Biztonság

- A ValorantCM soha nem nyúl a játék folyamatához és a Riot Vanguardhoz: nincsenek folyamatkezelők, memóriaolvasás, injektálás, illesztőprogramok vagy szimulált bemenet. Hogy lássa, fut-e a játék, csak a folyamatnevek listáját olvassa.
- A beállításokat úgy olvassa és írja, ahogy a játék: a Riot Client helyi kapcsolatán és a Riot beállításszolgáltatásán keresztül, valamint a játék konfigurációs fájljain át a `%LOCALAPPDATA%\VALORANT\Saved\Config` mappában.
- Semmi nem megy sehová a Riot saját szolgáltatásain kívül.
- A beállításszolgáltatás nem hivatalos nyilvános API. A Riot bármikor megváltoztathatja, és az alkalmazást saját felelősségedre használod.

## Gyakori problémák

- **„Futó és bejelentkezett Riot Client szükséges”**: indítsd el a Riot Clientet, és jelentkezz be.
- **„Zárd be a VALORANT-ot, hogy alkalmazhasd”**: lépj ki a játékból. A Riot Client nyitva maradhat.
- **„nincsenek fájlok ezen a gépen”** a Grafika vagy a Kijelző mellett: ez a fiók még nem játszott ezen a gépen. Egyszer indítsd el vele a VALORANT-ot.
- **A fiók nincs a listában**: egyszer indítsd el vele a VALORANT-ot, aztán nyomd meg a **Frissítés** gombot a **Fiókok** oldalon.
- **Valami elromlott az alkalmazás után**: nyomd meg a **Visszavonás** gombot, vagy állítsd vissza a mentést a **Biztonsági mentések** fülön.

## Jogi nyilatkozat

A ValorantCM ingyenes, nem hivatalos eszköz, amelyet „adott állapotban”, bármilyen garancia nélkül biztosítunk. Saját felelősségedre használod.

ValorantCM isn't endorsed by Riot Games and doesn't reflect the views or opinions of Riot Games or anyone officially involved in producing or managing Riot Games properties. Riot Games and all associated properties are trademarks or registered trademarks of Riot Games, Inc.
