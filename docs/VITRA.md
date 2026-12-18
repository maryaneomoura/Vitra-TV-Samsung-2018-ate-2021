# Vitra — Interface Smart TV (Home Experience)

Launcher para a Samsung UN50NU7100 (2018, Tizen 4.0), construído como aplicação web interativa.
Versão **v3**, de 18/12/2026, feita a partir da especificação "Home Experience" e da imagem de referência.

> Situação: testado no navegador do Mac. **Ainda não foi instalado na TV** e não mexe no Smart Hub.

---

## 1. Visão geral

- Estética futurista e cinematográfica: vidro translúcido (glassmorphism), foco em azul elétrico, fundo espacial.
- Composição 16:9 projetada em 1920×1080 (metade da referência 4K) e escalada para 3840×2160, 2560×1440, 1920×1080 e 1366×768, mantendo a mesma hierarquia.
- Navegação completa por controle remoto e teclado (setas, Enter, Voltar/Esc, Backspace), além de clique.
- Interface em português do Brasil, com horário de Brasília (America/Sao_Paulo).

### Paleta

| Uso | Cor |
|---|---|
| Preto profundo | `#080B14` |
| Azul-marinho | `#101A35` |
| Azul elétrico (foco, progresso) | `#168BFF` |
| Azul luminoso | `#55B5FF` |
| Branco | `#FFFFFF` |
| Cinza-claro | `#C9CED8` |
| Roxo | `#6845A8` |
| Rosa | `#E56B9A` |
| Laranja | `#FF8749` |

---

## 2. Estrutura da tela

| Região | Conteúdo |
|---|---|
| Topo esquerdo | Relógio (horário real) e data, ex.: "Sex, 18 de Dezembro" |
| Topo direito | Pesquisa, Wi-Fi e perfil (círculo azul com silhueta) |
| Menu lateral | Início, Apps, Filmes e Séries, TV ao Vivo, Jogos, Música, Configurações |
| Banner central | Carrossel com 5 slides: "SAMSUNG TV Plus / Descubra novos mundos / Assistir agora" |
| Cards à direita | Clima (Porto Alegre) e Entradas (HDMI 1) |
| Seus Aplicativos | Netflix, Prime Video, Disney+, YouTube, HBO Max, Globoplay, Apple TV, Paramount+, Samsung TV Plus |
| Continuar assistindo | The Last of Us, Fallout, House of the Dragon, Ruptura, O Problema dos 3 Corpos |

---

## 3. Funcionalidades

### Relógio e data
Usam o relógio do aparelho convertido para o horário de Brasília (UTC−3, já que o Brasil não tem horário de verão) e se atualizam a cada segundo. Nada fica fixo no código.

### Menu lateral
O item ativo tem fundo azul-escuro, contorno azul elétrico e brilho. Enter abre a seção correspondente, e a seção aberta fica salva para a próxima vez.

### Banner (carrossel)
- Cada slide tem arte, plataforma, título, subtítulo, botão e destino (abrir um app ou um conteúdo).
- Troca sozinho no intervalo escolhido em Configurações (desligado, 5, 8, 12 ou 20 s).
- **Para** quando recebe foco, quando uma janela está aberta ou quando outra página está visível.
- Muda de slide pelos indicadores (setas ou clique) e pelos botões Canal +/−.

### Clima
- Cidade padrão: **Porto Alegre, RS**. A cidade pode ser trocada em Configurações.
- Fonte: Open-Meteo, gratuito e sem chave. O serviço recebe só as coordenadas da cidade.
- Estados: *carregando*, *atualizado às HH:MM*, *sem conexão* (mostra a última leitura) e *demonstração* (quando nunca houve resposta, com o aviso visível no card).
- Atualiza a cada 15 minutos ou ao apertar OK no card.

### Entradas
Lista HDMI 1, HDMI 2, HDMI 3, USB e TV como **demonstração**. A escolha fica salva no Vitra, mas a entrada física da TV não é trocada, porque isso exige integração com o hardware.

### Seus Aplicativos
- Cada app tem nome, logotipo (o nome escrito nas cores da marca), cor, destino web, ID do app na TV, estado instalado ou não, ordem e se aparece na tela inicial.
- OK abre os detalhes do app, com as opções Abrir, Adicionar ou remover da tela inicial, Mover, Marcar como instalado ou não instalado e Fechar.
- **Mover:** use ← → para mudar a posição e OK para concluir.
- Também é possível criar atalhos próprios para sites.
- O estado "Instalado" vem da lista lida da TV em 18/12. Na TV, ele é conferido com `tizen.application.getAppsInfo`.
- Na TV, Abrir usa `tizen.application.launch`. No Mac, abre o site em nova aba.

