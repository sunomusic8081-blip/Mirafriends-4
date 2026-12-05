# MiraFriends SITE 5.0 — pacote dividido em 3 partes, 100% na raiz

## Estrutura e contagem

O projeto completo contém **239 arquivos**: **220 arquivos de assets** e **19 arquivos de aplicação/configuração/documentação**.

O SITE foi dividido apenas para respeitar o limite de envio de 100 arquivos por vez no GitHub:

- `MiraFriends_SITE_PARTE_1_DE_3.zip`: 100 arquivos.
- `MiraFriends_SITE_PARTE_2_DE_3.zip`: 100 arquivos.
- `MiraFriends_SITE_PARTE_3_DE_3.zip`: 39 arquivos.

**As três partes formam UM único projeto.** Extraia o conteúdo das três partes para a mesma raiz do mesmo repositório GitHub. Não crie pastas para separar as partes. Cada nome dentro de cada ZIP é um nome de arquivo simples, sem `/`, sem `\\` e sem diretórios internos. Nenhum arquivo tem nome repetido entre as partes.

## Executar localmente

Requisitos: Node.js 20 ou superior.

```bash
# Configure VITE_API_URL no arquivo .env.local
npm install
npm run dev
```

O build de produção é `npm run build`. O Vite gera a pasta `dist/` durante o build; ela é uma saída de compilação criada pelo próprio processo de build, não faz parte dos ZIPs enviados. O plugin em `vite.config.js` copia os assets planos para a raiz da saída `dist/`.

## GitHub e Render

1. Baixe as três partes do SITE.
2. Extraia cada ZIP no mesmo local, mesclando os arquivos na mesma pasta local. Não crie subpastas.
3. Envie os arquivos dessa pasta para a raiz de um único repositório GitHub. Cada parte contém no máximo 100 arquivos para facilitar envios separados pela interface móvel.
4. No Render, crie um **Static Site** conectado a esse repositório.

Configuração do Static Site:
- Build command: `npm install && npm run build`
- Publish directory: `dist`
- Variável: `VITE_API_URL=https://SUA-URL-DO-SERVIDOR.onrender.com`
- Configure rewrite SPA `/*` para `/index.html`, se não estiver usando o arquivo `_redirects` do projeto.

No backend, configure `CORS_ORIGINS` e `FRONTEND_URL` com a origem HTTPS exata do site. Não coloque `DATABASE_URL`, tokens ou chaves de IA em variáveis `VITE_*`.

## Biblioteca visual incluída

- **19 Kwamis nomeados:** PNG individual decorado de cada Kwami, um PNG alternativo clássico, wallpaper vertical e duas imagens decorativas por Kwami. O catálogo `asset-miraculous-catalog.json` associa cada nome aos dois PNGs, wallpaper, decorações e símbolo.
- **15 fusões:** wallpaper vertical e duas artes decorativas por fusão, catalogadas em `asset-fusion-catalog.json`.
- **Símbolos dos Miraculous:** PNGs individuais.
- **Sprites transparentes adicionais:** 20 PNGs de corpos (`asset-kwami-body-01.png` a `asset-kwami-body-20.png`) e 18 PNGs de ícones (`asset-kwami-icon-01.png` a `asset-kwami-icon-18.png`). Os arquivos de origem vieram numerados, sem uma tabela confiável de correspondência com os nomes; por isso os números foram preservados e não foi inventada uma associação. Os 19 PNGs clássicos nomeados foram associados por espécie/símbolo ao campo `classicImage` do catálogo. Para o Kwami da interface, o campo `image` continua apontando para o PNG decorado individual.
- **Trajes e akumatizados:** três pares de arquivos de modelo/texture extraídos dos pacotes enviados e sete modelos `.bbmodel`, todos preservados como arquivos individuais na raiz.
- Os dois banners e ícones de marca enviados também estão incluídos.

Todos os arquivos com prefixo `asset-` são copiados pelo Vite para a raiz do site compilado. Os nomes são planos; não há pastas `assets/`, `public/`, `src/` ou similares no pacote fonte.

## Integração de IA: Kwamis e Mirax

As telas de Kwami e Mirax usam o serviço de IA do **MiraFriends SERVER**. Elas permanecem com identidades, prompts e históricos separados. Por padrão, os dois podem usar o mesmo provedor configurado no servidor.

A integração inicial aceita endpoints compatíveis com **OpenAI Chat Completions**. Quando escolher um provedor, configure no Render do SERVER:

- `MF_AI_PROVIDER=openai-compatible`
- `MF_AI_ENDPOINT`: URL completa do endpoint Chat Completions.
- `MF_AI_MODEL`: identificador exato do modelo fornecido pelo serviço.
- `MF_AI_ACCESS_TOKEN`: chave privada fornecida pelo serviço.

Não invente endpoint, ID de modelo ou chave. Copie os valores do painel/documentação do provedor. Para separar provedores de Kwamis e Mirax, use `KWAMI_AI_ENDPOINT`, `KWAMI_AI_MODEL`, `KWAMI_AI_ACCESS_TOKEN` e os equivalentes `MIRAX_AI_*`. As chaves ficam somente no backend, nunca no navegador.

Se o provedor escolhido não oferecer API compatível com OpenAI Chat Completions, será necessário adaptar o conector do backend antes de usá-lo. A tela mostra o estado da configuração e não finge que a IA está conectada quando faltam credenciais.
