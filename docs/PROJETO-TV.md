# Projeto: launcher próprio — Samsung UN50NU7100

Registro da etapa 1 (preparação e conexão). Base para os Prompts 2 a 5.
Data: 18/12/2026. Nenhuma alteração foi feita na TV até aqui.

## 1. Sistema confirmado

| Item | Valor | Fonte |
|---|---|---|
| Marca / modelo | Samsung UN50NU7100 (linha 2018) | TV (API local) + tela "Sobre esta TV" |
| Sistema | Tizen (plataforma 2018 = Tizen 4.0) | TV informa `OS = Tizen`; família de firmware KTM2 |
| Firmware | T-KTM2LUABC-1400.2 | Tela "Sobre esta TV" |
| Resolução | 3840x2160 | TV (API local) |
| Rede da TV | Wi‑Fi, IP <IP-DA-TV> | Tabela ARP do Mac (MAC sem fio da TV) |
| Modo Desenvolvedor | **Desligado** (`developerMode = 0`, `developerIP = 0.0.0.0`) | TV (API local) |

Método de conexão: **SDB (Smart Development Bridge) via Tizen Studio**, não ADB.

## 2. Computador

| Item | Valor |
|---|---|
| Sistema | macOS 26.6.2, Apple Silicon (arm64) |
| Interface usada | en0 (Wi‑Fi) |
| IPv4 do Mac | **<IP-DO-MAC>** /24 (gateway <IP-LOCAL>) |
| Tizen Studio (CLI) | **6.1 instalado** em `~/tizen-studio` (Tizen CLI 2.5.25) |
| sdb | **4.2.36** em `~/tizen-studio/tools/sdb` |
| Java | JDK embutido do Tizen, em `~/.package-manager/jdk` (nenhum Java no sistema) |
| Pacotes extras | Certificate-Manager 3.1.3, Samsung Certificate Extension 2.0.75, TV Extensions Tools 10.0, TV Web app tools 10.0 |
| Espaço usado | ~3 GB |

Desinstalar tudo: `~/tizen-studio/package-manager/package-manager-uninstaller.bin`, ou apagar
`~/tizen-studio`, `~/tizen-studio-data` e `~/.package-manager`.
| Node.js | v26.3.0 (Homebrew) — útil para o build da interface |

Mac e TV estão na mesma sub-rede (<IP-LOCAL>/24): a conexão direta é possível.

## 3. Teste de comunicação (somente leitura)

| Porta | Estado | Significado |
|---|---|---|
| ping | responde (~12 ms, alguma perda no Wi‑Fi) | TV alcançável |
| 8001 / 8002 | aberta | API local da Samsung (informações, controle remoto por rede) |
| 9197 | aberta | Descoberta na rede (DLNA/UPnP) |
| 26101 | **aberta** (desde 18/12/2026) | Porta do SDB, aberta pelo Modo Desenvolvedor |

### Conexão SDB — estabelecida em 18/12/2026

Modo Desenvolvedor: **ligado**, Host PC IP = <IP-DO-MAC> (confirmado pela TV).
`sdb connect <IP-DA-TV>:26101` → dispositivo `UN50NU7100` conectado.

Capacidades informadas pela própria TV (`sdb capability`):

| Capacidade | Valor | O que significa |
|---|---|---|
| platform_version | 4.0 | Tizen 4.0 confirmado |
| profile_name / can_launch | tv / tv-samsung | Perfil de TV Samsung |
| cpu_arch | armv7 | Processador ARM 32 bits |
| rootonoff_support | disabled | **Sem root** pelo SDB |
| intershell_support | disabled | **Sem shell interativo** na TV |
| appcmd_support | disabled | Sem comandos avançados de apps pelo SDB |
| pkgcmd_debugmode | enabled | Instalar e depurar **nossos** apps: permitido |
| secure_protocol | enabled | Conexão SDB autenticada |