### Continuar assistindo
É o componente principal. Ver o modelo de dados na seção 4.
- Os cards mostram a capa, o título, a marca da plataforma e uma barra de progresso.
- Com foco, o card mostra o botão "Continuar", a plataforma, o episódio, o tempo restante e o último acesso.
- OK abre os detalhes, com Continuar, Marcar como concluído, Remover da lista, Abrir no serviço e Fechar.
- **Player de reprodução simulada:**
  - controles: velocidades 1×, 10× e 60×, voltar ou avançar 30 s, Concluir e "Sair e salvar";
  - teclas de mídia do controle: play, pause, stop, avançar e voltar;
  - a cada segundo atualiza `watchedTime`, recalcula `progress`, grava `lastWatchedAt`, reordena a lista e salva.
- Ao chegar a 100%, o status passa para `completed` e o conteúdo vai para "Assistidos", na página Filmes e Séries.
- Na página Filmes e Séries também dá para adicionar novos títulos à demonstração: Arcane, O Urso, Silo, Reacher e Duna: A Profecia.

### Pesquisa
A pesquisa busca em aplicativos, filmes e séries, canais e jogos, ignorando acentos. Sem nada digitado, mostra sugestões.

### Perfil
Guarda o nome, a cor do avatar e a preferência de mostrar ou não o "Continuar assistindo".

### Wi-Fi
Mostra só o que dá para saber de verdade:
- se o aparelho está online;
- quando a internet respondeu pela última vez;
- na TV, o nome da rede e o sinal, se o sistema informar.

Nenhuma conexão é simulada.

### Configurações
Inclui:
- tema visual: Nebulosa, Aurora, Brasa ou Oceano;
- intensidade da transparência;
- animações;
- velocidade do carrossel;
- cidade do clima;
- mostrar "Continuar assistindo";
- organização e ordem padrão dos apps;
- perfil;
- restaurar os dados demonstrativos;
- apagar todos os dados locais.

---

## 4. Modelo de dados — Continuar assistindo

| Campo | Descrição |
|---|---|
| `id` | identificador único |
| `title` | título |
| `image` / `art` | capa (arte gerada por código) |
| `platform` | id do app (netflix, hbomax, prime…) |
| `duration` | duração total, em segundos |
| `watchedTime` | tempo assistido, em segundos |
| `progress` | **calculado**: `watchedTime / duration × 100` |
| `lastWatchedAt` | data e hora do último acesso (ms) |
| `status` | `watching`, `paused` ou `completed` |
| `destinationUrl` | endereço de destino |
| `season` / `episode` | temporada e episódio |

Regras:
- `progress` é recalculado em toda gravação e nunca é digitado à mão.
- A lista é ordenada por `lastWatchedAt`, do mais recente para o mais antigo.
- Itens `completed` saem da fileira.
- Existem adaptadores para APIs futuras (`V.Contents.registerAdapter`), mas **nenhum vem registrado**, porque os serviços de streaming não oferecem o histórico a apps de terceiros.

---

## 5. Arquitetura

O código é JavaScript ES5 sem etapa de compilação, compatível com o Chromium 56 da TV: sem `backdrop-filter`, sem CSS Grid e sem `gap` em flex. Como não há `backdrop-filter`, o efeito de vidro usa o fundo já desfocado e alinhado a cada painel.

```
launcher/
├── index.html
├── css/vitra.css
└── js/
    ├── core/      util.js · storage.js (persistência) · store.js (estado reativo) · focus.js (controle remoto)
    ├── data/      apps.js · contents.js · catalog.js (banner, canais, jogos) · settings.js (padrões, cidades, entradas, clima demo)
    ├── domain/    apps.js · contents.js (regras de negócio)
    ├── services/  weather.js · network.js · launcher.js (serviços externos)
    ├── art/       kit.js · scene.js (fundo) · covers.js (capas)
    ├── ui/        icons.js · shell.js · home.js · overlays.js · player.js · pages.js
    └── main.js    inicialização e teclas
```

### Correspondência com os componentes pedidos

| Componente | Onde está |
|---|---|
| App | `js/main.js` |
| Background | `js/art/scene.js` |
| Header, Clock | `js/ui/shell.js` |
| Sidebar, NavigationItem | `js/ui/shell.js` |
| MainBanner, CarouselIndicators | `js/ui/home.js` |
| WeatherCard, InputCard | `js/ui/home.js` |
| ApplicationsSection, ApplicationCard | `js/ui/home.js` + `tileHTML` em `shell.js` |
| ContinueWatchingSection, ContentCard, ProgressBar | `js/ui/home.js` + `cardHTML` / `barHTML` em `shell.js` |
| SearchOverlay, ProfileOverlay | `js/ui/overlays.js` |
| SettingsPage | `js/ui/pages.js` |

