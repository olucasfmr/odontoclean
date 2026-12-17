# Direção visual da Odontoclean

**Situação: provisória.** A clínica ainda vai enviar a identidade visual. Quando ela chegar, as cores, a fonte e os ícones daqui devem ser trocados pelos oficiais.

**Leitura do design:** site de uma clínica odontológica de bairro, para pacientes de Lauro de Freitas, em estilo clínico azul e branco.

Dial: ENERGY 2 / RHYTHM 2 / MOTION 1

## Cores (provisórias)

Definidas em `app/globals.css`.

| Uso | Cor | Motivo |
|---|---|---|
| Ações e blocos fortes | `#0b1f66` | Azul escuro, com bom contraste para texto branco |
| Marca e links | `#0931c4` | Azul próximo ao do logo |
| Blocos de apoio | `#a9c1f4` e `#e7eefc` | Versões claras da mesma cor, para separar seções sem criar cores novas |
| Texto | `#141414` | Leitura confortável |
| Estrelas | âmbar | Usada só nas avaliações |

## Tipografia e ícones (provisórios)

- **Inter:** legível em telas pequenas, com números claros para telefone e horário.
- **Lucide:** só no menu e no rodapé, sempre ao lado do nome ou com rótulo acessível.

## Composição

- **Elemento próprio:** blocos arredondados que encostam nas bordas da tela e imagens de raio-x em azul.
- **Títulos** sem etiqueta acima. A exceção é "Avaliações no Google", que informa a fonte.
- **Tratamentos:** Implantes e Ortodontia em destaque, por decisão do dono. A ordem está em `lib/site.ts`.
- **Seta ↗:** só em botões que abrem WhatsApp, Google ou Maps. Nunca em telefone ou link interno.
- **Faixa azul de agendamento:** aparece uma vez, sem repetição no rodapé.

## Movimento

- Entrada única no topo e no rodapé, rolagem suave com Lenis e resposta ao toque. Sem animação a cada seção.
- Uma só curva: `--ease-out` em `app/globals.css`.
- Com "reduzir movimento" ligado, nada se desloca.

## Texto

- Português direto, em tom de recepção atenciosa.
- Afirmações com fonte: anos de atuação (Instagram da clínica), nota e avaliações (Google, dez/2026).
- Sem travessão e sem frases prontas.

## Aguardando a clínica

- [ ] Identidade visual: cores, fontes e logo em alta
- [ ] Nomes ou logos dos convênios
- [ ] Fotos de antes e depois, com autorização dos pacientes (as atuais, em `public/procedimentos`, são simulações: os "depois" foram gerados por IA; ao trocar, rever o título da seção e o aviso "Imagem ilustrativa")
- [ ] Fotos reais da clínica e da equipe (todas as atuais são ilustrativas)
- [ ] Horário de sábado
- [ ] Nome e CRO do responsável técnico