Conclusão: o SDB aqui serve só para instalar, abrir e depurar o nosso launcher, como previsto.

## 4. O que é possível sem root

| Recurso | Viável? | Como |
|---|---|---|
| Instalar um app próprio (o launcher) | Sim | App web Tizen (.wgt), assinado com certificado Samsung gratuito, instalado pelo Modo Desenvolvedor |
| Interface própria, temas, organização, navegação pelo controle | Sim | HTML/CSS/JS dentro do app; setas, OK, Voltar e teclas de mídia/cores/números |
| Interface sem propaganda | Sim, **dentro do nosso launcher** | O conteúdo é todo nosso |
| Listar apps instalados | Provável | API `tizen.application.getAppsInfo()` — **confirmar no teste real** |
| Abrir outros apps (Netflix, YouTube etc.) | Provável | `tizen.application.launch()` com privilégio público `application.launch` — **confirmar app a app** |
| Abrir o launcher ao ligar a TV | Talvez | Opção do sistema "Executar automaticamente o último app" (se existir neste firmware), e o launcher fixado em 1º no Smart Hub |
| Botão **Home** abrir o nosso launcher | **Não** | A tecla Home é reservada ao sistema; apps de terceiros não podem capturá-la nem se registrar como tela inicial padrão |
| Substituir ou remover o Smart Hub | **Não** sem root | Exigiria privilégios de parceiro/plataforma da Samsung |
| Remover propaganda do Smart Hub original | Parcial | Só pelas opções de privacidade da TV (recusar anúncios personalizados) |
| Root / exploits | Não recomendado | Sem método público confiável para este modelo; risco de travar a TV e perder a garantia. Só com explicação e aprovação explícitas |

**SDB não é ADB:** o SDB numa TV de produção serve para instalar, iniciar e depurar os
*nossos* apps. Não dá shell de root, não acessa arquivos do sistema e não altera o Smart Hub.

## 5. Tecnologia escolhida

- App web Tizen (HTML, CSS, JavaScript puro, sem framework pesado): é o formato oficial,
  mais leve e rápido no hardware de 2018.
- Código compilado para JavaScript compatível com o navegador interno antigo da TV.
- Navegação espacial (foco) própria, pensada para o controle remoto.

## 6. Próximos passos e como desfazer

| Passo | Quem | Como desfazer |
|---|---|---|
| **Feito em 18/12/2026:** Ligar o Modo Desenvolvedor (Apps → digitar 1 2 3 4 5 → Ligado → IP <IP-DO-MAC> → reiniciar a TV) | Você, na TV | Mesmo menu → Desligado → reiniciar |
| ~~Instalar Tizen Studio + Java + extensões TV e Certificado Samsung no Mac~~ **Feito em 18/12/2026** | Eu, autorizado | Desinstalador ou apagar as pastas (ver seção 2) |
| **Feito em 18/12/2026:** certificado Samsung, perfil `LauncherTV` (ativo, válido até 18/12/2027, privilégio Public, DUID da TV incluído). Arquivos em `~/SamsungCertificate/LauncherTV` | Você (conta Samsung nova) | Apagar o perfil no Certificate Manager |
| **Feito:** app de teste `LnchTeste.Ola` assinado com `LauncherTV` (`build/Teste Launcher.wgt`) | Eu | — |
| **Feito:** `sdb connect <IP-DA-TV>:26101`. **Falta:** teste com um app vazio | Eu, com sua autorização | `sdb disconnect`; desinstalar o app |
| Recomendado: reservar o IP da TV no roteador (DHCP fixo) | Você | Remover a reserva |

---

# Etapa 2 — Investigação: launcher como tela inicial (18/12/2026)

Nada foi alterado na TV nesta etapa. Só leitura pelo SDB e pela API de rede.

## Comprovado na TV (leitura)