### Persistência
Os dados ficam no `localStorage`, com o prefixo `vitra.v3.`: configurações, perfil, apps, conteúdos, entrada, página atual e última leitura do clima. Para usar um backend, basta trocar o adaptador com `V.Storage.use(V.Storage.RestAdapter(url))`, que mantém a mesma interface `load`, `save` e `clear`.

### Estado reativo
`V.Store` avisa os componentes inscritos a cada mudança, e a interface se atualiza sem recarregar a página.

---

## 6. Controle remoto

| Tecla | Ação |
|---|---|
| ← ↑ → ↓ | mover o foco (menu → banner → apps → continuar assistindo) |
| OK / Enter | selecionar |
| Voltar / Esc / Backspace | fechar janela → voltar ao Início → ir ao menu |
| Play, Pause, Stop, ⏩, ⏪ | controlar o player simulado |
| Canal + / − | trocar o slide do banner |
| Amarelo | opções do app focado |
| Azul | abrir Configurações |

O foco é sempre visível: uma lente azul com brilho e uma leve ampliação do item focado. O foco nunca desaparece; se não houver para onde ir, a lente balança.

---

## 7. O que é demonstrativo

- Histórico e progresso de "Continuar assistindo". Nenhum serviço compartilha esses dados.
- Entradas HDMI, USB e TV. A troca física não é feita.
- Canais da TV ao Vivo.
- O banner Samsung TV Plus: o app não está instalado nesta TV.
- Capas e logotipos: capas ilustradas originais e nomes nas cores das marcas, sem reproduzir imagens protegidas.

---

## 8. Como rodar

**No Mac:**
```bash
python3 -m http.server 5173 --bind 127.0.0.1 --directory launcher
```
Depois, abra `http://localhost:5173`.

**Na TV:** falta empacotar com `config.xml`, usando um ID de pacote de 10 caracteres (ex.: `VitraLnchr`), assinar com o perfil `LauncherTizen` e instalar pelo SDB. Isso só será feito com a sua autorização.

---

## 9. Próximos passos

1. Ajustes finos do visual, se necessário.
2. Empacotar e instalar na TV, com autorização.
3. Testar na TV:
   - abertura dos apps com `tizen.application.launch`;
   - lista de apps instalados;
   - teclas de mídia;
   - informação de Wi-Fi.
4. Avaliar a opção "Executar automaticamente o último app", para o Vitra abrir ao ligar a TV.

---

## Revisão v3.1 (18/12/2026)

Backup do estado anterior: `versoes/v3-antes-revisao/`.

- **Logotipos:** `js/art/logos.js` desenha em SVG as marcas das 16 plataformas (N da Netflix, sorriso da Prime Video, arco do Disney+, botão do YouTube, HBO Max, Globoplay, Apple TV, estrelas da Paramount+, Samsung TV Plus etc.) com as cores de cada marca. São versões simplificadas, para identificação. **Na TV**, o Vitra usa o ícone oficial que o próprio sistema fornece para cada app instalado (`iconPath` do `getAppsInfo`).
- **Capas:** coloque fotos 16:9 em `launcher/img/capas/` com os nomes listados em `img/capas/LEIA-ME.txt` (ex.: `the-last-of-us.jpg`). O Vitra usa a foto nos cards, no banner, nos detalhes, na busca e no player. Se faltar uma foto, entra a capa ilustrada.
- **Vidro:** o desfoque de fundo ficou mais saturado e claro, a película mais transparente, com borda iluminada, reflexo diagonal, brilho azul no menu e moldura clara no banner. Tudo continua compatível com o Chromium 56, sem usar `backdrop-filter`.
- **Composição:** ícones sólidos no menu, item selecionado azul cheio, sol ou lua grande no card de clima, card de entradas em duas linhas como na referência, selos de "não instalado" só na página Apps e fundo menos escurecido.
- **Continuar assistindo:** continua dinâmico. Ao fechar um conteúdo, o foco volta ao mesmo título mesmo depois de a fileira ser reordenada.
- **Resoluções:** abra `launcher/teste-resolucoes.html` para ver o Vitra lado a lado em 3840×2160, 2560×1440, 1920×1080 e 1366×768. O parâmetro `?full=1` simula a tela da TV (sem a legenda do Mac). Em 4K, as artes são geradas em resolução dobrada.
