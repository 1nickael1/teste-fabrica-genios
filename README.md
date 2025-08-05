# Sistema de Formulários Dinâmicos

Uma aplicação web moderna para criação e resposta de formulários dinâmicos com condicionalidades, desenvolvida com Next.js, TypeScript, TailwindCSS e Shadcn/ui.

## 🚀 Funcionalidades

- **Formulários Dinâmicos**: Crie formulários personalizados com diferentes tipos de perguntas
- **Edição de Formulários**: Edite formulários existentes com todas as funcionalidades
- **Edição de Perguntas**: Edite perguntas existentes (título, tipo, opções, condicionalidades)
- **Condicionalidades**: Mostre perguntas baseadas nas respostas anteriores
- **Tipos de Perguntas**: Suporte a texto, múltipla escolha, seleção única e caixas de seleção
- **Orientação/Explicação**: Campo de texto para dar dicas sobre como responder
- **Opções Dinâmicas**: Defina opções de escolha durante a criação
- **Validação**: Sistema de validação para campos obrigatórios
- **Respostas**: Coleta e visualização de respostas
- **Interface Moderna**: Design responsivo e intuitivo

## 🛠️ Tecnologias

- **Next.js 14** - Framework React com App Router
- **TypeScript** - Type safety e melhor desenvolvimento
- **TailwindCSS** - Framework CSS utilitário
- **Shadcn/ui** - Componentes React modernos
- **LocalStorage** - Armazenamento local dos dados

## 📋 Pré-requisitos

- Node.js 18+ 
- npm, yarn ou pnpm

## 🚀 Instalação

1. **Clone o repositório:**
```bash
git clone [https://github.com/1nickael1/teste-fabrica-genios]
cd teste-fabrica-genios
```

2. **Instale as dependências:**
```bash
npm install
```

3. **Execute o projeto:**
```bash
npm run dev
```

4. **Acesse a aplicação:**
Abra [http://localhost:3000](http://localhost:3000) no seu navegador.

## 📁 Estrutura do Projeto

```
src/
├── app/                          # Páginas da aplicação (App Router)
│   ├── page.tsx                  # Página inicial
│   ├── formularios/
│   │   ├── criar/
│   │   │   └── page.tsx         # Criar formulário
│   │   ├── [id]/
│   │   │   └── page.tsx         # Detalhes do formulário
│   │   └── responder/
│   │       └── [id]/
│   │           └── page.tsx     # Responder formulário
├── components/                   # Componentes React
│   ├── ui/                      # Componentes Shadcn/ui
│   └── formulario/              # Componentes específicos
│       ├── FormularioBuilder.tsx
│       ├── FormularioRenderer.tsx
│       └── PerguntaInput.tsx
├── lib/                         # Utilitários e tipos
│   ├── types.ts                 # Tipos TypeScript
│   ├── utils.ts                 # Funções utilitárias
│   └── mock-data.ts             # Dados mockados
└── hooks/                       # Hooks personalizados
    └── useFormulario.ts
```

## 🎯 Como Usar

### Criando um Formulário

1. Acesse a página inicial
2. Clique em "Criar Novo Formulário"
3. Preencha o título e descrição
4. Adicione perguntas clicando em "Adicionar Pergunta"
5. Configure o tipo de pergunta e opções
6. Salve o formulário

### Editando um Formulário

1. Acesse a página de detalhes do formulário
2. Clique em "Editar Formulário"
3. Modifique título, descrição ou ordem
4. Adicione, edite ou remova perguntas
5. **Para editar perguntas existentes**:
   - Clique em "Editar" na pergunta desejada
   - Modifique título, código, tipo, orientação, ordem
   - Configure opções de escolha (para perguntas de escolha)
   - Configure condicionalidades (para sub-perguntas)
   - Clique em "Salvar Alterações"
6. Configure condicionalidades e opções
7. Clique em "Atualizar Formulário"

### Tipos de Perguntas

- **Texto**: Campo de texto livre
- **Múltipla Escolha**: Radio buttons com uma opção
- **Seleção Única**: Dropdown com uma opção
- **Caixas de Seleção**: Checkboxes com múltiplas opções

### Respondendo Formulários

1. Na página inicial, clique em "Responder" em um formulário
2. Preencha as perguntas conforme solicitado
3. Perguntas condicionais aparecerão baseadas nas suas respostas
4. Clique em "Enviar Formulário"

### Visualizando Respostas

1. Clique em "Ver Detalhes" em um formulário
2. Visualize estatísticas e respostas coletadas
3. Analise os dados de forma detalhada

## 🔧 Scripts Disponíveis

```bash
# Desenvolvimento
npm run dev

# Build de produção
npm run build

# Executar build de produção
npm start

# Linting
npm run lint
```

## 📊 Dados Mockados

A aplicação inclui dados de exemplo para demonstração:

- **Formulário de Cadastro**: Exemplo com condicionalidades
- **Pesquisa de Satisfação**: Exemplo com diferentes tipos de perguntas

Os dados são salvos no localStorage do navegador.

## 🎨 Componentes Principais

### FormularioBuilder
Interface para criar e editar formulários com:
- Adição/remoção de perguntas
- Configuração de tipos e opções
- Validação de campos obrigatórios

### FormularioRenderer
Renderização dinâmica de formulários com:
- Suporte a condicionalidades
- Validação em tempo real
- Diferentes tipos de input

### PerguntaInput
Componente para renderizar diferentes tipos de perguntas:
- Input de texto
- Radio buttons
- Dropdown
- Checkboxes

## 🔄 Funcionalidades Avançadas

### Condicionalidades
Sistema que permite mostrar perguntas baseadas em respostas anteriores:

```typescript
// Exemplo de condicionalidade
{
  perguntaId: "tipo_conta",
  operador: "igual",
  valor: "Pessoa Jurídica"
}
```

### Validação
- Campos obrigatórios são validados
- Mensagens de erro claras
- Validação em tempo real

### Responsividade
- Interface adaptável para mobile
- Design moderno e acessível
- Navegação intuitiva

## 🚀 Deploy

Para fazer deploy em produção:

```bash
npm run build
npm start
```

Ou use plataformas como Vercel, Netlify ou Railway.

## 🤝 Contribuição

1. Faça um fork do projeto
2. Crie uma branch para sua feature
3. Commit suas mudanças
4. Push para a branch
5. Abra um Pull Request

## 📝 Licença

Este projeto é de código aberto e está disponível sob a licença MIT.

## 🆘 Suporte

Se encontrar algum problema ou tiver dúvidas:

1. Verifique se todas as dependências estão instaladas
2. Certifique-se de que está usando Node.js 18+
3. Limpe o cache: `npm run dev -- --clear`
4. Verifique o console do navegador para erros