| Fato | Evidência |
|---|---|
| Plataforma interna `18_KANTME_UHD_BASIC`, tela inicial do sistema = **Eden** (Smart Hub 2018) | API de rede: `model`, `EDEN_available = true` |
| SDB sem shell: qualquer comando comum responde `closed` | `sdb shell id`, `sdb shell ls /` |
| SDB aceita só comandos restritos da Samsung (ex.: `0 applist`, `0 getduid`) | Funcionaram |
| 207 apps instalados, inclusive do sistema | `diagnostico/applist.txt` |
| Componentes de publicidade/rastreamento presentes: `adplatform.ADPlayer`, `Samsung Promotion` + `PromotionService`, `acr-service-app` (reconhecimento do que passa na tela), `TilesService`, `ContinueWatchingService`, `DisneyPlusPreviewService`, `SpotifyRecomendationsService` | `0 applist` |
| A API de rede (porta 8001) informa se um app está aberto e permite abrir apps pela rede | `GET /api/v2/applications/<id>` |
| Modo Desenvolvedor dá privilégio só **público**; root, shell e comandos avançados desativados | `sdb capability` |

## Respostas às perguntas da etapa

### 2. Abrir o launcher automaticamente ao ligar a TV
- **Autostart próprio do app (no boot):** exige privilégio *partner* da Samsung → **impossível** com o nosso certificado (Public).
- **"Executar automaticamente o último app"** (Configurações → Geral → Recursos inteligentes; depende também de "Executar Smart Hub automaticamente"): recurso oficial do sistema. Se o último app usado for o launcher, a TV liga nele. **Não comprovado ainda**: a Samsung avisa que pode não funcionar com todos os apps/modelos, e há relatos de falha.
- **Pela rede:** um dispositivo da casa (Mac, celular, Raspberry Pi) pode detectar a TV ligada e abrir o launcher via API de rede. Funciona sem root, mas depende de outro aparelho ligado.

### 3. Botão Home abrir o nosso launcher
- O Tizen só deixa um app capturar as teclas da lista `getSupportedKeys()`. A documentação oficial não inclui Home/Smart Hub, e uma tecla do sistema não pode ser registrada.
- **Prova na TV:** pendente — o app de diagnóstico lista exatamente as teclas capturáveis.
- Sem root, o máximo possível: launcher fixado na **1ª posição** da barra do Smart Hub (Home → 1 clique).
- Com root: em tese seria possível, mas não há método público confiável para este firmware e o risco é inutilizar a TV. **Não recomendado.**

### 4. Ocultar propaganda da interface original
| Método | Sem root? | Risco | Reverter |
|---|---|---|---|
| Recusar termos opcionais (anúncios por interesse, informações de visualização/ACR, recomendações) em Suporte → Termos e privacidade | Sim | Baixo; algumas recomendações somem | Aceitar de novo |
| Desligar "Executar Smart Hub automaticamente" | Sim | Nenhum | Ligar de novo |
| Bloquear domínios de anúncio/ACR por DNS (Pi-hole, AdGuard, NextDNS ou DNS do roteador) | Sim, nada é instalado na TV | Médio: bloqueio amplo pode quebrar loja, atualizações ou apps | Voltar o DNS ao automático |
| Remover os apps de propaganda do sistema | Não (exige root) | Alto | — **não fazer** |

### 5–6. Resumo do que exige o quê
| Recurso | Sem root | Precisa de partner/root |
|---|---|---|
| Launcher instalável, tema, organização, controle remoto | ✅ | |
| Abrir outros apps a partir do launcher | ✅ (a comprovar app a app) | |
| Abrir ao ligar a TV | ⚠️ via "último app" ou pela rede | autostart nativo = partner |
| Botão Home → launcher | ❌ | root |
| Substituir o Eden/Smart Hub | ❌ | root |
| Menos propaganda | ⚠️ termos + DNS | remoção total = root |

