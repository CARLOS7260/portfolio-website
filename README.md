# 🌟 Portfolio Website - Site Pessoal Moderno

Um site pessoal/portfólio responsivo e moderno desenvolvido com **HTML5**, **CSS3**, **JavaScript** e **Node.js**, demonstrando habilidades em desenvolvimento frontend, design responsivo e integração backend.

## 🚀 Funcionalidades

### 🎨 Design Moderno e Responsivo
- **Design limpo** e profissional
- **Totalmente responsivo** para todos os dispositivos
- **Animações suaves** e transições elegantes
- **Tema consistente** com gradientes e cores modernas
- **Tipografia** otimizada com Google Fonts

### 📱 Experiência do Usuário
- **Navegação suave** com scroll behavior
- **Menu mobile** com animações
- **Indicadores visuais** de seção ativa
- **Loading states** e feedback visual
- **Notificações** para ações do usuário

### 🔧 Funcionalidades Técnicas
- **API REST** para dados dinâmicos
- **Formulário de contato** com validação
- **Envio de emails** via Nodemailer
- **SEO otimizado** com meta tags
- **Performance** otimizada
- **PWA ready** com Service Worker

### 📊 Seções do Portfólio
- **Hero Section** com apresentação pessoal
- **Sobre Mim** com estatísticas e bio
- **Habilidades** com barras de progresso animadas
- **Projetos** com cards interativos
- **Experiência** com timeline visual
- **Contato** com formulário funcional

## 🛠️ Tecnologias Utilizadas

### Frontend
- **HTML5** - Estrutura semântica
- **CSS3** - Estilos modernos com SCSS
- **JavaScript ES6+** - Interatividade
- **CSS Grid & Flexbox** - Layout responsivo
- **CSS Animations** - Animações suaves
- **Intersection Observer** - Animações on scroll

### Backend
- **Node.js** - Runtime JavaScript
- **Express.js** - Framework web
- **Nodemailer** - Envio de emails
- **express-validator** - Validação de dados
- **Helmet** - Segurança
- **Compression** - Otimização

### Ferramentas
- **SCSS** - Pré-processador CSS
- **Webpack** - Bundling
- **Babel** - Transpilação JavaScript
- **ESLint** - Linting
- **Nodemon** - Desenvolvimento

## 🚀 Como Executar

### Pré-requisitos
- Node.js (versão 16 ou superior)
- npm ou yarn

### 1. Clone o repositório
```bash
git clone https://github.com/seu-usuario/portfolio-website.git
cd portfolio-website
```

### 2. Instale as dependências
```bash
npm install
```

### 3. Configure as variáveis de ambiente
```bash
cp env.example .env
```

Edite o arquivo `.env`:
```env
NODE_ENV=development
PORT=3000
EMAIL_USER=seu-email@gmail.com
EMAIL_PASS=sua-senha-de-app
```

### 4. Execute o projeto

**Desenvolvimento:**
```bash
npm run dev
```

**Produção:**
```bash
npm start
```

**Build:**
```bash
npm run build
```

O site estará disponível em `http://localhost:3000`.

## 📁 Estrutura do Projeto

```
portfolio-website/
├── public/                 # Arquivos estáticos
│   ├── css/               # CSS compilado
│   ├── js/                # JavaScript compilado
│   ├── images/            # Imagens
│   ├── index.html         # Página principal
│   └── ...
├── src/                   # Código fonte
│   ├── scss/              # Estilos SCSS
│   │   └── main.scss      # Arquivo principal
│   └── js/                # JavaScript
│       └── main.js        # Arquivo principal
├── server.js              # Servidor Express
├── package.json           # Dependências
└── README.md
```

## 🎨 Design System

### Cores
```scss
:root {
  --primary-color: #667eea;
  --secondary-color: #764ba2;
  --accent-color: #f093fb;
  --text-primary: #2d3748;
  --text-secondary: #4a5568;
  --text-muted: #718096;
  --bg-primary: #ffffff;
  --bg-secondary: #f7fafc;
}
```

### Tipografia
- **Fonte Principal**: Inter (Google Fonts)
- **Tamanhos**: Sistema de escala modular
- **Pesos**: 300, 400, 500, 600, 700

### Espaçamento
- **Sistema**: Baseado em múltiplos de 4px
- **Escala**: 0.25rem a 5rem
- **Responsivo**: Adaptável por breakpoint

