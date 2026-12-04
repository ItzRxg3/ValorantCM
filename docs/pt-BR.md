# ValorantCM: guia do usuário

[Página principal](../README.md) · Português (Brasil)

O ValorantCM guarda suas configurações do VALORANT como configs. Você salva as configurações de uma conta uma vez e depois as aplica à mesma conta, passa para suas outras contas ou compartilha com amigos como código ou arquivo.

## Sumário

- [Baixar](#baixar)
- [Antes de começar](#antes-de-começar)
- [Salvar suas configurações](#salvar-suas-configurações)
- [Ver e editar uma config](#ver-e-editar-uma-config)
- [Aplicar uma config](#aplicar-uma-config)
- [Várias contas](#várias-contas)
- [Compartilhar e importar](#compartilhar-e-importar)
- [Backups](#backups)
- [Configurações do app](#configurações-do-app)
- [O que uma config contém](#o-que-uma-config-contém)
- [Segurança](#segurança)
- [Problemas comuns](#problemas-comuns)
- [Aviso legal](#aviso-legal)

## Baixar

1. Abra a [versão mais recente](https://github.com/ItzRxg3/ValorantCM/releases/latest) e baixe o `ValorantCM.exe`.
2. Execute-o. Não há instalador: o app é um único arquivo e você pode guardá-lo em qualquer pasta.

Ele roda no Windows 10 e 11 (64 bits). Precisa do WebView2 Runtime, que o Windows 11 e um Windows 10 atualizado já têm.

Para ter certeza de que o arquivo é o oficial, compare o hash SHA-256 dele com o das notas da versão e o do `SHA256SUMS.txt`:

```powershell
(Get-FileHash .\ValorantCM.exe -Algorithm SHA256).Hash.ToLower()
```

O app também consegue fazer essa verificação sozinho: **Sobre** → **Verificar com a versão do GitHub**.

## Antes de começar

- O **Riot Client** precisa estar aberto e conectado. O cartão no topo da barra lateral mostra a conta conectada e se o Riot Client está ligado.
- O **VALORANT** precisa estar fechado enquanto as configurações são alteradas: o jogo grava de volta as próprias configurações ao sair. O Riot Client pode ficar aberto.
- Uma conta aparece no app depois de ter aberto o VALORANT pelo menos uma vez neste PC.

## Salvar suas configurações

![Salvando configurações como config](screenshots/pt-BR/save.webp)

1. Abra **Configs** e clique em **Salvar configurações atuais**.
2. Dê um nome à config ou deixe o campo vazio para que ela receba o nome da conta e a data.
3. Em **O que salvar**, desmarque as categorias que você não quer na config.
4. Clique em **Salvar config**.

Você também pode salvar as configurações de qualquer outra conta deste PC: **Contas** → **Salvar como config**. Para a conta conectada, o instantâneo vem da nuvem da Riot; para as outras, da cópia das configurações delas neste PC (como estavam na última sessão aqui).

## Ver e editar uma config

![Uma config na aba Mira](screenshots/pt-BR/config.webp)

Uma config abre nas mesmas abas das configurações do jogo: **Geral**, **Controles**, **Mira**, **Vídeo** e **Áudio**, com valores legíveis em vez de números brutos. Um valor diferente do padrão do jogo tem um ícone de redefinir ao lado: **Voltar ao padrão do jogo**.

- Os chips ao lado de **Nesta config:** mostram quais categorias a config inclui. Desmarque uma para deixar essas configurações como estão quando a config for aplicada.
- Altere qualquer valor e a config entra no modo de edição. Clique embaixo em **Salvar alterações**, **Salvar como cópia** ou **Descartar**.
- **Mira**: todos os perfis de mira com pré-visualização ao vivo. **Duplicar** copia um perfil, **Excluir perfil** o remove e **Definir como mira selecionada** escolhe a que o jogo mostra. **Usar opções avançadas** abre as miras de mirar e de sniper, como no jogo.

![A aba Controles](screenshots/pt-BR/controls.webp)

- **Controles**: sensibilidade e todas as teclas, incluindo as de agentes específicos. Clique em uma tecla e aperte a nova (um botão do mouse ou um movimento da roda também serve). Clique com o botão direito em uma tecla para desvinculá-la, e Esc cancela.

## Aplicar uma config

![A janela de aplicar](screenshots/pt-BR/apply.webp)

1. Abra a config e clique em **Aplicar**.
2. A janela lista as categorias com o número de valores que cada uma alteraria. **já é igual** significa que não há nada a mudar.
3. Clique no número ao lado de uma categoria para ver cada valor como “agora → depois” e desmarque os que você quer manter como estão.
4. As miras podem **Substituir minhas miras** ou ser adicionadas às suas (**Adicionar às minhas** e depois marque os perfis a adicionar).
5. Clique em **Aplicar**.

Suas configurações atuais passam por um backup antes. Se não gostar do resultado, clique em **Desfazer** na mensagem que aparece ou restaure o backup na aba **Backups**. Você verá as mudanças na próxima vez que abrir o VALORANT.

Bom saber:

- **Tela** (resolução e modo de janela) depende do monitor, por isso começa desmarcada quando a config vem de outra conta.
- **Gráficos** e **Tela** ficam guardados neste PC, não na nuvem da Riot. Se este PC ainda não tem arquivos da conta, abra o VALORANT com ela uma vez.
- As **Palavras silenciadas** são pessoais. Elas ficam em **Interface e jogabilidade** e só são passadas se você marcá-las.

## Várias contas

![Contas neste PC](screenshots/pt-BR/accounts.webp)

**Contas** lista todas as contas que já jogaram VALORANT neste PC, com a mira e a sensibilidade de cada uma.

A Riot só permite alterar as configurações na nuvem da conta conectada ao Riot Client. Para colocar uma config em várias contas de uma vez, abra-a e clique em **Para contas…**, escolha as contas e o que transferir e clique em **Sincronizar**:

- a conta conectada recebe tudo na hora;
- as outras contas recebem gráficos e tela na hora, e o resto espera em uma fila. Quando você entrar em uma dessas contas no Riot Client, o app (ele precisa estar aberto) aplica a config sozinho.

Uma nova sincronização para uma conta substitui a que está esperando por ela. Uma sincronização na fila pode ser cancelada na página **Contas**.

O ícone de lixeira ao lado de uma conta a remove deste PC: o app faz backup dos arquivos de configurações dela e apaga a pasta de configurações do VALORANT dela. As configurações guardadas na Riot (mira, teclas, sensibilidade e a maioria das configurações do jogo) permanecem como estão.

## Compartilhar e importar

**Compartilhar**, na página de uma config, cria uma cópia para outras pessoas:

- escolha as categorias a incluir;
- **Copiar código** coloca um código `VCM1-…` na área de transferência, e **Salvar arquivo…** salva um arquivo `.vcm`.

Dados pessoais nunca entram: dispositivos de áudio, termos aceitos, IDs de monitor e seu Riot ID. As palavras silenciadas só entram se você as marcar.

Para adicionar a config de outra pessoa, clique em **Importar** na página **Configs** e cole o código, ou escolha o arquivo `.vcm` (você também pode arrastar o arquivo para a janela). Uma config importada vai para a sua biblioteca e nada muda até você aplicá-la. O app guarda dela apenas as configurações conhecidas, cada uma em sua categoria.

## Backups

O app faz um backup antes de cada aplicação, sincronização e restauração, e guarda os últimos 50 de cada conta. Um backup contém as configurações da conta na nuvem e os arquivos de gráficos dela.

**Restaurar** devolve as configurações da conta ao estado do backup. Para isso, a conta precisa estar conectada ao Riot Client e o VALORANT fechado. O estado atual passa por backup antes, então uma restauração também pode ser desfeita. **Abrir pasta** mostra os arquivos de backup.

## Configurações do app

![Configurações](screenshots/pt-BR/settings.webp)

- **Idioma**: 26 idiomas ou o idioma do Windows.
- **Tema**: oito temas ou **Sistema**, que segue o modo claro ou escuro do Windows.
- **Animações**: completas ou reduzidas. As reduzidas são usadas automaticamente quando “Mostrar animações” está desativado no Windows.
- **Abrir pasta de dados**: configs e backups ficam em `%APPDATA%\ValorantCM`.

**Sobre** mostra a versão e o SHA-256 do arquivo em execução e o verifica com a versão do GitHub.

## O que uma config contém

| Categoria | O que cobre | Onde fica |
| --- | --- | --- |
| Miras | todos os perfis de mira e o selecionado | nuvem da Riot |
| Mouse | sensibilidade | nuvem da Riot |
| Teclas | teclas, incluindo as de agentes específicos | nuvem da Riot |
| Áudio | volume, chat de voz, microfone | nuvem da Riot |
| Interface e jogabilidade | minimapa, estatísticas de desempenho, outras configurações | nuvem da Riot |
| Gráficos | qualidade, limites de FPS, Reflex | este PC |
| Tela | resolução e modo de janela | este PC |

Nunca são transferidos: dispositivos de áudio, termos aceitos, a escolha do monitor e seu Riot ID. Algumas opções pertencem à sua conta Riot e não às configurações do jogo (por exemplo, ocultar seu Riot ID), então também não fazem parte de uma config.

## Segurança

- O ValorantCM nunca mexe no processo do jogo nem no Riot Vanguard: sem handles de processo, sem leitura de memória, sem injeção, sem drivers, sem entrada simulada. Para saber se o jogo está aberto, ele só lê a lista de nomes de processos.
- As configurações são lidas e gravadas como o próprio jogo faz: pela conexão local do Riot Client e pelo serviço de configurações da Riot, e pelos arquivos de configuração do jogo em `%LOCALAPPDATA%\VALORANT\Saved\Config`.
- Nada é enviado a lugar nenhum, exceto aos serviços da própria Riot.
- O serviço de configurações não é uma API pública oficial. A Riot pode alterá-lo a qualquer momento, e você usa o app por sua conta e risco.

## Problemas comuns

- **“Requer o Riot Client aberto e conectado”**: abra o Riot Client e entre na conta.
- **“Feche o VALORANT para aplicar”**: saia do jogo. O Riot Client pode ficar aberto.
- **“sem arquivos neste PC”** ao lado de Gráficos ou Tela: essa conta ainda não jogou neste PC. Abra o VALORANT com ela uma vez.
- **A conta não aparece na lista**: abra o VALORANT com ela uma vez e depois clique em **Atualizar** na página **Contas**.
- **Algo deu errado depois de aplicar**: clique em **Desfazer** ou restaure o backup na aba **Backups**.

## Aviso legal

O ValorantCM é uma ferramenta gratuita e não oficial, fornecida “como está”, sem qualquer garantia. Você a usa por sua conta e risco.

ValorantCM isn't endorsed by Riot Games and doesn't reflect the views or opinions of Riot Games or anyone officially involved in producing or managing Riot Games properties. Riot Games and all associated properties are trademarks or registered trademarks of Riot Games, Inc.
