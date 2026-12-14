# HelpTech — Site novo

Site da **HelpTech — assistência técnica e soluções digitais**, Piedade,
Jaboatão dos Guararapes, PE. Rebuild do site atual
[helptech-six.vercel.app](https://helptech-six.vercel.app).

## Stack

- **Next.js 15** (App Router) + React 19 + TypeScript
- Sem backend, sem banco de dados — site 100% estático
- CSS próprio, mobile-first, responsivo
- Imagens otimizadas em `public/` (vindas da pasta `helptech` do Google Drive)

## Conteúdo

- Hero com CTA de WhatsApp
- Serviços de manutenção: informática, redes, eletroeletrônicos,
  eletrodomésticos, comercial, academias e clínicas
- Soluções digitais: aplicativos, sistemas e sites; tráfego e marketing
  digital; automação e agentes de IA (WhatsApp, n8n, CRM)
- Por que escolher a HelpTech
- Área de atendimento: Jaboatão praias e adjacências (Piedade, Candeias,
  Barra de Jangada, Prazeres, Massangana e região)
- Horários: segunda a sexta, 9h–18h; sábado, 9h–12h
- Contato: WhatsApp **(81) 8666-9219** (`wa.me/558186669219`) e
  helptech.pe@gmail.com

> **Importante:** o telefone é sempre **sem o 9**: `(81) 8666-9219`. O site
> antigo mostrava `(81) 98666-9219` — esse número está errado e não pode
> voltar. Não há seção de depoimentos (os do site antigo eram fictícios) e
> nenhum número/estatística não verificada.

## Rodar localmente

```bash
npm install
npm run dev
```

Abrir [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm start
```

## Publicar na Vercel (mesmo link, sem mudar a URL)

O projeto atual `helptech-six.vercel.app` já está ligado a um repositório
GitHub. Para atualizar o site sem mudar o link:

1. Subir este projeto para o **mesmo repositório GitHub** do site atual
   (substituindo o conteúdo antigo), na branch que a Vercel usa
   (normalmente `main`).
2. A Vercel detecta o push e faz o deploy automaticamente — o endereço
   `https://helptech-six.vercel.app` continua o mesmo.

Ou, com a Vercel CLI, dentro da pasta do projeto:

```bash
npx vercel --prod
```

Na primeira vez, a CLI pergunta qual projeto vincular — escolha o projeto
existente `helptech-six` para manter o mesmo domínio.

## Estrutura

```
app/
  layout.tsx        SEO (pt-BR), Open Graph, JSON-LD, header, rodapé
  page.tsx          todas as seções da página
  globals.css       design system (azul escuro / tech)
  components/
    Header.tsx      menu responsivo
    OpenNow.tsx     "aberto agora" conforme o horário de Recife
public/
  logo.png          logotipo HelpTech (versão fundo escuro)
  hero.jpg          imagem do hero
  manutencao.jpg    imagem da seção de manutenção
  por-que.jpg       imagem da seção "por que escolher"
  chama.jpg         mascote "É só chamar!" da seção de contato
  og.jpg            imagem Open Graph (1200x630)
  favicon.png       favicon
  apple-touch-icon.png
imagens-drive/      imagens originais vindas do Google Drive (fonte)
```

## Imagens

As imagens de `imagens-drive/` vieram da pasta `helptech` do Google Drive
do proprietário. A imagem `imagem-0009dd8c.png` **não foi usada**: ela traz
o número antigo errado `(81) 98666-9219` gravado na arte.
