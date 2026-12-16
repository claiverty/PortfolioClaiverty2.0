# Portfólio · Design system

Uma página editorial para apresentar Claiverty Rodrigues como Engenheiro de Software e IA. O nome abre a página em escala grande. As telas dos produtos conduzem a leitura dos projetos.

## Fundamentos

- Fundo contínuo em branco quente (#FBF9F6) em todas as páginas. Grafite e cinzas para texto, divisórias e superfícies de destaque.
- Grafite para links de destaque e foco em superfícies claras, com cinza claro nas escuras. Os botões principais usam o contraste entre carvão e branco.
- Archivo para títulos, Geist para leitura e IBM Plex Mono para informações curtas, como datas. As famílias são carregadas localmente pela aplicação, com fontes do sistema como alternativa.
- Espaço generoso entre seções, linhas finas e cantos suaves nas mídias. Texto corrido limitado a 64 caracteres aproximados por linha.
- As seções compartilham o token de fundo. Imagens e diagramas podem ter cores próprias.

## Componentes previstos

| Componente | Uso |
| --- | --- |
| Ação | Link para navegação ou botão para ações locais. Variantes principal, secundária e textual. |
| Cabeçalho de seção | Título e descrição opcional para projetos, experiência e sobre. |
| Mídia de projeto | Captura real do produto, com texto alternativo e legenda quando acrescentar contexto. |
| Destaque de projeto | Mídia, resumo, empresa e link para o caso completo. DigiBusca ocupa a composição principal. |
| Item de experiência | Empresa, cargo, período e contribuições. Pode apontar para um caso relacionado. |
| Seletor de idioma | Links PT e EN para a mesma página no outro idioma, com o idioma atual identificado. |

Ações e navegação precisam de foco visível nas duas superfícies. No celular, os projetos empilham mídia e texto em ordem de leitura. As transições usam a duração compartilhada e respeitam a preferência por movimento reduzido.

## Organização no código

- `src/styles/tokens.css` centraliza cores, tipografia, espaço, dimensões e movimento.
- `src/styles/base.css` concentra estilos globais, tipografia base e foco.
- `src/components/ui` guarda as peças reutilizáveis e tipadas em React.
- As seções e páginas compõem essas peças e mantêm por perto os estilos específicos.
- O conteúdo PT/EN fica separado da interface. Componentes recebem seus textos por propriedades e usam os mesmos tokens nos dois idiomas.

Ao criar um estilo recorrente, acrescentar o valor em tokens antes de repeti-lo nos componentes. Criar componentes à medida que entram nas páginas.
