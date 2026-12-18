# Vitra — TV Samsung (2018 até 2021)

**Tutorial: um launcher próprio para Smart TV Samsung (Tizen) com o Claude Code**

> **Compatibilidade:** testado de verdade só na **UN50NU7100 (2018, Tizen 4.0)**. TVs Samsung de 2018 a 2021
> (Tizen 4.0 a 6.0) usam o mesmo Modo Desenvolvedor e o mesmo tipo de app web, então devem funcionar —
> mas confirme no seu modelo. O código evita recursos que o navegador antigo do Tizen 4 não tem.

Este repositório conta, passo a passo, como um launcher "Liquid Glass" chamado **Vitra** foi criado, instalado e testado
numa Smart TV Samsung **UN50NU7100** (2018, Tizen 4.0) usando o **Claude Code** num Mac — e o que dá e o que não dá para fazer.

> ⚠️ Projeto pessoal e educacional. Não é da Samsung nem endossado por ela. Nada aqui faz root, mexe no firmware
> ou remove apps do sistema. Tudo é reversível.

![Tela inicial do Vitra](docs/previa/00-inicio-completo.jpg)

<sub>Tela inicial com tudo ativado: logos dos apps em imagem e banner com destaques do TMDB.</sub>

| Versão do repositório | Detalhes de um app | Todos os apps | Configurações |
|---|---|---|---|
| ![Tela inicial sem extras](docs/previa/01-inicio.jpg) | ![Detalhes de um app](docs/previa/02-detalhe.jpg) | ![Página de apps](docs/previa/03-apps.jpg) | ![Configurações](docs/previa/04-configuracoes.jpg) |

<sub>As quatro prévias da fileira mostram esta versão do repositório (sem logos oficiais nem fotos próprias: as marcas aparecem em desenho
simplificado e o fundo é a ilustração do tema).</sub>

## O resultado

- Tela inicial com relógio, menu lateral, banner em carrossel, fileira de apps (adicionar, remover, reordenar),
  clima (Open-Meteo, padrão Porto Alegre), atalho para as entradas (HDMI) e configurações.
- Banner com filmes e séries **em alta** do TMDB e "onde assistir" (opcional, com chave sua).
- Navegação completa pelo controle remoto; funciona também no navegador do computador (setas + Enter).
- Código em HTML/CSS/JavaScript ES5 puro, sem build — compatível com o navegador antigo da TV (Chromium 56).

## O que NÃO é possível nessa TV (sem root)

| Desejo | Resultado |
|---|---|
| Botão **Home** abrir o Vitra | ❌ O Home sempre abre a barra da Samsung |
| Abrir o Vitra sozinho ao ligar a TV | ❌ Para apps de terceiros não existe; o mais próximo é "Executar último app" |
| Substituir o Smart Hub | ❌ Exige root — não fizemos |
| Ler "continuar assistindo" da Netflix/Prime etc. | ❌ Os apps não compartilham histórico |
| Abrir os apps instalados a partir do Vitra | ✅ |
| Abrir as fontes (HDMI) da Samsung | ✅ (atalho para a barra da Samsung) |

## Faça o seu: os 5 prompts para preencher

Quer repetir o projeto na sua TV? Use os prompts-modelo, na ordem. Troque os trechos `[entre colchetes]`
pelos dados da sua TV e cole cada um no Claude Code, só avançando quando a etapa anterior terminar.

1. [Prompt 1 — Preparação e conexão com a TV](prompts/modelo/01-preparacao-e-conexao.md)
2. [Prompt 2 — Investigação das possibilidades do sistema detectado](prompts/modelo/02-investigacao.md)
3. [Prompt 3 — Desenvolvimento da interface Liquid Glass](prompts/modelo/03-interface-liquid-glass.md)
4. [Prompt 4 — Instalação, integração e testes](prompts/modelo/04-instalacao-integracao-testes.md)
5. [Prompt 5 — Revisão, otimização e entrega final](prompts/modelo/05-revisao-otimizacao-entrega.md)

Os prompts funcionam também para Android TV / Google TV e outros sistemas: o Prompt 1 identifica o sistema e
escolhe o método oficial (SDB no Tizen, ADB no Android TV).

## Passo a passo (como foi feito na UN50NU7100)

Abaixo, os prompts exatamente como foram usados neste projeto, com os dados da TV já preenchidos.

Cada etapa tem o **prompt completo** que foi colado no Claude Code (pasta [`prompts/`](prompts/)).
Troque os trechos `[entre colchetes]` pelos dados da sua TV.

