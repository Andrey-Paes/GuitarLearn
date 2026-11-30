# GuitarLearn

Site para aprender música do zero até o campo harmônico, com simulador do instrumento, som e exemplos em hinos.

Site: https://andrey-paes.github.io/GuitarLearn/

## Instrumentos

| Página | O que tem |
|---|---|
| `index.html` | **Violão e guitarra**: 16 fases, braço do violão, hinos da Harpa rearmonizados, modos, empréstimo modal, acordes de passagem e solos de guitarra |
| `teclado.html` | **Teclado**: 12 fases para quem nunca tocou, teclado de 61 teclas (piano, órgão, harmônio…), pedal sustain e acordes nas teclas |
| `baixo.html` | **Baixo**: 12 fases, braço de 4 cordas, tônica e quinta, arpejos, baixo caminhando e grooves com bateria |

## Arquivos

- `instrumentos.js`: núcleo usado pelo teclado e pelo baixo (teoria, som, trilha de fases, popups, mapa dos graus, passagens, teste rápido).
- `instrumentos.css`: visual do teclado e do baixo (o mesmo do site do violão).
- `hinos.js`: hinos de domínio público (acordes e melodia) usados pelo teclado e pelo baixo.

Os sons gravados vêm de [tonejs-instruments](https://github.com/nbrosowsky/tonejs-instruments) e dos samples de bateria do Tone.js. Sem internet, o site usa som sintetizado.
