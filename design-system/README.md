# Sistema de Design — Reis Web Digital

Base única para gerar demos premium rápido, com padrão de qualidade e cara de cada nicho.

## Arquivos
- `tokens.css` — cores, tipografia, espaçamento, raios, sombras e os 6 temas por nicho.
- `reis.css` — componentes: header, hero, botões, card de catálogo, carrinho, calendário, como funciona, WhatsApp flutuante, rodapé.
- `reis.js` — seleção/carrinho, calendário (próximos 7 dias sem domingo, horários fictícios riscados) e finalização no WhatsApp.
- `index.html` — vitrine do sistema com troca de tema ao vivo.

## Temas
`barbearia` (escura/dourado) · `estetica` (clara/bege) · `tattoo` (preto/dourado) ·
`loja` (rosa) · `restaurante` (marrom/laranja) · `paisagismo` (verde).
Aplique com `<html lang="pt-BR" data-theme="tattoo">`.

## Gerar uma demo nova
1. Copie a pasta para `demos/<cliente>/` e use `index.html` da vitrine como esqueleto, removendo a barra de temas e a seção de tokens.
2. Troque o `data-theme` pelo nicho do cliente.
3. Hero: foto real do negócio/trabalho dele (post público ou foto original enviada). Sem foto real utilizável, embed oficial do post; ilustração/banco livre só como último recurso.
4. Catálogo: só serviços que o cliente realmente anuncia. Preço no card **somente** se o cliente passou; sem preço, escreva "Consultar no WhatsApp" e omita `data-price`. Nunca inventar preço de cliente; valor de exemplo precisa estar rotulado na página.
5. `Reis.init({whats:'55DDDNUMERO', negocio:'Nome do negócio'})` com o WhatsApp público do cliente; sem número público, placeholder `5500000000000` rotulado como demonstração.
6. Mantenha o selo "Demonstração Reis Web Digital" enquanto for demo.
7. Publique em pasta própria no repo `Sites-demo` e verifique a URL no ar antes de mandar ao prospecto.

## Regras da casa
- Foto real > ilustração. Preço de cliente nunca inventado.
- Horários ocupados e totais de exemplo são fictícios e rotulados.
- Nada de copiar material de terceiros: o sistema é nosso, inspirado no conceito de referência virar padrão.