## Comprovado × teórico
- **Comprovado:** sistema, firmware, privilégios do SDB, lista de apps, presença dos componentes de propaganda, API de rede.
- **A comprovar com o app de diagnóstico:** teclas capturáveis (Home), listar apps, motor do navegador, controle de videogame.
- **A comprovar na TV (você):** existência e funcionamento de "Executar automaticamente o último app".
- **Teórico/descartado:** root, substituir o Eden.

## Conclusão
Na UN50NU7100 a melhor chance é a **"experiência quase-home"**: launcher fixado em 1º no Smart Hub + "Executar último app" + termos de propaganda recusados (+ DNS opcional). O botão Home continuará abrindo a barra da Samsung.
Substituição real da tela inicial e do botão Home só com um aparelho Android TV/Google TV no HDMI.

## Resultados do app de diagnóstico (18/12/2026) — COMPROVADO na TV

App `LnchTest01.Ola` ("Teste Launcher") instalado via SDB. Remover: `tizen uninstall -s <IP-DA-TV>:26101 -p LnchTest01.Ola` ou pelo menu de apps.
Resultados brutos: `diagnostico/resultado.jsonl`.

### Descoberta sobre certificado
| Assinatura | Resultado |
|---|---|
| Perfil Samsung `LauncherTV` | **Recusado** (`install failed[118012]`) |
| Perfil Tizen `LauncherTizen` (sem conta Samsung) | **Aceito** |

→ Nesta TV/firmware, usar **`LauncherTizen`** para assinar. Senha em `arquivo de senha (fora do repositório)`.
Outros aprendizados: identificador do pacote precisa ter **10 caracteres**; nome do `.wgt` **sem espaços**.

| Teste | Resultado |
|---|---|
| Tela do app | 1920x1080 (interface em Full HD; vídeo continua 4K nos apps) |
| Motor | Navegador Samsung Tizen 4.0 (versão do Chromium oculta no user agent) |
| WebAssembly | **Não** |
| WebGL / WebAudio / Web Workers / IndexedDB | Sim |
| Gamepad API | Sim (controle físico ainda não testado) |
| Listar apps instalados (`getAppsInfo`) | **Sim — 208 apps** |
| Teclas capturáveis | 46: números, volume, canais, cores, mídia, Menu, Tools, Info, Exit, Search, Guide, Source, ChannelList, E-Manual etc. |
| **Home / Smart Hub capturável** | **NÃO — comprovado** |

### O que muda nas conclusões
- **Botão Home → launcher:** impossível sem root (comprovado).
- **Atalhos alternativos possíveis:** dentro do launcher, teclas coloridas, números, Menu, Source, Info, Exit etc. podem ganhar funções próprias.
- **Grade de apps automática:** viável (a lista vem do próprio sistema).
- **Emuladores:** sem WebAssembly → só emuladores em JavaScript puro (consoles 8 bits), a confirmar.
- **Controle de videogame:** teste pulado por decisão sua (18/12/2026). Receptor temporário no Mac desligado.
- **Pendente:** abrir outro app pelo launcher (`application.launch`) — testar no protótipo — e a opção "Executar automaticamente o último app".

---

# Etapa 3 — Launcher "Vitra": protótipo visual (18/12/2026)

Código em `launcher/` (HTML + CSS + JavaScript ES5, sem frameworks). Prévia no Mac: servidor local `vitra` em http://localhost:5173.
**Nada foi instalado na TV nesta etapa.** Smart Hub não foi alterado.

## Decisões técnicas (por causa do Chromium 56 da TV)
| Limite da TV | Solução no Vitra |
|---|---|
| Sem `backdrop-filter` (desfoque ao vivo) | Fundo desfocado calculado **uma vez** (reduz/amplia em canvas) e recortado atrás de cada painel → efeito de vidro com custo ~zero |
| Sem CSS Grid / `gap` | Layout com `inline-block` e margens |
| CPU ARM fraca | Animações só com `transform`/`opacity` (lente usa posição, 1 elemento); papéis de parede gerados em baixa resolução e ampliados |
| Fallback leve | Ajuste "Desfoque: Desligado" remove a camada de desfoque; "Animações: Reduzidas/Desligadas" |

