# ValorantCM: uživatelská příručka

[Hlavní stránka](../README.md) · Čeština

ValorantCM uchovává tvoje nastavení VALORANT jako konfigy. Nastavení účtu uložíš jednou a pak ho můžeš použít na stejném účtu, přenést na své další účty nebo ho sdílet s kamarády jako kód či soubor.

## Obsah

- [Stažení](#stažení)
- [Než začneš](#než-začneš)
- [Uložení nastavení](#uložení-nastavení)
- [Zobrazení a úprava konfigu](#zobrazení-a-úprava-konfigu)
- [Použití konfigu](#použití-konfigu)
- [Více účtů](#více-účtů)
- [Sdílení a import](#sdílení-a-import)
- [Zálohy](#zálohy)
- [Nastavení aplikace](#nastavení-aplikace)
- [Co konfig obsahuje](#co-konfig-obsahuje)
- [Bezpečnost](#bezpečnost)
- [Časté problémy](#časté-problémy)
- [Upozornění](#upozornění)

## Stažení

1. Otevři [nejnovější vydání](https://github.com/ItzRxg3/ValorantCM/releases/latest) a stáhni `ValorantCM.exe`.
2. Spusť ho. Žádný instalátor není: aplikace je jediný soubor a můžeš ji mít v libovolné složce.

Funguje ve Windows 10 a 11 (64bitových). Potřebuje WebView2 Runtime, který už mají Windows 11 i aktuální Windows 10.

Chceš-li mít jistotu, že je soubor oficiální, porovnej jeho hash SHA-256 s hashem v poznámkách k vydání a v `SHA256SUMS.txt`:

```powershell
(Get-FileHash .\ValorantCM.exe -Algorithm SHA256).Hash.ToLower()
```

Stejnou kontrolu umí provést i aplikace sama: **O aplikaci** → **Ověřit podle vydání na GitHub**.

## Než začneš

- **Riot Client** musí běžet a v něm musí být přihlášený účet. Karta nahoře v postranním panelu ukazuje přihlášený účet a to, zda je Riot Client připojený.
- **VALORANT** musí být při změně nastavení zavřený: hra při ukončení zapisuje svá nastavení zpět. Riot Client může zůstat otevřený.
- Účet se v aplikaci objeví poté, co na tomto počítači alespoň jednou spustil VALORANT.

## Uložení nastavení

![Uložení nastavení jako konfigu](screenshots/cs/save.webp)

1. Otevři **Konfigy** a stiskni **Uložit aktuální nastavení**.
2. Dej konfigu název, nebo nech pole prázdné a pojmenuje se podle účtu a data.
3. V části **Co uložit** zruš zaškrtnutí kategorií, které v konfigu mít nechceš.
4. Stiskni **Uložit konfig**.

Můžeš uložit i nastavení kteréhokoli jiného účtu na tomto počítači: **Účty** → **Uložit jako konfig**. U přihlášeného účtu se snímek bere z cloudu Riotu, u ostatních z kopie jejich nastavení na tomto počítači (ze stavu po poslední hře tady).

## Zobrazení a úprava konfigu

![Konfig na kartě Zaměřovač](screenshots/cs/config.webp)

Konfig se otevře ve stejných kartách jako nastavení hry: **Obecné**, **Ovládání**, **Zaměřovač**, **Video** a **Zvuk**, s čitelnými hodnotami místo surových čísel. Hodnota, která se liší od výchozí hodnoty hry, má vedle sebe ikonu resetu: **Zpět na výchozí hodnotu hry**.

- Čipy pod **V tomto konfigu:** ukazují, které kategorie konfig obsahuje. Zruš zaškrtnutí některé z nich a při použití konfigu zůstanou tato nastavení beze změny.
- Změň libovolnou hodnotu a konfig přejde do režimu úprav. Dole stiskni **Uložit změny**, **Uložit jako kopii** nebo **Zahodit**.
- **Zaměřovač**: každý profil zaměřovače s živým náhledem. **Duplikovat** profil zkopíruje, **Smazat profil** ho odstraní, **Nastavit jako vybraný zaměřovač** vybere ten, který hra zobrazí. **Použít pokročilé možnosti** otevře zaměřovače pro mířené a odstřelovací pohledy, stejně jako ve hře.

![Karta Ovládání](screenshots/cs/controls.webp)

- **Ovládání**: citlivost a všechny klávesy, včetně kláves pro jednotlivé agenty. Klikni na klávesu a stiskni novou (funguje i tlačítko myši nebo krok kolečka). Pravým tlačítkem na klávese zrušíš její přiřazení, Esc akci zruší.

## Použití konfigu

![Okno použití](screenshots/cs/apply.webp)

1. Otevři konfig a stiskni **Použít**.
2. Okno vypíše kategorie s počtem hodnot, které by každá změnila. **už je stejné** znamená, že není co měnit.
3. Stiskni číslo vedle kategorie, a uvidíš každou hodnotu jako „teď → potom“, a zruš zaškrtnutí těch, které chceš nechat tak, jak jsou.
4. Zaměřovače můžeš buď nahradit (**Nahradit moje zaměřovače**), nebo přidat k těm svým (**Přidat k mým**, pak zaškrtni profily k přidání).
5. Stiskni **Použít**.

Aktuální nastavení se nejdřív zazálohuje. Pokud se ti výsledek nelíbí, stiskni **Vrátit zpět** ve zprávě, která se objeví, nebo obnov zálohu na kartě **Zálohy**. Změny uvidíš při dalším spuštění VALORANT.

Dobré vědět:

- **Obrazovka** (rozlišení a režim okna) závisí na monitoru, proto je u konfigu z jiného účtu ve výchozím stavu nezaškrtnutá.
- **Grafika** a **Obrazovka** jsou uložené na tomto počítači, ne v cloudu Riotu. Pokud tento počítač ještě nemá soubory daného účtu, jednou s ním spusť VALORANT.
- **Ztlumená slova** jsou osobní. Najdeš je v kategorii **Rozhraní a hratelnost** a přenesou se jen tehdy, když je zaškrtneš.

## Více účtů

![Účty na tomto počítači](screenshots/cs/accounts.webp)

**Účty** vypisují každý účet, který na tomto počítači hrál VALORANT, spolu s jeho zaměřovačem a citlivostí.

Riot dovoluje měnit cloudová nastavení jen u účtu přihlášeného v Riot Client. Chceš-li konfig nasadit na více účtů najednou, otevři ho, stiskni **Na účty…**, vyber účty a **Co přenést** a pak stiskni **Synchronizovat**:

- přihlášený účet dostane všechno hned;
- ostatní účty dostanou hned grafiku a obrazovku a zbytek čeká ve frontě. Když se na takový účet přihlásíš v Riot Client, aplikace (musí běžet) konfig použije sama.

Nová synchronizace pro účet nahradí tu, která na něj čeká. Synchronizaci ve frontě lze zrušit na stránce **Účty**.

Ikona koše vedle účtu ho z tohoto počítače odebere: aplikace zazálohuje jeho soubory s nastavením a smaže jeho složku s nastavením VALORANT. Nastavení uložená u Riotu (zaměřovač, klávesy, citlivost a většina nastavení hry) zůstávají beze změny.

## Sdílení a import

**Sdílet** na stránce konfigu vytvoří kopii pro ostatní:

- vyber kategorie, které se mají zahrnout;
- **Kopírovat kód** vloží do schránky kód `VCM1-…`, **Uložit soubor…** uloží soubor `.vcm`.

Osobní údaje se do něj nikdy nedostanou: zvuková zařízení, odsouhlasené smlouvy, ID monitorů a tvoje Riot ID. Ztlumená slova se zahrnou, jen když je zaškrtneš.

Chceš-li přidat cizí konfig, stiskni **Importovat** na stránce **Konfigy** a vlož kód, nebo vyber soubor `.vcm` (soubor můžeš také přetáhnout do okna). Importovaný konfig se zařadí do tvé knihovny a nic se nezmění, dokud ho nepoužiješ. Aplikace si z něj ponechá jen známá nastavení, každé ve své kategorii.

## Zálohy

Aplikace vytvoří zálohu před každým použitím, synchronizací a obnovením a uchovává posledních 50 pro každý účet. Záloha obsahuje cloudová nastavení účtu a jeho soubory s grafikou.

**Obnovit** vrátí nastavení účtu do stavu ze zálohy. Vyžaduje, aby byl daný účet přihlášený v Riot Client a VALORANT zavřený. Aktuální stav se nejdřív také zazálohuje, takže i obnovení lze vzít zpět. **Otevřít složku** ukáže soubory záloh.

## Nastavení aplikace

![Nastavení](screenshots/cs/settings.webp)

- **Jazyk**: 26 jazyků, nebo jazyk Windows.
- **Motiv**: osm motivů, nebo **Systémový**, který sleduje světlý či tmavý režim Windows.
- **Animace**: plné nebo omezené. Omezené se zapne samo, když je ve Windows vypnuté „Zobrazovat animace“.
- **Otevřít složku s daty**: konfigy a zálohy jsou uložené v `%APPDATA%\ValorantCM`.

**O aplikaci** ukazuje verzi a SHA-256 spuštěného souboru a porovnává ho s vydáním na GitHub.

## Co konfig obsahuje

| Kategorie | Co zahrnuje | Uloženo |
| --- | --- | --- |
| Zaměřovače | každý profil zaměřovače a vybraný | cloud Riotu |
| Myš | citlivost | cloud Riotu |
| Klávesy | klávesy, včetně kláves pro jednotlivé agenty | cloud Riotu |
| Zvuk | hlasitost, hlasový chat, mikrofon | cloud Riotu |
| Rozhraní a hratelnost | minimapa, statistiky výkonu, další nastavení | cloud Riotu |
| Grafika | kvalita, limity FPS, Reflex | tento počítač |
| Obrazovka | rozlišení a režim okna | tento počítač |

Nikdy se nepřenáší: zvuková zařízení, odsouhlasené smlouvy, výběr monitoru a tvoje Riot ID. Několik voleb patří k tvému účtu Riot, ne k nastavení hry (například skrytí Riot ID), takže ani ty součástí konfigu nejsou.

## Bezpečnost

- ValorantCM se nikdy nedotýká procesu hry ani Riot Vanguard: žádné handly procesů, čtení paměti, injektáž, ovladače ani simulovaný vstup. Aby zjistil, zda hra běží, čte pouze seznam názvů procesů.
- Nastavení se čtou a zapisují tak, jak to dělá hra: přes místní spojení Riot Client a službu nastavení Riotu a přes konfigurační soubory hry v `%LOCALAPPDATA%\VALORANT\Saved\Config`.
- Nic se nikam neposílá, kromě vlastních služeb Riotu.
- Služba nastavení není oficiální veřejné API. Riot ji může kdykoli změnit a aplikaci používáš na vlastní riziko.

## Časté problémy

- **„Vyžaduje spuštěný Riot Client s přihlášeným účtem“**: spusť Riot Client a přihlas se.
- **„Pro použití zavři VALORANT“**: ukonči hru. Riot Client může zůstat otevřený.
- **„na tomto počítači nejsou soubory“** vedle Grafiky nebo Obrazovky: tento účet na tomto počítači ještě nehrál. Jednou s ním spusť VALORANT.
- **Účet není v seznamu**: jednou s ním spusť VALORANT a pak stiskni **Aktualizovat** na stránce **Účty**.
- **Po použití se něco pokazilo**: stiskni **Vrátit zpět**, nebo obnov zálohu na kartě **Zálohy**.

## Upozornění

ValorantCM je bezplatný neoficiální nástroj poskytovaný „tak, jak je“, bez jakékoli záruky. Používáš ho na vlastní riziko.

ValorantCM isn't endorsed by Riot Games and doesn't reflect the views or opinions of Riot Games or anyone officially involved in producing or managing Riot Games properties. Riot Games and all associated properties are trademarks or registered trademarks of Riot Games, Inc.
