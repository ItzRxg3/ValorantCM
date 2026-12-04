# ValorantCM: instrukcja

[Strona główna](../README.md) · Polski

ValorantCM przechowuje ustawienia VALORANT jako konfigi. Zapisujesz ustawienia konta raz, a potem stosujesz je na tym samym koncie, przenosisz na swoje inne konta albo dzielisz się nimi ze znajomymi w postaci kodu lub pliku.

## Spis treści

- [Pobierz](#pobierz)
- [Zanim zaczniesz](#zanim-zaczniesz)
- [Zapisz swoje ustawienia](#zapisz-swoje-ustawienia)
- [Podgląd i edycja konfigu](#podgląd-i-edycja-konfigu)
- [Zastosuj konfig](#zastosuj-konfig)
- [Kilka kont](#kilka-kont)
- [Udostępnianie i import](#udostępnianie-i-import)
- [Kopie zapasowe](#kopie-zapasowe)
- [Ustawienia aplikacji](#ustawienia-aplikacji)
- [Co zawiera konfig](#co-zawiera-konfig)
- [Bezpieczeństwo](#bezpieczeństwo)
- [Częste problemy](#częste-problemy)
- [Zastrzeżenie](#zastrzeżenie)

## Pobierz

1. Otwórz [najnowsze wydanie](https://github.com/ItzRxg3/ValorantCM/releases/latest) i pobierz `ValorantCM.exe`.
2. Uruchom go. Nie ma instalatora: aplikacja to jeden plik, który możesz trzymać w dowolnym folderze.

Działa na Windows 10 i 11 (64-bitowym). Wymaga WebView2 Runtime, który jest już w Windows 11 i w aktualnym Windows 10.

Żeby upewnić się, że plik jest oficjalny, porównaj jego skrót SHA-256 ze skrótem z opisu wydania i z pliku `SHA256SUMS.txt`:

```powershell
(Get-FileHash .\ValorantCM.exe -Algorithm SHA256).Hash.ToLower()
```

Aplikacja potrafi sama zrobić to samo sprawdzenie: **O aplikacji** → **Porównaj z wydaniem na GitHub**.

## Zanim zaczniesz

- **Riot Client** musi być uruchomiony, a konto zalogowane. Karta u góry panelu bocznego pokazuje zalogowane konto i to, czy Riot Client jest połączony.
- **VALORANT** musi być zamknięty, gdy ustawienia są zmieniane: przy wyjściu gra zapisuje swoje ustawienia na nowo. Riot Client może zostać otwarty.
- Konto pojawia się w aplikacji po tym, jak przynajmniej raz uruchomiło VALORANT na tym komputerze.

## Zapisz swoje ustawienia

![Zapisywanie ustawień jako konfigu](screenshots/pl/save.webp)

1. Otwórz **Konfigi** i naciśnij **Zapisz bieżące ustawienia**.
2. Nadaj konfigowi nazwę albo zostaw pole puste, a dostanie nazwę od konta i daty.
3. W sekcji **Co zapisać** odznacz kategorie, których nie chcesz mieć w konfigu.
4. Naciśnij **Zapisz konfig**.

Możesz też zapisać ustawienia dowolnego innego konta na tym komputerze: **Konta** → **Zapisz jako konfig**. Dla zalogowanego konta zrzut pochodzi z chmury Riot, dla pozostałych z kopii ich ustawień na tym komputerze (z ostatniej sesji tutaj).

## Podgląd i edycja konfigu

![Konfig na karcie Celownik](screenshots/pl/config.webp)

Konfig otwiera się w tych samych kartach co ustawienia gry: **Ogólne**, **Sterowanie**, **Celownik**, **Wideo** i **Dźwięk**, z czytelnymi wartościami zamiast surowych liczb. Wartość różniąca się od domyślnej ma obok ikonę resetu: **Wróć do ustawienia domyślnego gry**.

- Znaczniki pod **W tym konfigu:** pokazują, które kategorie zawiera konfig. Odznacz jeden, a te ustawienia zostaną nietknięte przy stosowaniu konfigu.
- Zmień dowolną wartość, a konfig przejdzie w tryb edycji. Na dole naciśnij **Zapisz zmiany**, **Zapisz jako kopię** albo **Odrzuć**.
- **Celownik**: każdy profil celownika z podglądem na żywo. **Duplikuj** kopiuje profil, **Usuń profil** go usuwa, **Ustaw jako wybrany celownik** wybiera ten, który pokaże gra. **Użyj opcji zaawansowanych** otwiera celowniki dla celowania przez muszkę i snajperski, tak jak w grze.

![Karta Sterowanie](screenshots/pl/controls.webp)

- **Sterowanie**: czułość i wszystkie przypisania klawiszy, także te dla pojedynczych agentów. Kliknij klawisz i naciśnij nowy (może to być przycisk myszy albo ruch kółkiem). Prawy przycisk myszy na klawiszu usuwa przypisanie, a Esc anuluje.

## Zastosuj konfig

![Okno stosowania](screenshots/pl/apply.webp)

1. Otwórz konfig i naciśnij **Zastosuj**.
2. Okno wymienia kategorie wraz z liczbą wartości, które każda zmieni. **już takie same** oznacza, że nie ma nic do zmiany.
3. Naciśnij liczbę przy kategorii, żeby zobaczyć każdą wartość jako „teraz → po”, i odznacz te, które chcesz zostawić bez zmian.
4. Celowniki z konfigu mogą zastąpić twoje (**Zastąp moje celowniki**) albo zostać dodane do nich (**Dodaj do moich**, potem zaznacz profile do dodania).
5. Naciśnij **Zastosuj**.

Najpierw powstaje kopia zapasowa bieżących ustawień. Jeśli wynik ci się nie spodoba, naciśnij **Cofnij** w komunikacie, który się pojawi, albo przywróć kopię na karcie **Kopie zapasowe**. Zmiany zobaczysz przy następnym uruchomieniu VALORANT.

Warto wiedzieć:

- **Ekran** (rozdzielczość i tryb okna) zależy od monitora, więc dla konfigu z innego konta jest domyślnie odznaczony.
- **Grafika** i **Ekran** są zapisane na tym komputerze, a nie w chmurze Riot. Jeśli ten komputer nie ma jeszcze plików konta, uruchom z nim raz VALORANT.
- **Wyciszone słowa** są osobiste. Znajdziesz je w kategorii **Interfejs i rozgrywka** i przenoszą się tylko wtedy, gdy je zaznaczysz.

## Kilka kont

![Konta na tym komputerze](screenshots/pl/accounts.webp)

**Konta** wymienia każde konto, które grało w VALORANT na tym komputerze, razem z jego celownikiem i czułością.

Riot pozwala zmieniać ustawienia w chmurze tylko konta zalogowanego w Riot Client. Żeby wgrać konfig na kilka kont naraz, otwórz go i naciśnij **Na konta…**, wybierz konta oraz **Co przenieść**, a potem naciśnij **Synchronizuj**:

- zalogowane konto dostaje wszystko od razu;
- pozostałe konta dostają od razu grafikę i ekran, a reszta czeka w kolejce. Gdy zalogujesz się na takie konto w Riot Client, aplikacja (musi być uruchomiona) sama zastosuje konfig.

Nowa synchronizacja dla konta zastępuje tę, która na nie czeka. Synchronizację w kolejce można anulować na stronie **Konta**.

Ikona kosza przy koncie usuwa je z tego komputera: aplikacja robi kopię zapasową jego plików ustawień i usuwa jego folder ustawień VALORANT. Ustawienia przechowywane przez Riot (celownik, przypisania klawiszy, czułość i większość ustawień gry) zostają bez zmian.

## Udostępnianie i import

**Udostępnij** na stronie konfigu tworzy kopię dla innych osób:

- wybierz kategorie do uwzględnienia;
- **Kopiuj kod** wkłada do schowka kod `VCM1-…`, **Zapisz plik…** zapisuje plik `.vcm`.

Dane osobiste nigdy się tam nie dostają: urządzenia audio, zaakceptowane umowy, identyfikatory monitorów i twój Riot ID. Wyciszone słowa trafiają do kodu tylko wtedy, gdy je zaznaczysz.

Żeby dodać cudzy konfig, naciśnij **Importuj** na stronie **Konfigi** i wklej kod albo wybierz plik `.vcm` (plik możesz też przeciągnąć do okna). Zaimportowany konfig trafia do twojej biblioteki i nic się nie zmienia, dopóki go nie zastosujesz. Aplikacja zachowuje z niego tylko znane ustawienia, każde w swojej kategorii.

## Kopie zapasowe

Aplikacja robi kopię zapasową przed każdym zastosowaniem, synchronizacją i przywróceniem i trzyma ostatnie 50 dla każdego konta. Kopia zawiera ustawienia konta z chmury i jego pliki grafiki.

**Przywróć** cofa ustawienia konta do stanu z kopii. Wymaga zalogowania tego konta w Riot Client i zamkniętego VALORANT, a przed przywróceniem robi kopię bieżącego stanu, więc przywrócenie też można cofnąć. **Otwórz folder** pokazuje pliki kopii.

## Ustawienia aplikacji

![Ustawienia](screenshots/pl/settings.webp)

- **Język**: 26 języków albo język Windows.
- **Motyw**: osiem motywów albo **Systemowy**, który podąża za jasnym lub ciemnym trybem Windows.
- **Animacje**: pełne lub ograniczone. Ograniczone włącza się samo, gdy w Windows wyłączone jest „Pokazuj animacje”.
- **Otwórz folder danych**: konfigi i kopie zapasowe leżą w `%APPDATA%\ValorantCM`.

**O aplikacji** pokazuje wersję i SHA-256 uruchomionego pliku oraz porównuje go z wydaniem na GitHub.

## Co zawiera konfig

| Kategoria | Co obejmuje | Gdzie zapisane |
| --- | --- | --- |
| Celowniki | każdy profil celownika i wybrany | chmura Riot |
| Mysz | czułość | chmura Riot |
| Klawisze | klawisze, także przypisania dla pojedynczych agentów | chmura Riot |
| Dźwięk | głośność, czat głosowy, mikrofon | chmura Riot |
| Interfejs i rozgrywka | minimapa, statystyki wydajności, inne ustawienia | chmura Riot |
| Grafika | jakość, limity FPS, Reflex | ten komputer |
| Ekran | rozdzielczość i tryb okna | ten komputer |

Nigdy nie są przenoszone: urządzenia audio, zaakceptowane umowy, wybór monitora i twój Riot ID. Kilka opcji należy do twojego konta Riot, a nie do ustawień gry (na przykład ukrywanie Riot ID), więc nie wchodzą też do konfigu.

## Bezpieczeństwo

- ValorantCM nigdy nie dotyka procesu gry ani Riot Vanguard: żadnych uchwytów procesów, odczytu pamięci, wstrzykiwania kodu, sterowników ani symulowanego wprowadzania. Żeby sprawdzić, czy gra działa, czyta tylko listę nazw procesów.
- Ustawienia są odczytywane i zapisywane tak, jak robi to gra: przez lokalne połączenie Riot Client i usługę ustawień Riot oraz przez pliki konfiguracyjne gry w `%LOCALAPPDATA%\VALORANT\Saved\Config`.
- Nic nie jest nigdzie wysyłane poza własnymi usługami Riot.
- Usługa ustawień nie jest oficjalnym publicznym API. Riot może ją zmienić w każdej chwili, a z aplikacji korzystasz na własne ryzyko.

## Częste problemy

- **„Wymaga uruchomionego Riot Client z zalogowanym kontem”**: uruchom Riot Client i zaloguj się.
- **„Zamknij VALORANT, aby zastosować”**: zamknij grę. Riot Client może zostać otwarty.
- **„brak plików na tym komputerze”** przy Grafice lub Ekranie: to konto nie grało jeszcze na tym komputerze. Uruchom z nim raz VALORANT.
- **Konta nie ma na liście**: uruchom z nim raz VALORANT, a potem naciśnij **Odśwież** na stronie **Konta**.
- **Po zastosowaniu coś poszło nie tak**: naciśnij **Cofnij** albo przywróć kopię na karcie **Kopie zapasowe**.

## Zastrzeżenie

ValorantCM to darmowe, nieoficjalne narzędzie udostępniane w stanie „takim, jakie jest”, bez żadnej gwarancji. Używasz go na własne ryzyko.

ValorantCM isn't endorsed by Riot Games and doesn't reflect the views or opinions of Riot Games or anyone officially involved in producing or managing Riot Games properties. Riot Games and all associated properties are trademarks or registered trademarks of Riot Games, Inc.