## O que o protótipo tem
- Topo: saudação, data, relógio, botão de ajustes.
- Favoritos (8 visíveis, rolagem lateral), "Adicionar".
- Categorias (Todos, Streaming, Esportes, Música, Sistema) + grade de todos os apps (9 colunas, rolagem).
- Lente de seleção de vidro líquido que desliza com efeito elástico + brilho na cor da marca + faixa de luz no ícone.
- Menu de opções (amarelo/Menu): abrir, adicionar/remover favorito, mover favorito.
- Ajustes (azul/engrenagem): papel de parede (5 originais), transparência, desfoque, reflexos, animações, relógio, restaurar.
- Ajustes e favoritos salvos no aparelho (localStorage).

## Ainda é protótipo
- Apps e ícones são **exemplos** (monogramas nas cores das marcas). Na integração: lista real via `getAppsInfo` com os ícones reais da TV.
- "Abrir" só mostra aviso no Mac; na TV já chama `tizen.application.launch` (a testar).
- "Xbox (HDMI)": atalho de entrada HDMI ainda a validar.

## Revisão do layout — v2 (18/12/2026), a pedido: estrutura com menu lateral
Versão anterior (painéis empilhados) guardada em `versoes/v1-layout-paineis/` (CSS e JS).
- Menu lateral de vidro: Início, Apps, Filmes e Séries, TV ao vivo, Jogos, Música, Configurações.
- Relógio/data no topo esquerdo; busca e Wi-Fi no topo direito.
- Banner de destaque com paisagens geradas por código (planeta, montanhas, lago com reflexo), troca a cada 8 s, botão "Abrir <app>". Destaca **os seus apps** — sem conteúdo promocional.
- Widgets de vidro: clima (Open-Meteo, sem chave; envia só a cidade escolhida) e Entradas/HDMI (troca de entrada **a validar**).
- "Seus aplicativos" (favoritos reorganizáveis) e "Usados recentemente" (apps abertos pelo Vitra).
- **Não reproduzível:** "Continuar assistindo" com progresso de episódios — nenhum app de terceiros expõe isso; capas e logos oficiais não são usados no protótipo (na TV, os ícones reais virão do sistema).
- Papéis de parede: Crepúsculo, Aurora, Alvorada, Deserto, Lavanda, Grafite.

## Vitra v3 (18/12/2026) — especificação "Home Experience" + imagem de referência
Versão anterior guardada em `versoes/v2-layout-lateral/`.
- Estrutura em camadas, JavaScript ES5 sem compilação (compatível com a TV): `js/core` (estado reativo, persistência, foco), `js/data` (apps, conteúdos, banner/canais/jogos, configurações), `js/domain` (regras de apps e de Continuar assistindo), `js/services` (clima, conexão, abertura de apps), `js/art` (fundo e capas geradas por código), `js/ui` (shell, início, sobreposições, player, páginas).
- Layout medido a partir da imagem de referência (palco 1920×1080 escalado para 4K/1440p/1080p/768p).
- Clima padrão: **Porto Alegre, RS** (Open-Meteo; estados carregando / atualizado às / sem conexão / demonstração).
- Continuar assistindo: progress = watchedTime/duration×100, ordenado por lastWatchedAt, concluído sai da lista (vai para Assistidos), tudo salvo em localStorage (`vitra.v3.*`); player de **reprodução simulada** (1×/10×/60×).
- Honesto por padrão: entradas HDMI, canais e histórico de streaming são demonstrativos; "instalado" vem da lista lida da TV; Wi-Fi mostra só o que o aparelho informa.
- Capas e logotipos oficiais não são reproduzidos: capas ilustradas originais e nomes escritos nas cores das marcas.
- Testado no Mac: navegação por setas, banner/carrossel, pesquisa, entradas, detalhes, player, conclusão, reordenação, persistência após recarregar, temas, configurações. Sem erros no console. Ainda não instalado na TV.