1. **[Preparação e conexão](prompts/01-preparacao-e-conexao.md)** — confirma o sistema, instala o Tizen Studio,
   liga o Modo Desenvolvedor e conecta o computador à TV pelo SDB.
2. **[Investigação](prompts/02-investigacao-tela-inicial.md)** — o launcher pode virar a tela inicial? (resposta: não sem root; veja a tabela acima).
3. **[Criação do launcher](prompts/03-criacao-do-launcher.md)**, depois a
   **[especificação detalhada](prompts/03b-especificacao-home-experience.md)** e a
   **[revisão visual](prompts/03c-revisao-visual.md)**.
4. **[Instalação, integração e testes](prompts/04-instalacao-integracao-testes.md)**.

O diário completo, com o que foi comprovado na TV, está em [`docs/PROJETO-TV.md`](docs/PROJETO-TV.md);
a documentação do launcher em [`docs/VITRA.md`](docs/VITRA.md).

## Testar no computador (sem TV)

```bash
cd launcher
python3 -m http.server 5173
```

Abra `http://localhost:5173` — setas navegam, Enter seleciona, Esc volta.
`?tv=1` simula o modo leve da TV; `teste-resolucoes.html` mostra 4 resoluções lado a lado.

## Instalar na TV

Pré-requisitos: [Tizen Studio](https://developer.tizen.org/development/tizen-studio/download) com a extensão de TV da Samsung,
TV e computador na mesma rede.

1. Na TV: **Apps** → digite **1 2 3 4 5** no controle → **Developer Mode: On** → informe o IP do computador → reinicie a TV.
2. Conecte:
   ```bash
   ~/tizen-studio/tools/sdb connect <IP-DA-TV>:26101
   ~/tizen-studio/tools/sdb devices
   ```
3. Crie um certificado no **Certificate Manager** do Tizen Studio. Nesta TV funcionou o perfil **Tizen** comum
   (o perfil Samsung foi recusado com erro 118012). A senha do certificado é sua — nunca a coloque no repositório.
4. Empacote e instale (o id do pacote precisa ter 10 caracteres; o nome do `.wgt` sem espaços):
   ```bash
   mkdir -p build/vitra && cp -R launcher/* build/vitra/
   cd build/vitra
   ~/tizen-studio/tools/ide/bin/tizen package -t wgt -s <SEU_PERFIL> -- .
   ~/tizen-studio/tools/ide/bin/tizen install -s <IP-DA-TV>:26101 -n Vitra.wgt -- .
   ~/tizen-studio/tools/ide/bin/tizen run -s <IP-DA-TV>:26101 -p VitraLnchr.Vitra
   ```

### Opcional
- **Banners do TMDB:** preencha `launcher/js/tmdb-chave.js` com a sua chave (veja as instruções no arquivo). Não publique a chave.
- **Logos dos apps em imagem:** coloque os arquivos em `launcher/img/logos/` e liste em `launcher/js/art/logos.js` (mapa `IMG`).
  Sem eles, o Vitra desenha marcas simplificadas.
- **Papéis de parede:** veja `launcher/img/fundos/LEIA-ME.txt`.

## Desfazer tudo

```bash
~/tizen-studio/tools/ide/bin/tizen uninstall -s <IP-DA-TV>:26101 -p VitraLnchr.Vitra
```

Depois, na TV: **Apps** → **1 2 3 4 5** → **Developer Mode: Off** → reinicie. A TV volta a ficar como de fábrica.

## Lições aprendidas

- O navegador da TV é antigo: nada de `backdrop-filter`, CSS Grid, `gap` em flex ou ES6. O "vidro" é feito com uma
  cópia pré-desfocada do fundo alinhada atrás de cada card.
- Sombras grandes, animações contínuas em tela cheia e transições de tamanho pesam muito na TV.
- Imagens em transição escapam de `overflow: hidden` com cantos arredondados nesse Chromium — use máscara.
- Ícones que a TV fornece para alguns apps vêm como placeholder; prefira logos próprios.

## Créditos

- Imagens de filmes e séries na prévia: fornecidas pelo TMDB; direitos dos respectivos estúdios.

- Filmes e séries: **TMDB** — *This product uses the TMDB API but is not endorsed or certified by TMDB.*
  Onde assistir: dados da **JustWatch**, via TMDB.
- Clima: **Open-Meteo**.
- Marcas e logotipos citados pertencem aos seus donos.
- Construído com o **Claude Code** (Anthropic).
