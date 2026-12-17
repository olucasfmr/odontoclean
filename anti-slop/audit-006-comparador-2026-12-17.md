# Auditoria 006: comparador de antes e depois

Data: 2026-12-17. Critérios das skills do Emil e do antislop (geral, human, layoutmobile e copywriting). Medido no Chrome, com o servidor de desenvolvimento. Os oito itens foram corrigidos depois, com aprovação do dono.

| # | Prioridade | Regra | Onde | Achado | Correção proposta |
|---|---|---|---|---|---|
| 39 | ALTA | R-39 | `image-compare.tsx` | Para leitores de tela, o valor anda ao contrário: seta para a direita e Home diminuem ou zeram números que deveriam seguir a barra. | Anunciar a posição da barra, com Home em 0 à esquerda e End em 100 à direita |
| 40 | MÉDIA | Emil: teclado sem animação | `image-compare.tsx` | Cada seta, Home ou End dispara uma mola de cerca de 250 ms. | Mover na hora quando vier do teclado; manter a mola no clique |
| 41 | MÉDIA | R-40 | `public/procedimentos` | Os 8 PNG originais (9,6 MB) não são usados, mas iriam junto na publicação. | Tirar da pasta `public` e guardar fora do site |
| 42 | BAIXA | Emil: animar só transform e opacity | `image-compare.tsx` | O botão muda de 44 para 56px animando largura e altura. | Tamanho fixo; só as setas se afastam |
| 43 | BAIXA | Coerência | `image-compare.tsx` | O duplo clique leva a barra para 50%, não para a posição inicial. No implante, isso esconde a falha. | Voltar à posição inicial de cada caso |
| 44 | BAIXA | R-27 | `image-compare.tsx` | Se as fotos não carregarem, as duas descrições aparecem uma sobre a outra. | Esconder o texto sobreposto e manter a descrição para leitores de tela |
| 45 | BAIXA | R-03, WCAG 1.4.4 | `image-compare.module.css` | Em 320px, o "Depois" do implante começa invisível. Com fonte em 200%, os rótulos crescem só até cerca de 17px. | Reduzir as margens e pôr os rótulos fora da foto quando a letra for grande |
| 46 | BAIXA | R-38, texto | `Results.tsx` | "Ver mais no Instagram", ao lado de simulações, sugere que lá há mais do mesmo. | "Ver o Instagram da clínica" |

## O que passou

- Contraste: rótulos 14,98; legenda 7,81; setas do botão 14,98 e 12,86 ao passar o mouse.
- Foco visível com contorno duplo; botão de 44px; cada comparador tem nome próprio.
- Toque: arrastar para o lado move a barra; arrastar na vertical rola a página.
- Interromper um movimento no meio continua de onde estava, sem salto.
- Com movimento reduzido, a barra muda sem animação.
- Sem rolagem lateral nas larguras e nos tamanhos de fonte testados.
- Fotos carregam só ao chegar perto da seção; 272 KB no celular; deslocamento de layout 0.
- Alto contraste do Windows: barra, botão e rótulos visíveis. Sem JavaScript, as fotos aparecem.
- Títulos em ordem. Simulação identificada no título e em cada foto.

## Sem conclusão

- Arraste com processador 4x mais lento: mediana de 16,7 ms por quadro, mas 14 de 226 quadros passaram de 34 ms. Foi no servidor de desenvolvimento, que é mais lento; repetir na versão final e em celular real.
- Não testado: celular real, Safari, Firefox e leitor de tela.

## Antes de publicar

Os "depois" trazem marca de imagem gerada por IA. São só para teste: trocar por casos reais, com autorização dos pacientes, e confirmar com o CRO-BA as regras de divulgação de antes e depois.

## Resultado após as correções

| # | Resultado |
|---|---|
| 39 | O valor anunciado segue a barra: Home 0, End 100, seta para a direita aumenta. Texto: "Antes 60%, depois 40%". |
| 40 | Pelo teclado, a barra muda na hora. |
| 41 | PNG movidos para `fotos-originais/procedimentos`. Em `public` ficaram só os WebP (464 KB). |
| 42 | Botão fixo em 44px. |
| 43 | Duplo clique volta à posição inicial de cada caso. |
| 44 | Sem texto sobreposto quando a foto falha. |
| 45 | Rótulos visíveis nas larguras 320, 360, 390, 768 e 1440. Com letra grande no celular, vão para baixo da foto. |
| 46 | Link "Ver o Instagram da clínica". |

Testes: 52 de 52 cliques no computador, 44 de 44 no celular, 20 de 20 combinações de letra sem rolagem lateral, nenhum erro no console, build sem erros.

Arraste na versão final, com processador 4x mais lento, em 3 medições: mediana de 16,7 ms por quadro e 2 quadros acima de 34 ms em cada uma. Isso responde ao ponto deixado sem conclusão.

O axe só aponta o carrossel de avaliações no celular, exceção já aceita na auditoria 005.
