# ValorantCM: ghid de utilizare

[Pagina principală](../README.md) · Română

ValorantCM păstrează setările VALORANT sub formă de configurații. Salvezi o dată setările unui cont, apoi le aplici mai târziu pe același cont, le muți pe celelalte conturi ale tale sau le dai prietenilor sub formă de cod sau de fișier.

## Cuprins

- [Descărcare](#descărcare)
- [Înainte să începi](#înainte-să-începi)
- [Salvează-ți setările](#salvează-ți-setările)
- [Vizualizarea și editarea unei configurații](#vizualizarea-și-editarea-unei-configurații)
- [Aplicarea unei configurații](#aplicarea-unei-configurații)
- [Mai multe conturi](#mai-multe-conturi)
- [Distribuire și import](#distribuire-și-import)
- [Copii de rezervă](#copii-de-rezervă)
- [Setările aplicației](#setările-aplicației)
- [Ce conține o configurație](#ce-conține-o-configurație)
- [Siguranță](#siguranță)
- [Probleme frecvente](#probleme-frecvente)
- [Declinarea responsabilității](#declinarea-responsabilității)

## Descărcare

1. Deschide [ultima lansare](https://github.com/ItzRxg3/ValorantCM/releases/latest) și descarcă `ValorantCM.exe`.
2. Pornește-l. Nu există program de instalare: aplicația este un singur fișier și îl poți ține în orice folder.

Rulează pe Windows 10 și 11 (pe 64 de biți). Are nevoie de WebView2 Runtime, pe care îl au deja Windows 11 și un Windows 10 actualizat.

Ca să te asiguri că fișierul este cel oficial, compară hash-ul lui SHA-256 cu cel din notele lansării și din `SHA256SUMS.txt`:

```powershell
(Get-FileHash .\ValorantCM.exe -Algorithm SHA256).Hash.ToLower()
```

Aplicația poate face aceeași verificare singură: **Despre** → **Compară cu lansarea de pe GitHub**.

## Înainte să începi

- **Riot Client** trebuie să fie pornit și conectat la un cont. Cardul din partea de sus a barei laterale arată contul conectat și dacă Riot Client este conectat.
- **VALORANT** trebuie să fie închis cât timp se schimbă setările: la ieșire, jocul își scrie la loc propriile setări. Riot Client poate rămâne deschis.
- Un cont apare în aplicație după ce a pornit VALORANT pe acest PC cel puțin o dată.

## Salvează-ți setările

![Salvarea setărilor ca configurație](screenshots/ro/save.webp)

1. Deschide **Configurații** și apasă **Salvează setările curente**.
2. Dă configurației un nume sau lasă câmpul gol, iar ea va primi numele contului și data.
3. La **Ce salvezi** debifează categoriile pe care nu le vrei în configurație.
4. Apasă **Salvează configurația**.

Poți salva și setările oricărui alt cont de pe acest PC: **Conturi** → **Salvează ca configurație**. Pentru contul conectat, instantaneul vine din cloud-ul Riot, iar pentru celelalte din copia setărilor lor de pe acest PC (de la ultima sesiune de aici).

## Vizualizarea și editarea unei configurații

![O configurație în fila Cătare](screenshots/ro/config.webp)

O configurație se deschide în aceleași file ca setările jocului: **General**, **Comenzi**, **Cătare**, **Video** și **Audio**, cu valori ușor de citit în loc de numere brute. O valoare diferită de cea implicită a jocului are lângă ea o pictogramă de resetare: **Revino la valoarea implicită a jocului**.

- Chip-urile de sub **În această configurație:** arată ce categorii include configurația. Debifează una ca să lași acele setări în pace când configurația este aplicată.
- Schimbă orice valoare și configurația trece în modul de editare. Jos apasă **Salvează modificările**, **Salvează ca copie** sau **Renunță**.
- **Cătare**: fiecare profil de cătare, cu previzualizare în timp real. **Duplică** copiază un profil, **Șterge profilul** îl elimină, **Setează ca cătare selectată** o alege pe cea pe care o arată jocul. **Folosește opțiunile avansate** deschide cătările pentru țintire prin lunetă și pentru lunetist, ca în joc.

![Fila Comenzi](screenshots/ro/controls.webp)

- **Comenzi**: sensibilitatea și toate tastele atribuite, inclusiv cele pentru agenți individuali. Dă clic pe o tastă și apasă-o pe cea nouă (merge și un buton al mouse-ului sau un pas de rotiță). Clic dreapta pe o tastă o dezleagă, iar Esc anulează.

## Aplicarea unei configurații

![Fereastra de aplicare](screenshots/ro/apply.webp)

1. Deschide configurația și apasă **Aplică**.
2. Fereastra listează categoriile cu numărul de valori pe care le-ar schimba fiecare. **deja identic** înseamnă că nu e nimic de schimbat.
3. Apasă numărul de lângă o categorie ca să vezi fiecare valoare ca „acum → după” și debifează valorile pe care vrei să le lași cum sunt.
4. Cătările pot fie să le înlocuiască pe ale tale (**Înlocuiește cătările mele**), fie să fie adăugate la ele (**Adaugă la ale mele**, apoi bifează profilurile de adăugat).
5. Apasă **Aplică**.

Mai întâi se face o copie de rezervă a setărilor curente. Dacă rezultatul nu-ți place, apasă **Anulează** în mesajul care apare sau restaurează copia de rezervă din fila **Copii de rezervă**. Vei vedea schimbările data viitoare când pornești VALORANT.

Bine de știut:

- **Ecran** (rezoluția și modul ferestrei) depinde de monitor, așa că începe debifat când configurația vine de la alt cont.
- **Grafică** și **Ecran** sunt stocate pe acest PC, nu în cloud-ul Riot. Dacă acest PC nu are încă fișierele contului, pornește o dată VALORANT cu el.
- **Cuvinte blocate** sunt personale. Apar la **Interfață și joc** și se mută doar dacă le bifezi.

## Mai multe conturi

![Conturi pe acest PC](screenshots/ro/accounts.webp)

**Conturi** listează fiecare cont care a jucat VALORANT pe acest PC, cu cătarea și sensibilitatea lui.

Riot permite schimbarea setărilor din cloud doar pentru contul conectat în Riot Client. Ca să pui o configurație pe mai multe conturi deodată, deschide-o și apasă **Pe conturi…**, alege conturile și **Ce transferi**, apoi apasă **Sincronizează**:

- contul conectat primește totul imediat;
- celelalte conturi primesc imediat grafica și ecranul, iar restul așteaptă într-o coadă. Când te conectezi la un astfel de cont în Riot Client, aplicația (care trebuie să ruleze) aplică singură configurația.

O sincronizare nouă pentru un cont o înlocuiește pe cea care îl așteaptă. O sincronizare aflată în coadă poate fi anulată pe pagina **Conturi**.

Pictograma coșului de lângă un cont îl elimină de pe acest PC: aplicația face o copie de rezervă a fișierelor lui de setări și șterge folderul lui de setări VALORANT. Setările păstrate de Riot (cătarea, tastele atribuite, sensibilitatea și majoritatea setărilor jocului) rămân neschimbate.

## Distribuire și import

**Distribuie**, pe pagina unei configurații, face o copie pentru alte persoane:

- alege categoriile de inclus;
- **Copiază codul** pune pe clipboard un cod `VCM1-…`, **Salvează fișierul…** salvează un fișier `.vcm`.

Datele personale nu intră niciodată: dispozitivele audio, acordurile acceptate, ID-urile monitoarelor și Riot ID-ul tău. Cuvintele blocate intră doar dacă le bifezi.

Ca să adaugi configurația altcuiva, apasă **Importă** pe pagina **Configurații** și lipește codul sau alege fișierul `.vcm` (poți și să tragi fișierul în fereastră). O configurație importată intră în biblioteca ta și nimic nu se schimbă până nu o aplici. Aplicația păstrează din ea doar setările cunoscute, fiecare în categoria ei.

## Copii de rezervă

Aplicația face o copie de rezervă înainte de fiecare aplicare, sincronizare și restaurare și le păstrează pe ultimele 50 pentru fiecare cont. O copie de rezervă conține setările din cloud ale contului și fișierele lui de grafică.

**Restaurează** aduce setările contului înapoi în starea din copia de rezervă. Are nevoie ca acel cont să fie conectat în Riot Client și ca VALORANT să fie închis, iar înainte face o copie de rezervă a stării curente, deci și o restaurare poate fi anulată. **Deschide folderul** arată fișierele copiilor de rezervă.

## Setările aplicației

![Setări](screenshots/ro/settings.webp)

- **Limbă**: 26 de limbi sau limba Windows.
- **Temă**: opt teme sau **Sistem**, care urmează modul luminos sau întunecat din Windows.
- **Animații**: complete sau reduse. Cele reduse se folosesc automat când setarea Windows „Afișează animațiile” este oprită.
- **Deschide folderul de date**: configurațiile și copiile de rezervă sunt stocate în `%APPDATA%\ValorantCM`.

**Despre** arată versiunea și SHA-256 al fișierului care rulează și îl compară cu lansarea de pe GitHub.

## Ce conține o configurație

| Categorie | Ce acoperă | Stocat |
| --- | --- | --- |
| Cătări | fiecare profil de cătare și cel selectat | cloud-ul Riot |
| Mouse | sensibilitatea | cloud-ul Riot |
| Taste | tastele, inclusiv cele atribuite agenților individuali | cloud-ul Riot |
| Audio | volum, chat vocal, microfon | cloud-ul Riot |
| Interfață și joc | minihartă, statistici de performanță, alte setări | cloud-ul Riot |
| Grafică | calitate, limite de FPS, Reflex | acest PC |
| Ecran | rezoluție și modul ferestrei | acest PC |

Nu se transferă niciodată: dispozitivele audio, acordurile acceptate, alegerea monitorului și Riot ID-ul tău. Câteva opțiuni țin de contul tău Riot, nu de setările jocului (de exemplu ascunderea Riot ID-ului), așa că nici ele nu fac parte dintr-o configurație.

## Siguranță

- ValorantCM nu atinge niciodată procesul jocului sau Riot Vanguard: fără handle-uri de proces, fără citirea memoriei, fără injecție, fără drivere, fără intrări simulate. Ca să vadă dacă jocul rulează, citește doar lista numelor de procese.
- Setările sunt citite și scrise așa cum o face jocul: prin conexiunea locală a Riot Client și serviciul de setări Riot, și prin fișierele de configurare ale jocului din `%LOCALAPPDATA%\VALORANT\Saved\Config`.
- Nimic nu este trimis nicăieri, în afară de serviciile proprii ale Riot.
- Serviciul de setări nu este un API public oficial. Riot îl poate schimba oricând, iar aplicația o folosești pe propriul risc.

## Probleme frecvente

- **„Necesită Riot Client pornit și conectat”**: pornește Riot Client și conectează-te.
- **„Închide VALORANT ca să aplici”**: închide jocul. Riot Client poate rămâne deschis.
- **„niciun fișier pe acest PC”** lângă Grafică sau Ecran: contul acesta nu a jucat încă pe acest PC. Pornește o dată VALORANT cu el.
- **Contul nu apare în listă**: pornește o dată VALORANT cu el, apoi apasă **Actualizează** pe pagina **Conturi**.
- **Ceva a mers prost după o aplicare**: apasă **Anulează** sau restaurează copia de rezervă din fila **Copii de rezervă**.

## Declinarea responsabilității

ValorantCM este un instrument gratuit, neoficial, oferit „ca atare”, fără nicio garanție. Îl folosești pe propriul risc.

ValorantCM isn't endorsed by Riot Games and doesn't reflect the views or opinions of Riot Games or anyone officially involved in producing or managing Riot Games properties. Riot Games and all associated properties are trademarks or registered trademarks of Riot Games, Inc.
