# Projeto: Lista de Contatos

Aplicacao React com TypeScript para gerenciamento de contatos, usando Redux Toolkit para estado global e Styled Components para estilizacao.

## Funcionalidades

- Adicionar contato com nome completo, e-mail e telefone
- Editar contato existente
- Remover contato da lista
- Validacao de formulario:
  - nome obrigatorio
  - e-mail obrigatorio e com formato valido
  - telefone obrigatorio

## Tecnologias

- React
- TypeScript
- Redux Toolkit + React Redux
- Styled Components
- Vite

## Como executar localmente

```bash
npm install
npm run dev
```

## Build e qualidade

```bash
npm run lint
npm run build
```

## Estrutura principal

- `src/store`: configuracao da store e slice de contatos
- `src/components`: formulario, lista e item de contato
- `src/styles`: tema, estilos globais e componentes de layout
- `src/types`: tipos de dominio
