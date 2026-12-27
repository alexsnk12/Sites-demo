# SOS Guincho

Protótipo de aplicativo de socorro rodoviário 24h em Brasília/DF, com interface estilo app de motorista: mapa interativo, GPS do navegador (com fallback para Brasília/DF), escolha de serviço, estimativa de preço/tempo, formulário de solicitação e fluxo simulado de prestador a caminho.

**No ar:** https://alexsnk12.github.io/Sites-demo/sos-guincho/

## Serviços (valores de demonstração)

- Guincho — a partir de R$ 150
- Bateria descarregada — a partir de R$ 80
- Pneu furado — a partir de R$ 60
- Abastecimento — a partir de R$ 40

## Estrutura

- `index.html` — página completa (HTML/CSS/JS puro, mobile-first)
- `assets/` — runtime de mapa interativo e helpers

## Estado atual

Demonstração funcional de interface: nenhum prestador real é acionado, o prestador a caminho é simulado e o WhatsApp ainda não tem número configurado (o botão mostra a mensagem pronta). O botão de emergência liga para 193 (Bombeiros) e 190 (Polícia Militar).

## Para virar produto real

1. Rede de prestadores parceiros em Brasília/DF (cadastro, área de cobertura, disponibilidade)
2. Backend para receber solicitações e despachar para o prestador mais próximo
3. Número oficial de WhatsApp/telefone da operação
4. Pagamento no app (Pix/cartão) e regras de preço por distância
5. Acompanhamento em tempo real do prestador e avaliação pós-atendimento
