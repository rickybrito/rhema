# RHEMA Streetwear · site oficial

Site estático (HTML, CSS e JavaScript, sem build) inspirado na Farfetch. Vitrine online da coleção, com saco de pedidos que envia a lista de peças para o WhatsApp da RHEMA.

## Pôr no Vercel

**Opção A, pela linha de comandos (mais rápida)**

```bash
cd rhema-site
npx vercel          # primeira vez: entra na conta e aceita as perguntas (framework: Other)
npx vercel --prod   # publica em produção e dá o link final
```

**Opção B, pelo GitHub**

1. Cria um repositório novo e envia o conteúdo desta pasta (o `index.html` fica na raiz).
2. No Vercel: Add New > Project > escolhe o repositório.
3. Framework Preset: **Other**. Build Command e Output Directory ficam vazios.
4. Deploy.

O `vercel.json` define só cache e cabeçalhos de segurança. O site fica indexável pelo Google.

## Como editar

| O quê | Onde |
|---|---|
| Preços (em MT) | `js/data.js`, campo `"price"` de cada produto. Se estiver `null`, aparece "Consultar preço". |
| Número de WhatsApp dos pedidos | `js/data.js`, campo `"whatsapp"` no fim (código do país + número, sem espaços: `258862888482`). |
| Nomes, descrições, cores | `js/data.js` e, para textos fixos, `js/app.js` |
| Fotos | `img/m` e `img/m2` (modelos), `img/d` (detalhe da estampa), `img/ref` (fotos do cliente) |
| Cores e tipografia | `css/style.css`, bloco `:root` no topo |

## Notas

- O saco soma os preços e abre o WhatsApp com o pedido escrito (peças, tamanhos e total). Não há pagamento online: o pagamento e a entrega combinam-se por WhatsApp.
- Modo claro por defeito, com botão para modo escuro (fica guardado no navegador).
- Fontes (Bodoni Moda e Hanken Grotesk) estão na pasta `fonts`, sem pedidos a terceiros.