### Revisão v3.1 (18/12/2026)
Logotipos em SVG (`js/art/logos.js`; na TV, ícones oficiais do sistema), pasta de capas próprias `launcher/img/capas/` com reserva ilustrada, vidro mais claro e reflexivo, ajustes de composição, foco estável no "Continuar assistindo" e página `launcher/teste-resolucoes.html`. Nada foi instalado na TV. Backup anterior: `versoes/v3-antes-revisao/`. Capturas: `prints/vitra4-inicio-1920x1080.png`, `prints/vitra4-inicio-1366x768.png`.

---

# Etapa 4 — Instalação, integração e testes (18/12/2026)

## 1. Compatibilidade (feito, só no Mac)
- JS sem recursos ES6+ (sem `=>`, `let/const`, template strings, `fetch` etc.) e CSS sem Grid/gap/backdrop-filter → compatível com o motor da TV.
- Corrigido: Apple TV (`com.samsung.tv.aria-video`) e Samsung TV Plus (`com.samsung.tv.tvPlusDeeplinker`) estão instalados na TV; IDs adicionados ao Vitra.

## 2. Pacote (feito, só no Mac)
- `build/vitra/Vitra.wgt` (3,4 MB), assinado com o perfil `LauncherTizen` (o mesmo aceito pelo app de teste).
- `config.xml`: id `VitraLnchr.Vitra`, privilégios iguais ao app de teste (internet, tv.inputdevice, application.launch). Nenhum privilégio de parceiro/plataforma.
- Ícone próprio `icon.png` (512×512).

## 3. Conexão
- SDB conectado a `<IP-DA-TV>:26101` (UN50NU7100). Nada instalado ainda — aguardando autorização.

## Desfazer (quando instalado)
`tizen uninstall -s <IP-DA-TV>:26101 -p VitraLnchr.Vitra` ou, na TV: Apps → Configurações → Vitra → Excluir.

## Estudo: github.com/andrewallen/samsung-tv-home (18/12/2026)
Launcher pessoal para Samsung Tizen 3.0 (2017), ES5, instalado por Modo Desenvolvedor. Sem licença declarada → aproveitar só ideias, não copiar código.
- **Confirma nossos limites:** não dá para abrir ao ligar (só "Executar último app"); Home não é substituível; root rejeitado.
- **Entradas/HDMI:** não conseguiram abrir o menu Fonte direto (KEY_HDMI, SMSourceAPP e 8 variantes falharam). O que funcionou: abrir a barra Home da Samsung (`org.volt.firstscreen`), cujo 1º bloco é Fonte. Na nossa lista de apps ele não aparece (getAppsInfo pode esconder apps de sistema) → testar na TV junto com `org.volt.apps`, `org.tizen.SMSourceAPP`.
- **Segunda rota para abrir apps:** POST em `http://127.0.0.1:8001/api/v2/applications/<id>` (serviço local da TV), exige `<access origin="http://127.0.0.1:8001">`.
- **Ao voltar de outro app** o JS ficou pausado: atualizar relógio/clima no `visibilitychange`.
- **Memória gráfica:** várias camadas animadas em tela cheia causaram recarregamento → medir o Vitra na TV.
- **Samsung TV Plus** abriu só a tela de privacidade na TV deles; TV ao vivo nativa não abre por app.
- **Imagens em 1080p** (a interface roda em 1080p; 4K é desperdício).
- Se o `sdb` falhar, eles usam um cliente próprio do protocolo; para nós reiniciar o servidor sdb resolveu.

