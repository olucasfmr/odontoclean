# Auditoria 003: antislop-layoutmobile

Data: 2026-12-17. Medido no Chrome, com toque simulado, em 320, 360, 430, 600, 640, 768, 820, 1024 e 1180px, mais 1280px e celular deitado (844x390). Os seis achados foram corrigidos depois, com aprovação do dono.

| # | Prioridade | Regra | Onde | Achado | Correção proposta |
|---|---|---|---|---|---|
| 21 | ALTA | R-03 | `Location.tsx`, `footer-section-4.tsx` | No tablet, os links de WhatsApp e telefone têm 24px de altura e 4px entre eles. Em 1024 e 1180px, os links do rodapé têm 32px, sem espaço entre eles. O mínimo para toque é 44px. O tamanho reduzido depende da largura, e não do uso de mouse. | Reduzir só quando houver mouse |
| 22 | MÉDIA | R-03 | `Stats.tsx`, 768px | O texto "Anos transformando sorrisos em Lauro de Freitas" ocupa quatro linhas e encosta no "+9". | Encurtar o texto e garantir espaço até o número |
| 23 | MÉDIA | R-03 | `Location.tsx`, `Team.tsx`, 768 a 1023px | O tablet recebe a coluna única do celular: metade da tela fica vazia ao lado do endereço. | Duas colunas a partir de 768px |
| 24 | MÉDIA | R-03, R-05 | `Stats.tsx`, 430 a 767px | Os quadros e a radiografia crescem com a tela: a seção tem 832px em 430 e 1138px em 600. | Limitar a altura dos quadros e da radiografia |
| 25 | BAIXA | R-03 | `Reviews.tsx`, 1024px | Três colunas de 285px deixam a avaliação mais longa com 911px de altura. | Adiar as três colunas para telas maiores |
| 26 | BAIXA | R-03 | `Header.tsx`, até 1279px | O menu é só um ícone, mesmo quando sobra espaço no cabeçalho. | Escrever "Menu" ao lado do ícone a partir de 640px |

## O que passou

- Sem rolagem lateral nas 11 medidas.
- Título do topo acompanha a tela, sem cortes.
- Tratamentos passam de 1 para 2 e para 4 colunas.
- Cabeçalho fixo de 72px; menu do celular funciona por toque.
- Nada depende de passar o mouse.

Exceção mantida: o crédito "OpenStreetMap" tem 24px de altura. É exigido pela licença e não é uma ação principal.

## Depois das correções

| # | Resultado |
|---|---|
| 21 | Links com 44px no toque, em todas as larguras medidas; tamanho menor só com mouse |
| 22 | Texto agora é "Anos em Lauro de Freitas", em duas linhas |
| 23 | Duas colunas a partir de 768px: Equipe de 817 para 411px, Contato de 961 para 626px |
| 24 | Seção de 1138 para 789px em 600px, e de 832 para 738px em 430px |
| 25 | Três colunas só a partir de 1120px; em 1024px os cartões ficaram mais largos |
| 26 | "Menu" escrito a partir de 640px |

Sem rolagem lateral nas 11 medidas. Os 7 itens do menu do celular levam à seção certa. `tsc` e `eslint` sem erros. Não testado em aparelho real.
