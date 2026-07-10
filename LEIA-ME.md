# Caderno de Vendas — app instalável (PWA)

Esta pasta contém um app web completo que se instala no telemóvel Android como
se fosse um app normal (ícone na tela inicial, abre em tela cheia, funciona
offline). Não passa pela Google Play — é instalado diretamente do navegador.

## Passo 1 — Colocar o app "no ar"
Para o telemóvel conseguir instalar o app (com ícone, offline, etc.), estes
ficheiros precisam estar hospedados num endereço https — não funciona abrindo
o `index.html` diretamente do ficheiro. A forma mais rápida e gratuita:

1. Acesse **https://app.netlify.com/drop** no computador.
2. Arraste esta pasta inteira (`pwa`) para a área indicada no site.
3. Em poucos segundos o Netlify devolve um endereço (ex: `https://algumnome.netlify.app`).

(Outras opções que também funcionam: GitHub Pages, Vercel, Firebase Hosting.)

## Passo 2 — Instalar no telemóvel Android
1. Abra esse endereço no **Google Chrome** do telemóvel.
2. Toque no menu (⋮) no canto superior direito.
3. Toque em **"Instalar aplicativo"** ou **"Adicionar à tela inicial"**.
4. Confirme. Vai aparecer um ícone do "Caderno de Vendas" na tela inicial,
   igual a qualquer outro app.

## O que funciona offline
Depois da primeira abertura, o app funciona sem internet — os lançamentos,
dívidas e a meta ficam guardados no próprio telemóvel. A única função que
precisa de internet é o **"Exportar para Excel"**, porque ele usa uma
biblioteca carregada da web.

## Sobre os dados
Tudo fica guardado localmente, no navegador/app do telemóvel — nada é enviado
para nenhum servidor. Se desinstalar o app ou limpar os dados do navegador,
as informações são apagadas. Use o botão "Exportar para Excel" de vez em
quando para guardar uma cópia de segurança.

## Quer testar no computador antes?
Dentro desta pasta, rode:
```bash
python3 -m http.server 8080
```
E abra `http://localhost:8080` no navegador.
