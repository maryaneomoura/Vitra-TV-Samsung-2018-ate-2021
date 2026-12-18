# Etapa 3b — Especificação detalhada da tela inicial

> Prompt usado no Claude Code. Troque os trechos entre colchetes pelos dados da sua TV.

```text
PROJETO: INTERFACE SMART TV SAMSUNG — HOME EXPERIENCE
1. OBJETIVO DO PROJETO
Desenvolver uma interface de tela inicial de Smart TV inspirada no ecossistema visual Samsung Tizen OS, com estética futurista, cinematográfica, premium e minimalista.
O projeto deve reproduzir a composição visual da imagem de referência enviada, mas funcionar como uma aplicação web interativa.
Não quero apenas uma representação estática de uma televisão. Quero uma interface funcional, com navegação, componentes interativos, estados selecionados, dados dinâmicos, armazenamento de preferências e possibilidade de integração futura com APIs externas.
A interface deverá transmitir a experiência de utilizar uma Smart TV de última geração.
Formato visual:

* Resolução de referência: 3840 × 2160 px.
* Proporção: 16:9.
* Layout responsivo.
* Experiência prioritária para telas grandes e televisores.
* Visualização frontal, sem moldura física de televisão.
* Interface ocupando 100% da área disponível.

2. DIREÇÃO DE ARTE E IDENTIDADE VISUAL
Conceito visual
Uma interface futurista que combina tecnologia, ficção científica e sofisticação.
A inspiração estética é uma mistura de:

* Samsung Tizen OS.
* Glassmorphism.
* Interfaces cinematográficas.
* Painéis de vidro translúcido.
* Iluminação neon.
* Ambientes espaciais.
* Design premium de produtos tecnológicos.

A interface deve apresentar profundidade visual, transparências e iluminação controlada.
Não utilizar aparência de dashboard administrativo ou site convencional.
Paleta de cores
Utilizar como referência:

* Preto profundo: #080B14
* Azul-marinho: #101A35
* Azul elétrico: #168BFF
* Azul luminoso: #55B5FF
* Branco: #FFFFFF
* Cinza-claro: #C9CED8
* Roxo: #6845A8
* Rosa: #E56B9A
* Laranja: #FF8749

O azul elétrico deve ser utilizado principalmente para estados selecionados, indicadores de foco, barras de progresso e pequenos elementos interativos.
Tipografia
Utilizar uma família sans-serif moderna, como Inter, Roboto ou equivalente.
Hierarquia:

* Horário: grande e leve.
* Títulos principais: grandes e semibold ou bold.
* Títulos de seção: médios e semibold.
* Textos auxiliares: pequenos e regulares.
* Informações dos cards: compactas e legíveis.

Evitar excesso de pesos tipográficos e fontes decorativas.
3. BACKGROUND CINEMATOGRÁFICO
O plano de fundo ocupa toda a tela.
Criar uma paisagem de ficção científica com aparência de fotografia cinematográfica.
Descrição detalhada:

* Um lago escuro e extremamente espelhado ocupa toda a região inferior.
* O lago reflete o céu, as montanhas e as luzes do horizonte.
* Na região central existe uma cadeia de montanhas altas, irregulares e pontiagudas.
* As montanhas da esquerda são escuras, quase pretas.
* As montanhas centrais recebem iluminação violeta e rosa.
* O céu apresenta tons de azul-marinho, roxo, magenta, rosa e laranja.
* Um planeta gigantesco ocupa a região superior central, ligeiramente deslocado para a direita.
* O planeta possui textura rochosa, iluminação azulada e violeta.
* Anéis luminosos atravessam o céu horizontalmente.
* Uma lua menor aparece próxima ao planeta principal.
* O canto inferior direito apresenta uma formação rochosa escura.

A composição precisa transmitir profundidade, escala e atmosfera.
Aplicar uma camada escura sutil sobre o fundo para melhorar a leitura dos textos e elementos da interface.
O background pode receber um movimento ambiental muito discreto, como brilho atmosférico ou parallax suave, sem prejudicar a leitura nem causar distração.
4. ESTRUTURA GERAL DA TELA
Organizar a tela em cinco regiões principais:

1. Cabeçalho superior.
2. Menu lateral esquerdo.
3. Banner principal central.
4. Cards auxiliares à direita.
5. Seções horizontais de aplicativos e conteúdos.

A distribuição deve respeitar a seguinte lógica:

* O menu lateral fica à esquerda.
* O banner ocupa a maior parte da região superior central.
* Os cards de clima e entradas ficam à direita.
* Os aplicativos aparecem abaixo do banner.
* A seção continuar assistindo aparece na parte inferior.
* O relógio e a data ficam no topo esquerdo.
* Pesquisa, Wi-Fi e perfil ficam no topo direito.

Não sobrepor elementos.
Utilizar grid e espaçamentos consistentes.
5. RELÓGIO E DATA
Posicionar no canto superior esquerdo.
Margens aproximadas:

* 3% da largura.
* 5% da altura.

Exibir:
20:35
Seg, 26 de Maio
O horário deve ser grande, branco, com aproximadamente 100 px na referência 4K.
A data deve aparecer logo abaixo, com aproximadamente 40 px.
Funcionalidade
O relógio deve utilizar o horário real do dispositivo.
A data deve ser atualizada automaticamente.
O idioma da interface deve ser português brasileiro.
Utilizar o fuso horário America/Sao_Paulo.
Não deixar horário ou data fixos no código.
6. MENU LATERAL DE NAVEGAÇÃO
Criar um painel vertical na lateral esquerda.
Dimensões de referência:

* 16% da largura da tela.
* 63% da altura.
* Posição vertical aproximada: 19%.

O painel deve apresentar:

* Fundo preto translúcido.
* Efeito glassmorphism.
* Desfoque do background.
* Bordas arredondadas.
* Contorno azul-acinzentado discreto.
* Reflexos sutis.

Itens de navegação
Criar sete opções:

1. Início — ícone de casa.
2. Apps — ícone de quatro quadrados.
3. Filmes e Séries — ícone de mídia.
4. TV ao Vivo — ícone de televisão.
5. Jogos — ícone de controle.
6. Música — ícone de nota musical.
7. Configurações — ícone de engrenagem.

Cada opção deve possuir ícone à esquerda e texto à direita.
Estado selecionado
A opção Início deve começar selecionada.
O item selecionado deve receber:

* Fundo azul-escuro translúcido.
* Contorno azul elétrico.
* Brilho externo azul.
* Texto branco.
* Ícone branco.

Os demais itens permanecem discretos.
Funcionalidade
O menu deve ser navegável.
Ao selecionar uma opção:

* Atualizar o estado de navegação.
* Destacar visualmente a opção selecionada.
* Abrir a seção ou página correspondente.
* Preservar a identidade visual.

Implementar navegação por teclado e controle remoto, incluindo setas direcionais, Enter e Escape.
7. BANNER PRINCIPAL — SAMSUNG TV PLUS
Este é o principal elemento visual da tela.
Posicionar no centro superior, ocupando aproximadamente 64% da largura disponível e 36% da altura da tela.
O painel deve ter:

* Cantos arredondados.
* Fundo cinematográfico.
* Vidro translúcido.
* Borda fina.
* Reflexos suaves.
* Sombras discretas.

Conteúdo
Identificação:
SAMSUNG TV Plus
Título:
Descubra novos mundos
Subtítulo:
Filmes, séries e canais gratuitos
Botão:
▶ Assistir agora
O título deve ser grande, branco e dividido em duas linhas.
O botão deve ser horizontal, com fundo cinza-escuro translúcido, bordas arredondadas e texto branco.
Na parte inferior do banner, adicionar cinco indicadores circulares de carrossel.
O primeiro indicador começa selecionado.
Funcionalidade
Implementar carrossel funcional.
Cada slide poderá possuir:

* Imagem de fundo.
* Identificação da plataforma.
* Título.
* Subtítulo.
* Botão de ação.
* Link de destino.

O usuário poderá navegar pelos slides utilizando:

* Setas.
* Clique.
* Controle remoto.

O carrossel poderá avançar automaticamente em intervalos configuráveis, mas deverá interromper a rotação quando receber foco ou interação do usuário.
O botão Assistir agora deve abrir o destino configurado para o conteúdo.
8. CABEÇALHO SUPERIOR DIREITO
Adicionar três ícones:

* Pesquisa.
* Wi-Fi.
* Perfil de usuário.

Os ícones devem ser brancos, minimalistas e alinhados horizontalmente.
O perfil deve ser representado por um círculo azul com uma silhueta branca.
Funcionalidades
Pesquisa:
Abrir uma área de busca com campo de texto.
Permitir pesquisar:

* Filmes.
* Séries.
* Aplicativos.
* Canais.
* Jogos.

Wi-Fi:
Exibir o estado de conexão da aplicação ou do dispositivo, quando disponível.
Não simular conexão real se a informação não estiver acessível.
Perfil:
Abrir uma área de perfil com nome, avatar e preferências locais.
9. CARD METEOROLÓGICO
Posicionar à direita do banner principal.
O card deve ocupar aproximadamente 15% da largura total e 16% da altura.
Aparência:

* Vidro translúcido.
* Fundo marrom-acinzentado.
* Bordas arredondadas.
* Contorno claro discreto.
* Desfoque do background.

Conteúdo inicial
Porto Alegre
18°
Céu Limpo
Adicionar um ícone ilustrativo de lua ou condição climática.
A temperatura deve ter maior destaque visual.
A cidade e a condição climática devem aparecer em tamanho menor.
IMPORTANTE: a localização padrão é Porto Alegre, Rio Grande do Sul, Brasil. Nunca utilizar São Paulo.
Funcionalidade dinâmica
Preparar integração com uma API meteorológica.
A aplicação deverá:

* Buscar a temperatura atual de Porto Alegre.
* Atualizar a condição climática.
* Atualizar o ícone correspondente.
* Exibir a temperatura em graus Celsius.
* Atualizar os dados periodicamente.
* Exibir o horário da última atualização.
* Apresentar estado de carregamento.
* Tratar falhas de conexão.

Não utilizar temperatura fixa como se fosse informação atual.
Caso não exista API configurada, utilizar dados demonstrativos claramente identificados.
10. CARD DE ENTRADAS
Posicionar imediatamente abaixo do card meteorológico.
Utilizar as mesmas características visuais.
Conteúdo:
Entradas
HDMI 1
Adicionar:

* Ícone de conexão.
* Ícone de dispositivo.
* Seta apontando para a direita.

Funcionalidade
Ao clicar, abrir uma área de seleção de entradas.
Exibir opções demonstrativas:

* HDMI 1.
* HDMI 2.
* HDMI 3.
* USB.
* TV.

Importante: como esta aplicação será inicialmente executada em ambiente web, não afirmar que consegue detectar ou alternar entradas físicas da televisão sem integração com o hardware e APIs específicas.
11. SEÇÃO SEUS APLICATIVOS
Posicionar abaixo do banner principal.
Título:
Seus Aplicativos
Abaixo, criar uma fileira horizontal de nove cards quadrados.
Aplicativos:

1. Netflix.
2. Prime Video.
3. Disney+.
4. YouTube.
5. HBO Max.
6. Globoplay.
7. Apple TV.
8. Paramount+.
9. Samsung TV Plus.

Aparência dos cards
Cada card deve possuir:

* Formato quadrado.
* Cantos arredondados.
* Fundo com identidade visual da plataforma.
* Logotipo centralizado.
* Sombra discreta.
* Borda sutil.
* Efeito de foco.

O primeiro card, Netflix, deve iniciar selecionado.
O destaque consiste em:

* Contorno azul elétrico.
* Brilho externo azul.
* Leve iluminação ao redor.

Abaixo dos cards, apresentar o nome de cada aplicativo.
Funcionalidade
Os aplicativos devem ser componentes independentes.
Cada aplicativo deverá possuir:

* Nome.
* Logotipo.
* Cor de identidade.
* URL de destino.
* Estado instalado ou não instalado.
* Ordem de exibição.
* Estado selecionado.

Ao clicar em um aplicativo:

* Abrir seu destino configurado.
* Ou apresentar uma tela de detalhes.
* Exibir uma mensagem quando não houver destino configurado.

Criar estrutura que permita:

* Adicionar aplicativos.
* Remover aplicativos.
* Reordenar aplicativos.
* Alterar o estado de instalação.
* Salvar preferências localmente.

Não afirmar que aplicativos externos foram instalados ou autenticados.
12. SEÇÃO CONTINUAR ASSISTINDO — COMPONENTE DINÂMICO
Esta seção deve ser tratada como um dos principais recursos funcionais do projeto.
Não quero uma fileira de imagens estáticas.
Quero um sistema de continuidade de reprodução, com dados estruturados, atualização automática e persistência.
Título:
Continuar assistindo
A seção deve aparecer abaixo dos aplicativos.
Layout
Criar uma fileira horizontal de cards cinematográficos.
Cada card possui:

* Imagem de capa em proporção 16:9.
* Cantos arredondados.
* Nome do conteúdo.
* Plataforma de origem.
* Barra de progresso.
* Tempo assistido.
* Tempo restante, quando disponível.
* Indicador de reprodução.

Os cards devem ter tamanho uniforme e espaçamento consistente.
Conteúdos demonstrativos iniciais
Utilizar:

1. The Last of Us — HBO Max.
2. Fallout — Prime Video.
3. House of the Dragon — HBO Max.
4. Ruptura — Apple TV.
5. O Problema dos 3 Corpos — Netflix.

As imagens devem ser capas cinematográficas representativas de cada produção, respeitando suas identidades visuais.
Não utilizar uma única imagem repetida para todos os cards.
Modelo de dados
Cada conteúdo deve possuir a seguinte estrutura:

* id: identificador único.
* title: título do conteúdo.
* image: imagem de capa.
* platform: plataforma.
* duration: duração total em segundos.
* watchedTime: tempo assistido em segundos.
* progress: percentual calculado.
* lastWatchedAt: data e hora do último acesso.
* status: watching, paused ou completed.
* destinationUrl: endereço de destino.
* episode: episódio atual, quando aplicável.
* season: temporada atual, quando aplicável.

Cálculo de progresso
O percentual deve ser calculado automaticamente:
progress = (watchedTime / duration) × 100
A barra de progresso deve refletir esse valor.
Exemplo:

* Duração: 3600 segundos.
* Tempo assistido: 1800 segundos.
* Progresso: 50%.

Não inserir percentuais manualmente nos componentes.
Ordenação automática
Os conteúdos devem ser organizados pela data e hora do último acesso.
O mais recente aparece primeiro.
Sempre que um conteúdo for atualizado, sua posição deve ser recalculada.
Comportamento dos cards
Ao selecionar um card:

* Aplicar contorno azul.
* Exibir brilho sutil.
* Mostrar botão de continuar.
* Apresentar informações do conteúdo.

Ao clicar:

* Abrir o destino configurado.
* Ou abrir uma tela interna de detalhes.
* Preservar o progresso registrado.

Atualização automática
Quando um conteúdo estiver sendo reproduzido dentro da própria aplicação:

* Atualizar watchedTime.
* Recalcular progress.
* Atualizar a barra.
* Atualizar lastWatchedAt.
* Atualizar a ordenação.

Quando a reprodução for interrompida, salvar o último ponto assistido.
Quando o usuário retornar, recuperar o progresso anterior.
Conteúdos concluídos
Quando o progresso atingir 100%:

* Alterar o status para completed.
* Remover da seção Continuar assistindo.
* Opcionalmente disponibilizar na área de conteúdos assistidos.

Persistência
Na primeira versão, utilizar LocalStorage ou IndexedDB.
Os dados devem continuar disponíveis após:

* Atualização da página.
* Fechamento do navegador.
* Reinicialização da aplicação.

Preparar uma camada de dados que permita migrar futuramente para um backend.
Atualização reativa
A interface deve refletir alterações sem precisar recarregar a página.
Implementar gerenciamento de estado reativo.
A seção deverá ser atualizada quando:

* Um conteúdo for reproduzido.
* Um conteúdo for pausado.
* O progresso mudar.
* Um conteúdo for concluído.
* Um novo conteúdo for adicionado.
* Um conteúdo for removido.

Limitação de integrações externas
Netflix, Prime Video, Disney+, Apple TV e demais serviços não devem ser considerados automaticamente integrados.
Não presumir acesso aos históricos de reprodução dessas plataformas.
Preparar adaptadores para APIs futuras, respeitando permissões e disponibilidade de cada serviço.
Na primeira versão, utilizar dados demonstrativos e permitir que o usuário simule a reprodução e a atualização de progresso.
13. NAVEGAÇÃO POR CONTROLE REMOTO
A aplicação deve simular a experiência de navegação de uma Smart TV.
Implementar suporte a:

* Seta para cima.
* Seta para baixo.
* Seta para esquerda.
* Seta para direita.
* Enter.
* Escape.
* Backspace, quando apropriado.

O foco deve ser sempre visualmente identificável.
Utilizar:

* Borda azul.
* Brilho externo.
* Pequena elevação ou escala.
* Transição suave.

A navegação deve respeitar a estrutura visual.
Exemplo:

* Do menu lateral para o banner.
* Do banner para os aplicativos.
* Dos aplicativos para continuar assistindo.
* Entre cards na mesma fileira.

Não permitir que o foco desapareça.
14. CONFIGURAÇÕES
Criar uma área de configurações acessível pelo menu lateral.
Disponibilizar:

* Tema visual.
* Intensidade de transparência.
* Ativar ou desativar animações.
* Velocidade do carrossel.
* Cidade do clima.
* Organização dos aplicativos.
* Preferências de perfil.
* Limpeza dos dados demonstrativos.

Salvar as configurações localmente.
Manter a estética visual da interface principal.
15. ARQUITETURA E DESENVOLVIMENTO
Desenvolver a aplicação utilizando componentes reutilizáveis.
Se o projeto já possuir uma stack tecnológica, preservar a arquitetura existente e adaptar a implementação a ela.
Caso seja um projeto novo, utilizar:

* React.
* TypeScript.
* CSS modular ou Tailwind CSS.
* Gerenciamento de estado adequado.
* LocalStorage ou IndexedDB.
* Estrutura preparada para APIs REST.

Separação de componentes
Organizar a aplicação em componentes independentes:

* App.
* Background.
* Header.
* Clock.
* Sidebar.
* NavigationItem.
* MainBanner.
* CarouselIndicators.
* WeatherCard.
* InputCard.
* ApplicationsSection.
* ApplicationCard.
* ContinueWatchingSection.
* ContentCard.
* ProgressBar.
* SearchOverlay.
* ProfileOverlay.
* SettingsPage.

Separar:

* Dados.
* Lógica de negócio.
* Interface.
* Serviços externos.
* Persistência.

Não concentrar toda a lógica em um único componente.
Dados demonstrativos
Criar arquivos separados para:

* Aplicativos.
* Conteúdos.
* Configurações.
* Dados meteorológicos demonstrativos.

Não espalhar informações fixas pelo código dos componentes.
16. RESPONSIVIDADE E PERFORMANCE
Embora o foco seja uma tela 4K, a interface deve adaptar-se a diferentes resoluções.
Priorizar:

* 3840 × 2160.
* 2560 × 1440.
* 1920 × 1080.
* 1366 × 768.

Manter a proporção e a hierarquia visual.
Em telas menores, ajustar dimensões e espaçamentos sem descaracterizar o layout.
Otimizar:

* Imagens.
* Carregamento.
* Transições.
* Renderização dos cards.
* Atualização dos estados.

Evitar animações pesadas.
17. REGRAS IMPORTANTES DE IMPLEMENTAÇÃO

1. Não transformar a interface em uma página web convencional.
2. Não alterar a estrutura visual da referência.
3. Não criar elementos aleatórios.
4. Não utilizar cards genéricos.
5. Não utilizar imagens repetidas.
6. Não deixar os componentes sem funcionalidade.
7. Não utilizar dados fixos para informações que devem ser dinâmicas.
8. Não simular integrações externas como se fossem reais.
9. Não remover o efeito glassmorphism.
10. Não utilizar uma imagem única como representação de toda a interface.
11. Não comprometer a legibilidade do texto sobre o background.
12. Não alterar a cidade padrão: Porto Alegre, RS.
13. Não implementar ações que não tenham destino ou comportamento definido.
14. Preservar o estado de navegação e as preferências do usuário.

18. RESULTADO ESPERADO
Entregar uma aplicação funcional que reproduza visualmente a interface da referência.
O resultado deve conter:

* Background cinematográfico.
* Relógio e data reais.
* Menu lateral navegável.
* Banner com carrossel.
* Pesquisa funcional.
* Perfil de usuário.
* Card meteorológico preparado para API.
* Card de entradas.
* Aplicativos interativos.
* Seção Continuar assistindo dinâmica.
* Barras de progresso calculadas automaticamente.
* Persistência de dados.
* Navegação por teclado e controle remoto.
* Configurações.

A interface deve parecer um produto comercial de Smart TV de próxima geração.
ORDEM DE EXECUÇÃO
Desenvolva nesta ordem:

1. Estrutura visual completa.
2. Background e identidade visual.
3. Menu e navegação.
4. Banner e cards auxiliares.
5. Aplicativos.
6. Continuar assistindo com dados estruturados.
7. Persistência e atualização automática.
8. Navegação por controle remoto.
9. Configurações.
10. Responsividade e refinamento visual.

Antes de finalizar, testar todos os componentes e interações.
CRITÉRIO PRINCIPAL DE QUALIDADE:
Quero uma interface visualmente muito próxima da imagem de referência, mas com comportamento de uma aplicação real.
Não entregue apenas um protótipo visual. Entregue uma experiência interativa, organizada, escalável e preparada para receber integrações futuras.
```
