# Miguel na Amazônia

Landing page da campanha de arrecadação para minha viagem missionária voluntária à Amazônia (Recife → Iranduba, AM, de 25/01 a 05/02/2027), com a Missão Vale da Amazônia. A página conta a história, mostra o progresso da meta e leva o visitante a doar, conversar pelo WhatsApp ou compartilhar.

**Site publicado:** [missao-miguel-amazonia.vercel.app](https://missao-miguel-amazonia.vercel.app)

## Destaques

- Barra de progresso da arrecadação calculada a partir da meta e do valor arrecadado, com `role="progressbar"` acessível.
- Contagem regressiva até a viagem, que some sozinha depois da data.
- Botões de doação (Vakinha) e de WhatsApp com mensagem pronta, gerados a partir de uma configuração única.
- Tags Open Graph e Twitter Card para o link aparecer com imagem ao ser compartilhado.
- Layout responsivo, link "Pular para o conteúdo" e alternativa visual caso uma imagem externa não carregue.

## Tecnologias

HTML, CSS e JavaScript puros, sem dependências nem etapa de build. Publicado na Vercel.

## Como rodar localmente

Abra o `index.html` no navegador, ou sirva a pasta:

```bash
python -m http.server 8000
```

## Configuração da campanha

Os dados ficam no objeto `CAMPAIGN`, no topo do `app.js`:

| Campo | Para que serve |
|---|---|
| `goal` | Meta da arrecadação, em reais. |
| `raised` | Total já arrecadado. |
| `donationUrl` | Endereço da vaquinha. |
| `whatsappPhone` | Número no formato internacional, sem `+`. |
| `whatsappMessage` | Texto inicial da conversa. |
| `tripStart` / `tripEnd` | Datas da viagem, usadas na contagem regressiva. |

Se o domínio mudar, atualize as tags `canonical`, `og:url`, `og:image` e `twitter:image` no `index.html`.

## Autor

Miguel Miliano de Brito · [GitHub](https://github.com/MiguelBrito1438) · [LinkedIn](https://linkedin.com/in/miguel-brito-993aba1b5)