## 📱 Responsividade

### Breakpoints
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

### Estratégia
- **Mobile First** - Design baseado em mobile
- **Progressive Enhancement** - Melhorias para telas maiores
- **Flexible Grid** - CSS Grid e Flexbox
- **Fluid Typography** - Tamanhos responsivos

## 🔧 API Endpoints

### Contato
- `POST /api/contact` - Enviar mensagem de contato

### Portfolio
- `GET /api/portfolio` - Dados do portfólio

### Health Check
- `GET /health` - Status da aplicação

## 📧 Configuração de Email

### Gmail (Recomendado)
1. Ative a verificação em 2 etapas
2. Gere uma senha de app
3. Use a senha de app no `.env`

### Outros Provedores
Configure o Nodemailer conforme a documentação oficial.

## 🎯 SEO e Performance

### SEO
- **Meta tags** otimizadas
- **Open Graph** para redes sociais
- **Structured Data** (JSON-LD)
- **Sitemap** automático
- **Robots.txt** configurado

### Performance
- **Lazy loading** de imagens
- **Compressão** de assets
- **Minificação** de CSS/JS
- **Cache** de recursos estáticos
- **Service Worker** para PWA

## 🚀 Deploy

### Heroku
1. Conecte seu repositório ao Heroku
2. Configure as variáveis de ambiente
3. Deploy automático

### Vercel
1. Conecte o repositório ao Vercel
2. Configure as variáveis de ambiente
3. Deploy automático

### Netlify
1. Conecte o repositório ao Netlify
2. Configure build settings
3. Deploy automático

## 📊 Métricas de Performance

### Core Web Vitals
- **LCP** (Largest Contentful Paint): < 2.5s
- **FID** (First Input Delay): < 100ms
- **CLS** (Cumulative Layout Shift): < 0.1

### Lighthouse Score
- **Performance**: 90+
- **Accessibility**: 95+
- **Best Practices**: 95+
- **SEO**: 100

## 🔒 Segurança

### Implementações
- **Helmet.js** para headers de segurança
- **Rate limiting** para APIs
- **Validação** de dados de entrada
- **Sanitização** de inputs
- **CORS** configurado

### Headers de Segurança
- **Content Security Policy**
- **X-Frame-Options**
- **X-Content-Type-Options**
- **Referrer-Policy**

## 🧪 Testes

### Testes Manuais
- [ ] Navegação em todas as seções
- [ ] Formulário de contato
- [ ] Responsividade em diferentes dispositivos
- [ ] Performance em conexões lentas
- [ ] Acessibilidade com leitores de tela

### Testes Automatizados (Futuro)
- [ ] Testes unitários com Jest
- [ ] Testes E2E com Cypress
- [ ] Testes de performance com Lighthouse CI

## 🔮 Melhorias Futuras

- [ ] **Modo escuro** com toggle
- [ ] **Blog** integrado
- [ ] **Sistema de comentários**
- [ ] **Analytics** com Google Analytics
- [ ] **Chat** em tempo real
- [ ] **Multi-idioma** (i18n)
- [ ] **CMS** headless
- [ ] **Testes automatizados**

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 👨‍💻 Desenvolvido por

**Seu Nome** - Desenvolvedor Full Stack

- GitHub: [@seu-usuario](https://github.com/seu-usuario)
- LinkedIn: [Seu Perfil](https://linkedin.com/in/seu-perfil)
- Email: seu@email.com
- Website: https://seuportfolio.com

---

⭐ **Se este projeto te ajudou, considere dar uma estrela!**

## 🎯 Demonstração de Habilidades

Este projeto demonstra:
- **Desenvolvimento Frontend** moderno e responsivo
- **Design System** consistente e escalável
- **Performance** e otimização
- **SEO** e acessibilidade
- **Integração Backend** com APIs
- **UX/UI** de alta qualidade
- **Deploy** e DevOps básico
- **Código limpo** e bem documentado

## 📞 Contato

Para dúvidas, sugestões ou oportunidades de trabalho:

- **Email**: seu@email.com
- **LinkedIn**: [Seu Perfil](https://linkedin.com/in/seu-perfil)
- **GitHub**: [@seu-usuario](https://github.com/seu-usuario)

---

**Obrigado por visitar meu portfólio! 🚀**
