# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


# Gisele Galvão - Designer de Sobrancelhas

Landing page profissional para serviços de design de sobrancelhas.

## 🚀 Tecnologias

- React 18
- Vite
- CSS3 com design responsivo
- JavaScript ES6+

## 📦 Instalação

1. Extraia o arquivo .zip
2. Navegue até a pasta do projeto:
```bash
cd gisele-galvao-eyebrows
```

3. Instale as dependências:
```bash
npm install
```

## 🛠️ Comandos Disponíveis

### Desenvolvimento
```bash
npm run dev
```
Inicia o servidor de desenvolvimento. Acesse http://localhost:5173

### Build de Produção
```bash
npm run build
```
Gera os arquivos otimizados na pasta `dist/`

### Preview da Produção
```bash
npm run preview
```
Visualiza o build de produção localmente

### Lint
```bash
npm run lint
```
Verifica problemas no código

## 📁 Estrutura do Projeto

```
src/
├── components/
│   ├── Header.jsx      # Navegação
│   ├── Hero.jsx        # Seção principal
│   ├── Portfolio.jsx   # Galeria de trabalhos
│   ├── Services.jsx    # Serviços oferecidos
│   ├── Testimonials.jsx # Depoimentos
│   ├── Contact.jsx     # Formulário e contato
│   └── Footer.jsx      # Rodapé
├── App.jsx            # Componente principal
├── App.css           # Estilos principais
├── index.css         # Estilos globais
└── main.jsx          # Ponto de entrada
```

## 🎨 Customização

### Cores
As cores principais estão definidas no `:root` do arquivo `src/App.css`:
- Preto: `#1a1a1a`
- Rose: `#daa1a0`

### Logos
Substitua o arquivo `/public/logo.jpg` pela logo da Gisele Galvão.

### Contato
Atualize as informações de contato em:
- `src/components/Contact.jsx` (WhatsApp e Instagram)
- `src/components/Footer.jsx`

## 📱 Responsividade

O site é totalmente responsivo com breakpoints:
- Mobile: < 768px
- Tablet: 768px - 1024px  
- Desktop: > 1024px

## 🌐 Deploy

### Netlify
1. Faça o build: `npm run build`
2. Faça upload da pasta `dist/`

### Vercel
1. Conecte o repositório Git
2. Configure o build command: `npm run build`
3. Configure o output directory: `dist`

## ✅ Funcionalidades

- ✅ Design responsivo (mobile-first)
- ✅ Formulário de contato com validação
- ✅ Galeria de portfolio com modal
- ✅ Carrossel de depoimentos
- ✅ Navegação suave entre seções
- ✅ Links para WhatsApp e Instagram
- ✅ Otimizado para SEO
- ✅ Acessibilidade (contraste e navegação)

## 📧 Suporte

Para dúvidas ou customizações adicionais, entre em contato.