# Página da campanha missionária

Abra `index.html` para visualizar a página localmente. O site usa HTML, CSS e JavaScript puros; não precisa de instalação nem processo de build.

## Publicação

Envie todos os arquivos desta pasta para um repositório GitHub e publique a pasta pelo Netlify, Vercel ou GitHub Pages. Como é um site estático, a raiz publicada deve conter `index.html`, `styles.css`, `app.js` e as imagens locais.

## Configuração da campanha

Edite o objeto `CAMPAIGN` no topo de `app.js` para atualizar:

- `goal`: meta da arrecadação em reais.
- `raised`: total já arrecadado.
- `donationUrl`: endereço da vaquinha.
- `whatsappPhone`: número internacional sem `+`.
- `whatsappMessage`: texto inicial da conversa.
- datas da viagem.

## Imagens

As fotos do Miguel e a logo da Vale estão na própria pasta. Uma fotografia institucional da Vale é carregada do site da organização; é necessária conexão à internet para exibi-la. O trecho tem uma alternativa visual caso essa imagem remota falhe.

## Compartilhamento

Antes de publicar, configure `og:image` e `twitter:image` em `index.html` com a URL absoluta da imagem principal depois de conhecer o domínio final. Alguns validadores de redes sociais exigem URL absoluta para gerar prévias.
