# Epcon Advogados — Site institucional

Landing page estática (HTML + CSS + JS puro, sem build), com:

- Barra de urgência, hero com prova social embutida e faixa de números
- Seção de serviços, "como funciona" e seção "sobre"
- **Simulador de dívida** interativo (calcula quanto falta pagar e quanto
  uma redução de 30/50/80% representaria, com link pronto para o WhatsApp)
- Equipe, depoimentos (placeholders — ver nota abaixo), FAQ em acordeão,
  blog e formulário de contato que abre o WhatsApp com os dados preenchidos

## Rodar localmente

Não precisa de build. Qualquer servidor estático funciona:

```bash
npx serve .
```

Ou simplesmente abra `index.html` no navegador.

## Estrutura

```
index.html      — todo o conteúdo e estrutura da página
styles.css      — todo o visual (tema claro/escuro já embutido nas seções)
script.js       — FAQ, simulador e formulário -> WhatsApp
vercel.json     — configuração mínima de deploy
```

## Pendências antes de publicar para o cliente

- [ ] Substituir os três placeholders `[DEPOIMENTO ...]` na seção "Quem já
      passou por isso" por depoimentos reais, **com autorização por escrito**
      do cliente antes de publicar (nome, cidade e tipo de caso).
- [ ] Confirmar os números usados (18 anos de atuação / desde 2006, 3.000
      clientes, R$ 120 milhões, até 80% de desconto) com o escritório —
      claims de resultado em publicidade jurídica têm regras da OAB.
- [ ] Trocar os avatares com iniciais por fotos reais da equipe, se houver.
- [ ] Trocar o wordmark "EPCON" por um arquivo de logo, se houver.

## Deploy no Vercel

Depois de subir este projeto para o GitHub (veja abaixo), importe o
repositório em https://vercel.com/new — o Vercel detecta que é um site
estático automaticamente (não precisa configurar build command nem output
directory). Qualquer push na branch principal gera um novo deploy.
