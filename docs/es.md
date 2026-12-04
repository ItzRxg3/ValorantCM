# ValorantCM: guía de usuario

[Página principal](../README.md) · Español

ValorantCM guarda tus ajustes de VALORANT como configs. Guardas los ajustes de una cuenta una vez y luego los aplicas a la misma cuenta, los pasas a tus otras cuentas o los compartes con amigos como código o como archivo.

## Contenido

- [Descargar](#descargar)
- [Antes de empezar](#antes-de-empezar)
- [Guardar tus ajustes](#guardar-tus-ajustes)
- [Ver y editar una config](#ver-y-editar-una-config)
- [Aplicar una config](#aplicar-una-config)
- [Varias cuentas](#varias-cuentas)
- [Compartir e importar](#compartir-e-importar)
- [Copias de seguridad](#copias-de-seguridad)
- [Ajustes de la app](#ajustes-de-la-app)
- [Qué incluye una config](#qué-incluye-una-config)
- [Seguridad](#seguridad)
- [Problemas frecuentes](#problemas-frecuentes)
- [Aviso legal](#aviso-legal)

## Descargar

1. Abre la [última versión](https://github.com/ItzRxg3/ValorantCM/releases/latest) y descarga `ValorantCM.exe`.
2. Ejecútalo. No hay instalador: la app es un solo archivo y puedes guardarlo en cualquier carpeta.

Funciona en Windows 10 y 11 (64 bits). Necesita WebView2 Runtime, que Windows 11 y un Windows 10 actualizado ya incluyen.

Para comprobar que el archivo es el oficial, compara su hash SHA-256 con el de las notas de la versión y el de `SHA256SUMS.txt`:

```powershell
(Get-FileHash .\ValorantCM.exe -Algorithm SHA256).Hash.ToLower()
```

La app también puede hacer esta comprobación por sí sola: **Acerca de** → **Comprobar con la versión de GitHub**.

## Antes de empezar

- **Riot Client** debe estar abierto y con la sesión iniciada. La tarjeta de la parte superior de la barra lateral muestra la cuenta con sesión iniciada y si Riot Client está conectado.
- **VALORANT** debe estar cerrado mientras se cambian los ajustes: el juego vuelve a escribir sus propios ajustes al salir. Riot Client puede seguir abierto.
- Una cuenta aparece en la app después de haber iniciado VALORANT al menos una vez en este PC.

## Guardar tus ajustes

![Guardar los ajustes como config](screenshots/es/save.webp)

1. Abre **Configs** y pulsa **Guardar ajustes actuales**.
2. Ponle un nombre a la config, o deja el campo vacío para que se llame como la cuenta y la fecha.
3. En **Qué guardar**, desmarca las categorías que no quieras en la config.
4. Pulsa **Guardar config**.

También puedes guardar los ajustes de cualquier otra cuenta de este PC: **Cuentas** → **Guardar como config**. Para la cuenta con sesión iniciada, la instantánea sale de la nube de Riot; para las demás, de la copia de sus ajustes en este PC (tal como estaban en su última sesión aquí).

## Ver y editar una config

![Una config en la pestaña Mira](screenshots/es/config.webp)

Una config se abre en las mismas pestañas que los ajustes del juego: **General**, **Controles**, **Mira**, **Vídeo** y **Audio**, con valores legibles en lugar de números sin procesar. Un valor que difiere del predeterminado del juego lleva al lado un icono de restablecer: **Volver al valor predeterminado del juego**.

- Los chips junto a **En esta config:** muestran qué categorías incluye la config. Desmarca una para dejar esos ajustes como están al aplicar la config.
- Cambia cualquier valor y la config pasa al modo de edición. Pulsa abajo **Guardar cambios**, **Guardar como copia** o **Descartar**.
- **Mira**: todos los perfiles de mira con vista previa en vivo. **Duplicar** copia un perfil, **Eliminar perfil** lo quita y **Establecer como mira seleccionada** elige la que muestra el juego. **Usar opciones avanzadas** abre las miras de apuntar y de francotirador, como en el juego.

![La pestaña Controles](screenshots/es/controls.webp)

- **Controles**: sensibilidad y todas las teclas, incluidas las de agentes concretos. Haz clic en una tecla y pulsa la nueva (también vale un botón del ratón o un paso de la rueda). Con clic derecho en una tecla se desasigna, y Esc cancela.

## Aplicar una config

![El cuadro de aplicar](screenshots/es/apply.webp)

1. Abre la config y pulsa **Aplicar**.
2. El cuadro muestra las categorías con el número de valores que cambiaría cada una. **ya es igual** significa que no hay nada que cambiar.
3. Pulsa el número junto a una categoría para ver cada valor como «ahora → después», y desmarca los que quieras dejar como están.
4. Las miras pueden **Reemplazar mis miras** o añadirse a las tuyas (**Añadir a las mías**, y luego marca los perfiles que quieras añadir).
5. Pulsa **Aplicar**.

Primero se hace una copia de seguridad de tus ajustes actuales. Si no te gusta el resultado, pulsa **Deshacer** en el mensaje que aparece, o restaura la copia en la pestaña **Copias de seguridad**. Verás los cambios la próxima vez que inicies VALORANT.

Conviene saber:

- **Pantalla** (resolución y modo de ventana) depende del monitor, así que empieza desmarcada cuando la config viene de otra cuenta.
- **Gráficos** y **Pantalla** se guardan en este PC, no en la nube de Riot. Si este PC aún no tiene archivos de la cuenta, inicia VALORANT con ella una vez.
- Las **Palabras silenciadas** son personales. Aparecen en **Interfaz y jugabilidad** y solo se pasan si las marcas.

## Varias cuentas

![Cuentas en este PC](screenshots/es/accounts.webp)

**Cuentas** lista todas las cuentas que han jugado a VALORANT en este PC, con su mira y su sensibilidad.

Riot solo permite cambiar los ajustes en la nube de la cuenta que tiene la sesión iniciada en Riot Client. Para poner una config en varias cuentas a la vez, ábrela y pulsa **A cuentas…**, elige las cuentas y qué transferir, y pulsa **Sincronizar**:

- la cuenta con sesión iniciada recibe todo al instante;
- las demás cuentas reciben los gráficos y la pantalla al instante, y el resto espera en una cola. Cuando inicies sesión en una de esas cuentas en Riot Client, la app (tiene que estar abierta) aplica la config por sí sola.

Una sincronización nueva para una cuenta sustituye a la que la está esperando. Una sincronización en cola se puede cancelar en la página **Cuentas**.

El icono de la papelera junto a una cuenta la quita de este PC: la app hace una copia de seguridad de sus archivos de ajustes y borra su carpeta de ajustes de VALORANT. Los ajustes guardados en Riot (mira, teclas, sensibilidad y la mayoría de los ajustes del juego) se quedan como están.

## Compartir e importar

**Compartir**, en la página de una config, crea una copia para otras personas:

- elige las categorías que quieres incluir;
- **Copiar código** pone un código `VCM1-…` en el portapapeles, y **Guardar archivo…** guarda un archivo `.vcm`.

Los datos personales nunca se incluyen: dispositivos de audio, acuerdos aceptados, ID de monitor y tu Riot ID. Las palabras silenciadas solo se incluyen si las marcas.

Para añadir la config de otra persona, pulsa **Importar** en la página **Configs** y pega el código, o elige el archivo `.vcm` (también puedes arrastrarlo a la ventana). Una config importada pasa a tu biblioteca y no cambia nada hasta que la apliques. La app solo conserva de ella los ajustes conocidos, cada uno en su categoría.

## Copias de seguridad

La app hace una copia de seguridad antes de cada aplicación, sincronización y restauración, y conserva las últimas 50 de cada cuenta. Una copia incluye los ajustes en la nube de la cuenta y sus archivos de gráficos.

**Restaurar** devuelve los ajustes de la cuenta al estado de la copia. Necesita que esa cuenta tenga la sesión iniciada en Riot Client y que VALORANT esté cerrado. Antes se guarda una copia del estado actual, así que una restauración también se puede deshacer. **Abrir carpeta** muestra los archivos de las copias.

## Ajustes de la app

![Ajustes](screenshots/es/settings.webp)

- **Idioma**: 26 idiomas, o el idioma de Windows.
- **Tema**: ocho temas, o **Sistema** para seguir el modo claro u oscuro de Windows.
- **Animaciones**: completas o reducidas. Las reducidas se usan solas cuando «Mostrar animaciones» está desactivado en Windows.
- **Abrir carpeta de datos**: las configs y las copias de seguridad se guardan en `%APPDATA%\ValorantCM`.

**Acerca de** muestra la versión y el SHA-256 del archivo en ejecución, y lo compara con la versión de GitHub.

## Qué incluye una config

| Categoría | Qué abarca | Dónde se guarda |
| --- | --- | --- |
| Miras | todos los perfiles de mira y el seleccionado | nube de Riot |
| Ratón | sensibilidad | nube de Riot |
| Teclas | teclas, incluidas las de agentes concretos | nube de Riot |
| Audio | volumen, chat de voz, micrófono | nube de Riot |
| Interfaz y jugabilidad | minimapa, estadísticas de rendimiento, otros ajustes | nube de Riot |
| Gráficos | calidad, límites de FPS, Reflex | este PC |
| Pantalla | resolución y modo de ventana | este PC |

Nunca se transfieren: los dispositivos de audio, los acuerdos aceptados, la elección de monitor y tu Riot ID. Algunas opciones pertenecen a tu cuenta de Riot y no a los ajustes del juego (por ejemplo, ocultar tu Riot ID), así que tampoco forman parte de una config.

## Seguridad

- ValorantCM nunca toca el proceso del juego ni Riot Vanguard: ni identificadores de proceso, ni lectura de memoria, ni inyección, ni controladores, ni entrada simulada. Para saber si el juego está en marcha, solo lee la lista de nombres de procesos.
- Los ajustes se leen y se escriben como lo hace el juego: a través de la conexión local de Riot Client y del servicio de ajustes de Riot, y a través de los archivos de configuración del juego en `%LOCALAPPDATA%\VALORANT\Saved\Config`.
- No se envía nada a ningún sitio, salvo a los servicios propios de Riot.
- El servicio de ajustes no es una API pública oficial. Riot puede cambiarlo en cualquier momento, y usas la app bajo tu propia responsabilidad.

## Problemas frecuentes

- **«Requiere Riot Client abierto y con sesión iniciada»**: abre Riot Client e inicia sesión.
- **«Cierra VALORANT para aplicar»**: sal del juego. Riot Client puede seguir abierto.
- **«no hay archivos en este PC»** junto a Gráficos o Pantalla: esta cuenta aún no ha jugado en este PC. Inicia VALORANT con ella una vez.
- **La cuenta no aparece en la lista**: inicia VALORANT con ella una vez y luego pulsa **Actualizar** en la página **Cuentas**.
- **Algo salió mal después de aplicar**: pulsa **Deshacer**, o restaura la copia desde la pestaña **Copias de seguridad**.

## Aviso legal

ValorantCM es una herramienta gratuita y no oficial, proporcionada «tal cual», sin ninguna garantía. La usas bajo tu propia responsabilidad.

ValorantCM isn't endorsed by Riot Games and doesn't reflect the views or opinions of Riot Games or anyone officially involved in producing or managing Riot Games properties. Riot Games and all associated properties are trademarks or registered trademarks of Riot Games, Inc.