## Ajustes antes da instalação (18/12/2026)
- Card de Entradas: na TV abre as fontes da Samsung (tenta `org.volt.firstscreen`, depois `org.tizen.SMSourceAPP`). No Mac segue como demonstração.
- Abrir apps: se `tizen.application.launch` for recusado, tenta o serviço local da TV (`POST http://127.0.0.1:8001/api/v2/applications/<id>`).
- Ao voltar de outro app: relógio, vidro, clima, Wi‑Fi e apps instalados se atualizam (`visibilitychange`).
- Clima no novo estilo: agora + próximas 6 horas + máx./mín. + nascer/pôr do sol (Open-Meteo, mesma chamada). Banner 920 px, coluna direita 584 px.
- TMDB (estudado, não implementado): precisa de conta e chave gratuitas da usuária; crédito obrigatório "This product uses the TMDB API but is not endorsed or certified by TMDB." + logo TMDB; provedores de streaming exigem crédito à JustWatch.

## Banners com TMDB (18/12/2026)
- `js/services/tmdb.js`: em alta na semana (`/3/trending/all/week?language=pt-BR`), 5 títulos com imagem; onde assistir no Brasil (`/watch/providers` → `results.BR.flatrate`) liga o botão ao app da TV ("Abrir Netflix"). Cache de 6 h. Sem chave/erro → banners de demonstração.
- **Chave:** a usuária cola em `launcher/js/tmdb-chave.js` (aceita "Token de Leitura" eyJ… ou "Chave da API"). O assistente não lê nem copia a chave. Depois: refazer o pacote e reinstalar.
- Configurações: "Banners da tela inicial" (TMDB/Demonstração), "Chave do TMDB" (estado), "Créditos e fontes de dados" (frase obrigatória do TMDB + JustWatch + Open-Meteo). Crédito discreto no canto do banner.
- Testado: chave inválida → "chave recusada" e volta à demonstração (confirma que o TMDB aceita chamadas do navegador).
- Chave colada pela usuária em 18/12/2026; teste no Mac: 5 destaques reais (2 com botão para Netflix / HBO Max). Pacote refeito.
- 18/12/2026: "Continuar assistindo" retirado da tela inicial (showContinue=false, opções removidas); fileira de apps ampliada (208px). Página Filmes e Séries continua demonstrativa.
- 18/12/2026: layout novo — banner largo (1530×360), apps no meio, clima (1128×196) e Entradas embaixo. Setas: banner → apps → clima/entradas.

## Instalação na TV (18/12/2026) — autorizada pela usuária ("Pode instalar")
- `tizen install -s <IP-DA-TV>:26101 -n Vitra.wgt -- build/vitra` → "install completed" (VitraLnchr.Vitra, pasta do usuário apps_rw; nada do sistema alterado).
- `tizen run … -p VitraLnchr.Vitra` → abriu (pid 4899). Aparece na lista de apps da TV ("Vitra", ícone no menu Home/Apps).
- Depuração remota (`sdb shell 0 debug`) não respondeu nesta TV → conferência visual fica com a usuária.
- **Desfazer:** `tizen uninstall -s <IP-DA-TV>:26101 -p VitraLnchr.Vitra` (ou na TV: Apps → Vitra → Excluir). Depois, se quiser, desligar o Modo Desenvolvedor (Apps → 12345 → Off → reiniciar).
- 18/12/2026 (2ª instalação): layout centralizado (60px), relógio/menu alinhados, logos próprios antes do ícone da TV, cantos do banner (máscara), modo leve na TV, ícones 180px.
- 18/12/2026: Vitra DESINSTALADO da TV (tizen uninstall, confirmado: não aparece mais na lista). Continua na TV só o app de diagnóstico LnchTest01.Ola. Projeto e pacote seguem guardados no Mac.
- 18/12/2026: app de diagnóstico LnchTest01.Ola também desinstalado. Nenhum app nosso resta na TV; falta só a usuária desligar o Modo Desenvolvedor.
