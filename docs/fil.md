# ValorantCM: gabay ng user

[Pangunahing pahina](../README.md) · Filipino

Iniimbak ng ValorantCM ang mga setting mo sa VALORANT bilang mga config. Isang beses mo lang sine-save ang settings ng isang account, tapos puwede mo itong i-apply ulit sa parehong account, ilipat sa iba mo pang account, o ibahagi sa mga kaibigan bilang code o file.

## Mga nilalaman

- [Pag-download](#pag-download)
- [Bago magsimula](#bago-magsimula)
- [Pag-save ng mga setting mo](#pag-save-ng-mga-setting-mo)
- [Pagtingin at pag-edit ng config](#pagtingin-at-pag-edit-ng-config)
- [Pag-apply ng config](#pag-apply-ng-config)
- [Maraming account](#maraming-account)
- [Pagbabahagi at pag-import](#pagbabahagi-at-pag-import)
- [Mga backup](#mga-backup)
- [Mga setting ng app](#mga-setting-ng-app)
- [Laman ng isang config](#laman-ng-isang-config)
- [Kaligtasan](#kaligtasan)
- [Mga karaniwang problema](#mga-karaniwang-problema)
- [Disclaimer](#disclaimer)

## Pag-download

1. Buksan ang [pinakabagong release](https://github.com/ItzRxg3/ValorantCM/releases/latest) at i-download ang `ValorantCM.exe`.
2. Patakbuhin ito. Walang installer: isang file lang ang app, at puwede mo itong ilagay sa kahit anong folder.

Tumatakbo ito sa Windows 10 at 11 (64-bit). Kailangan nito ang WebView2 Runtime, na mayroon na sa Windows 11 at sa updated na Windows 10.

Para matiyak na opisyal ang file, ikumpara ang SHA-256 hash nito sa hash sa release notes at sa `SHA256SUMS.txt`:

```powershell
(Get-FileHash .\ValorantCM.exe -Algorithm SHA256).Hash.ToLower()
```

Kaya rin itong gawin ng app mismo: **Tungkol dito** → **Ikumpara sa release sa GitHub**.

## Bago magsimula

- Dapat tumatakbo at naka-sign in ang **Riot Client**. Ipinapakita ng card sa itaas ng sidebar ang naka-sign in na account at kung konektado ang Riot Client.
- Dapat sarado ang **VALORANT** habang binabago ang mga setting: isinusulat ulit ng laro ang sarili nitong settings kapag nag-exit ito. Puwedeng manatiling bukas ang Riot Client.
- Lumalabas ang isang account sa app kapag nakapagpatakbo na ito ng VALORANT sa PC na ito kahit isang beses.

## Pag-save ng mga setting mo

![Pag-save ng settings bilang config](screenshots/fil/save.webp)

1. Buksan ang **Mga Config** at pindutin ang **I-save ang kasalukuyang settings**.
2. Bigyan ng pangalan ang config, o iwang walang laman ang field para ipangalan ito sa account at petsa.
3. Sa ilalim ng **Ano ang ise-save**, alisin ang check sa mga kategoryang ayaw mong isama sa config.
4. Pindutin ang **I-save ang config**.

Puwede mo ring i-save ang settings ng iba pang account sa PC na ito: **Mga Account** → **I-save bilang config**. Para sa naka-sign in na account, galing sa cloud ng Riot ang snapshot; para sa iba, galing ito sa kopya ng settings nila sa PC na ito (batay sa huli nilang session dito).

## Pagtingin at pag-edit ng config

![Isang config sa tab na Crosshair](screenshots/fil/config.webp)

Bumubukas ang config sa parehong mga tab ng settings ng laro: **General**, **Controls**, **Crosshair**, **Video** at **Audio**, na may madaling basahing mga value sa halip na hilaw na numero. Ang value na iba sa default ng laro ay may reset icon sa tabi nito: **Ibalik sa default ng laro**.

- Ipinapakita ng mga chip sa ilalim ng **Sa config na ito:** kung anong mga kategorya ang kasama sa config. Alisin ang check ng isa para hindi galawin ang mga setting na iyon kapag in-apply ang config.
- Baguhin ang kahit anong value at papasok ang config sa editing mode. Pindutin ang **I-save ang mga pagbabago**, **I-save bilang kopya** o **I-discard** sa ibaba.
- **Crosshair**: bawat crosshair profile na may live preview. Kinokopya ng **I-duplicate** ang isang profile, binubura ito ng **Burahin ang profile**, at pinipili ng **Gawin itong napiling crosshair** ang ipapakita ng laro. Binubuksan ng **Gamitin ang advanced na opsyon** ang aim-down-sights at sniper na crosshair, tulad sa laro.

![Ang tab na Controls](screenshots/fil/controls.webp)

- **Controls**: sensitivity at lahat ng keybind, kasama ang mga bind para sa bawat agent. I-click ang isang key at pindutin ang bago (puwede rin ang mouse button o isang step ng wheel). I-right-click ang key para tanggalin ang bind, at kinakansela ito ng Esc.

## Pag-apply ng config

![Ang apply dialog](screenshots/fil/apply.webp)

1. Buksan ang config at pindutin ang **I-apply**.
2. Inililista ng dialog ang mga kategorya kasama ang bilang ng value na babaguhin ng bawat isa. Ang **pareho na** ay nangangahulugang walang babaguhin.
3. Pindutin ang numero sa tabi ng kategorya para makita ang bawat value bilang "ngayon → pagkatapos", at alisin ang check sa mga gusto mong panatilihin kung ano sila ngayon.
4. Puwedeng **Palitan ang mga crosshair ko** ang mga crosshair o idagdag sa mga dati mo na (**Idagdag sa akin**, tapos i-check ang mga profile na idadagdag).
5. Pindutin ang **I-apply**.

Bina-back up muna ang kasalukuyan mong settings. Kung hindi mo gusto ang resulta, pindutin ang **I-undo** sa lalabas na mensahe, o ibalik ang backup sa tab na **Mga Backup**. Makikita mo ang mga pagbabago sa susunod na pagpapatakbo mo ng VALORANT.

Mabuting malaman:

- Nakadepende sa monitor ang **Display** (resolution at window mode), kaya hindi ito naka-check sa simula kapag galing sa ibang account ang config.
- Nakaimbak sa PC na ito ang **Graphics** at **Display**, hindi sa cloud ng Riot. Kung wala pang file ang PC na ito para sa account, patakbuhin minsan ang VALORANT gamit iyon.
- Personal ang **Mga naka-mute na salita**. Nakalista ang mga ito sa ilalim ng **Interface at gameplay** at nalilipat lang kapag nilagyan mo ng check.

## Maraming account

![Mga account sa PC na ito](screenshots/fil/accounts.webp)

Inililista ng **Mga Account** ang bawat account na nakapaglaro na ng VALORANT sa PC na ito, kasama ang crosshair at sensitivity nito.

Ang cloud settings lang ng account na naka-sign in sa Riot Client ang pinapayagan ng Riot na baguhin. Para ilagay ang isang config sa maraming account nang sabay, buksan ito at pindutin ang **Sa mga account…**, piliin ang mga account at **Ano ang ililipat**, at pindutin ang **I-sync**:

- agad na nakukuha ng naka-sign in na account ang lahat;
- agad na nakukuha ng ibang account ang graphics at display, at naghihintay sa pila ang iba pa. Kapag nag-sign in ka sa ganoong account sa Riot Client, kusang ina-apply ng app (kailangan itong tumatakbo) ang config.

Pinapalitan ng bagong sync para sa isang account ang naghihintay pa para dito. Puwedeng kanselahin ang naka-queue na sync sa pahina ng **Mga Account**.

Inaalis ng bin icon sa tabi ng account ang account na iyon sa PC na ito: bina-back up ng app ang mga settings file nito at binubura ang VALORANT settings folder nito. Ang mga setting na nakaimbak sa Riot (crosshair, keybind, sensitivity at karamihan ng settings ng laro) ay hindi nagbabago.

## Pagbabahagi at pag-import

Gumagawa ng kopya para sa ibang tao ang **Ibahagi** sa pahina ng config:

- piliin ang mga kategoryang isasama;
- Inilalagay ng **Kopyahin ang code** ang isang `VCM1-…` code sa clipboard, at sine-save ng **I-save ang file…** ang isang `.vcm` file.

Hindi kailanman isinasama ang personal na data: audio devices, tinanggap na agreement, monitor ID at ang Riot ID mo. Isinasama lang ang mga naka-mute na salita kapag nilagyan mo ng check.

Para magdagdag ng config ng iba, pindutin ang **Mag-import** sa pahina ng **Mga Config** at i-paste ang code, o piliin ang `.vcm` file (puwede mo ring i-drag ang file sa window). Napupunta sa library mo ang na-import na config at walang magbabago hangga't hindi mo ito in-a-apply. Ang mga kilalang setting lang ang itinatabi ng app mula rito, bawat isa sa sarili nitong kategorya.

## Mga backup

Gumagawa ang app ng backup bago ang bawat apply, sync at pagbabalik, at itinatago ang huling 50 para sa bawat account. Laman ng backup ang cloud settings ng account at ang mga graphics file nito.

Ibinabalik ng **Ibalik** ang settings ng account sa estado ng backup. Kailangan nitong naka-sign in ang account sa Riot Client at sarado ang VALORANT, at bina-back up muna nito ang kasalukuyang estado, kaya puwede ring i-undo ang pagbabalik. Ipinapakita ng **Buksan ang folder** ang mga backup file.

## Mga setting ng app

![Mga setting](screenshots/fil/settings.webp)

- **Wika**: 26 na wika, o ang wika ng Windows.
- **Tema**: walong tema, o **Sistema** na sumusunod sa light o dark mode ng Windows.
- **Mga animation**: buo o bawas. Kusang ginagamit ang bawas kapag naka-off ang “Ipakita ang mga animation” ng Windows.
- **Buksan ang data folder**: nakaimbak ang mga config at backup sa `%APPDATA%\ValorantCM`.

Ipinapakita ng **Tungkol dito** ang bersyon at ang SHA-256 ng tumatakbong file, at kinukumpara ito sa release sa GitHub.

## Laman ng isang config

| Kategorya | Ano ang saklaw | Saan nakaimbak |
| --- | --- | --- |
| Mga crosshair | bawat crosshair profile at ang napili | cloud ng Riot |
| Mouse | sensitivity | cloud ng Riot |
| Keybinds | mga key, kasama ang mga bind para sa bawat agent | cloud ng Riot |
| Tunog | volume, voice chat, mikropono | cloud ng Riot |
| Interface at gameplay | minimap, performance stats, iba pang setting | cloud ng Riot |
| Graphics | kalidad, FPS limit, Reflex | PC na ito |
| Display | resolution at window mode | PC na ito |

Hindi kailanman inililipat: audio devices, tinanggap na agreement, ang pagpili ng monitor at ang Riot ID mo. May ilang opsyon na pag-aari ng Riot account mo at hindi ng settings ng laro (halimbawa, ang pagtatago ng Riot ID), kaya hindi rin sila bahagi ng config.

## Kaligtasan

- Hindi kailanman ginagalaw ng ValorantCM ang process ng laro o ang Riot Vanguard: walang process handle, walang pagbasa ng memory, walang injection, walang driver, walang simulated input. Para malaman kung tumatakbo ang laro, ang listahan lang ng mga pangalan ng process ang binabasa nito.
- Binabasa at isinusulat ang mga setting sa parehong paraan ng laro: sa pamamagitan ng lokal na koneksyon ng Riot Client at ng settings service ng Riot, at ng mga config file ng laro sa `%LOCALAPPDATA%\VALORANT\Saved\Config`.
- Walang ipinapadala kahit saan maliban sa sariling mga serbisyo ng Riot.
- Hindi opisyal na pampublikong API ang settings service. Puwede itong baguhin ng Riot anumang oras, at ginagamit mo ang app sa sarili mong panganib.

## Mga karaniwang problema

- **"Kailangang tumatakbo at naka-sign in ang Riot Client"**: patakbuhin ang Riot Client at mag-sign in.
- **"Isara ang VALORANT para mag-apply"**: lumabas sa laro. Puwedeng manatiling bukas ang Riot Client.
- **"walang file sa PC na ito"** sa tabi ng Graphics o Display: hindi pa naglalaro sa PC na ito ang account na ito. Patakbuhin minsan ang VALORANT gamit iyon.
- **Wala sa listahan ang account**: patakbuhin minsan ang VALORANT gamit iyon, tapos pindutin ang **I-refresh** sa pahina ng **Mga Account**.
- **May nagkamali pagkatapos mag-apply**: pindutin ang **I-undo**, o ibalik ang backup mula sa tab na **Mga Backup**.

## Disclaimer

Ang ValorantCM ay libre at hindi opisyal na tool na ibinibigay nang "as is", walang anumang warranty. Ginagamit mo ito sa sarili mong panganib.

ValorantCM isn't endorsed by Riot Games and doesn't reflect the views or opinions of Riot Games or anyone officially involved in producing or managing Riot Games properties. Riot Games and all associated properties are trademarks or registered trademarks of Riot Games, Inc.
