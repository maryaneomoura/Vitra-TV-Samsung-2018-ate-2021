# Prompt 1 — Preparação e conexão com a TV

> Modelo para preencher: troque os trechos `[entre colchetes]` pelos dados da sua TV e cole no Claude Code.

```text
Preparação e conexão com a TV
Quero iniciar um projeto de personalização da minha Smart TV [coloque a marca e o modelo da sua TV] utilizando o
Claude Code.
Coloque as informações da sua TV:
• Marca: [coloque a marca da sua TV]
• Modelo: [coloque o modelo completo e o tamanho da sua TV]
• Sistema operacional: [coloque o sistema operacional da sua TV]
• Firmware: [coloque a versão do firmware da sua TV]
• Computador: [coloque o sistema operacional do seu computador e a ferramenta instalada].
Meu objetivo:
Quero desenvolver um launcher próprio, moderno, rápido e personalizável para minha Smart TV [coloque a marca e o
modelo da sua TV], substituindo, se tecnicamente possível, a experiência da tela inicial original do sistema detectado
(Smart Hub no Samsung Tizen).
Quero uma interface com meus aplicativos instalados, organização personalizada, navegação pelo controle remoto,
possibilidade de mudar o visual e uma experiência mais limpa, incluindo reduzir ou eliminar conteúdos promocionais
na interface personalizada.
O objetivo principal é conseguir utilizar esse launcher como tela inicial padrão, inclusive ao pressionar o botão Home
do controle remoto, caso exista uma maneira segura e compatível com meu modelo.
Como quero trabalhar:
1. Identifique e confirme o sistema pela marca, modelo e versão: Samsung Tizen (SDB/Tizen Studio); Android TV ou
Google TV (ADB, depuração e pareamento quando exigido); outros sistemas (investigar método oficial compatível).
Se houver dúvida, confirme antes de conectar. Investigue APIs oficiais e limites do sistema detectado.
2. Situação atual da TV: [coloque a etapa e as opções de desenvolvedor disponíveis]. No Tizen, verifique Developer
Mode e Host PC IP, se aplicáveis; no Android TV/Google TV, depuração e autorização ou pareamento; em outros
sistemas, investigue o método oficial.
3. Descubra o IPv4 local do computador, confirme a interface de rede correta e oriente a conexão pelo método do
sistema detectado. Solicite a confirmação de depuração ou pareamento na TV quando necessária.
4. Verifique se é possível estabelecer comunicação com a TV pela rede.
5. Antes de desenvolver, analise quais recursos realmente podem ser implementados sem root e quais dependeriam
de permissões especiais.
6. Quero desenvolver nossa própria solução, com código e interface originais, sem depender de copiar outro projeto.
7. Utilize as tecnologias que considerar mais adequadas para garantir fluidez e compatibilidade.
Regras importantes:
• Não execute comandos que alterem o firmware, removam aplicativos do sistema ou modifiquem configurações
protegidas sem minha autorização.
• Não faça root nem utilize exploits sem antes explicar os riscos e solicitar minha aprovação.
• Não presuma que o SDB possui os mesmos privilégios do ADB, nem que qualquer ferramenta concede root ou
acesso irrestrito.
• Priorize procedimentos reversíveis e documente como desfazer cada alteração.
• Trabalhe comigo passo a passo, explicando de maneira simples o que está fazendo.
Vamos começar: confirme o sistema da TV, identifique o IPv4 do computador e prepare a conexão e as ferramentas
correspondentes. Registre sistema, versão, método, permissões e limites para orientar os Prompts 2 a 5. Não avance
para modificações na TV sem minha autorização.
```
