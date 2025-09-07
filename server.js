const express = require('express');
const path = require('path');
const compression = require('compression');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const nodemailer = require('nodemailer');
const { body, validationResult } = require('express-validator');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware de segurança
app.use(helmet({
    contentSecurityPolicy: {
        directives: {
            defaultSrc: ["'self'"],
            styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
            fontSrc: ["'self'", "https://fonts.gstatic.com"],
            scriptSrc: ["'self'", "'unsafe-inline'"],
            imgSrc: ["'self'", "data:", "https:"],
            connectSrc: ["'self'"]
        }
    }
}));

app.use(compression());

// Rate limiting
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutos
    max: 100 // máximo 100 requests por IP
});
app.use(limiter);

// Servir arquivos estáticos
app.use(express.static(path.join(__dirname, 'public')));

// Middleware para parsing JSON
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Configuração do Nodemailer
const transporter = nodemailer.createTransporter({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

// Rotas
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/about', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'about.html'));
});

app.get('/projects', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'projects.html'));
});

app.get('/contact', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'contact.html'));
});

// API para envio de email
app.post('/api/contact', [
    body('name')
        .trim()
        .isLength({ min: 2, max: 50 })
        .withMessage('Nome deve ter entre 2 e 50 caracteres'),
    body('email')
        .isEmail()
        .withMessage('Email inválido')
        .normalizeEmail(),
    body('subject')
        .trim()
        .isLength({ min: 5, max: 100 })
        .withMessage('Assunto deve ter entre 5 e 100 caracteres'),
    body('message')
        .trim()
        .isLength({ min: 10, max: 1000 })
        .withMessage('Mensagem deve ter entre 10 e 1000 caracteres')
], async (req, res) => {
    try {
        // Verificar erros de validação
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({
                success: false,
                message: 'Dados inválidos',
                errors: errors.array()
            });
        }

        const { name, email, subject, message } = req.body;

        // Configurar email
        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: process.env.EMAIL_USER,
            replyTo: email,
            subject: `Portfolio Contact: ${subject}`,
            html: `
        <h2>Nova mensagem do portfolio</h2>
        <p><strong>Nome:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Assunto:</strong> ${subject}</p>
        <p><strong>Mensagem:</strong></p>
        <p>${message.replace(/\n/g, '<br>')}</p>
        <hr>
        <p><em>Enviado em: ${new Date().toLocaleString('pt-BR')}</em></p>
      `
        };

        // Enviar email
        await transporter.sendMail(mailOptions);

        res.json({
            success: true,
            message: 'Mensagem enviada com sucesso! Entrarei em contato em breve.'
        });
    } catch (error) {
        console.error('Erro ao enviar email:', error);
        res.status(500).json({
            success: false,
            message: 'Erro interno do servidor. Tente novamente mais tarde.'
        });
    }
});

// API para dados do portfolio
app.get('/api/portfolio', (req, res) => {
    const portfolioData = {
        personal: {
            name: 'Seu Nome',
            title: 'Desenvolvedor Full Stack',
            location: 'São Paulo, SP',
            email: 'seu@email.com',
            phone: '+55 (11) 99999-9999',
            website: 'https://seuportfolio.com',
            bio: 'Desenvolvedor apaixonado por tecnologia, com experiência em desenvolvimento web full-stack. Especializado em React, Node.js e tecnologias modernas.',
            avatar: '/images/avatar.jpg'
        },
        skills: {
            frontend: [
                { name: 'HTML5', level: 95 },
                { name: 'CSS3', level: 90 },
                { name: 'JavaScript', level: 88 },
                { name: 'React', level: 85 },
                { name: 'Vue.js', level: 80 },
                { name: 'TypeScript', level: 75 }
            ],
            backend: [
                { name: 'Node.js', level: 90 },
                { name: 'Express', level: 88 },
                { name: 'Python', level: 85 },
                { name: 'MongoDB', level: 82 },
                { name: 'PostgreSQL', level: 80 },
                { name: 'Redis', level: 75 }
            ],
            tools: [
                { name: 'Git', level: 90 },
                { name: 'Docker', level: 80 },
                { name: 'AWS', level: 75 },
                { name: 'Linux', level: 85 },
                { name: 'Figma', level: 70 },
                { name: 'Photoshop', level: 65 }
            ]
        },
        experience: [
            {
                company: 'Empresa Tech',
                position: 'Desenvolvedor Full Stack Sênior',
                period: '2022 - Presente',
                description: 'Desenvolvimento de aplicações web modernas usando React, Node.js e MongoDB. Liderança técnica de equipe de 5 desenvolvedores.',
                technologies: ['React', 'Node.js', 'MongoDB', 'AWS', 'Docker']
            },
            {
                company: 'Startup Inovadora',
                position: 'Desenvolvedor Frontend',
                period: '2020 - 2022',
                description: 'Desenvolvimento de interfaces de usuário responsivas e interativas. Trabalho com React, TypeScript e design systems.',
                technologies: ['React', 'TypeScript', 'Styled Components', 'Jest']
            },
            {
                company: 'Agência Digital',
                position: 'Desenvolvedor Web',
                period: '2019 - 2020',
                description: 'Desenvolvimento de sites e aplicações web para diversos clientes. Foco em performance e SEO.',
                technologies: ['HTML', 'CSS', 'JavaScript', 'PHP', 'WordPress']
            }
        ],
        education: [
            {
                institution: 'Universidade Tecnológica',
                degree: 'Bacharelado em Ciência da Computação',
                period: '2015 - 2019',
                description: 'Formação sólida em fundamentos da computação, algoritmos e estruturas de dados.'
            },
            {
                institution: 'Bootcamp Full Stack',
                degree: 'Desenvolvimento Web Full Stack',
                period: '2019',
                description: 'Curso intensivo de 6 meses focado em tecnologias modernas de desenvolvimento web.'
            }
        ],
        projects: [
            {
                title: 'E-commerce Moderno',
                description: 'Plataforma de e-commerce completa com carrinho de compras, pagamentos e painel administrativo.',
                image: '/images/project1.jpg',
                technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
                github: 'https://github.com/seu-usuario/ecommerce',
                demo: 'https://ecommerce-demo.com',
                featured: true
            },
            {
                title: 'Dashboard de Analytics',
                description: 'Dashboard interativo com gráficos em tempo real para análise de dados empresariais.',
                image: '/images/project2.jpg',
                technologies: ['React', 'Chart.js', 'Node.js', 'MongoDB'],
                github: 'https://github.com/seu-usuario/analytics',
                demo: 'https://analytics-demo.com',
                featured: true
            },
            {
                title: 'Sistema de Tarefas',
                description: 'Aplicação de gerenciamento de tarefas com autenticação e funcionalidades avançadas.',
                image: '/images/project3.jpg',
                technologies: ['React', 'Node.js', 'JWT', 'MongoDB'],
                github: 'https://github.com/seu-usuario/todoapp',
                demo: 'https://todo-demo.com',
                featured: false
            },
            {
                title: 'API REST Completa',
                description: 'API robusta com autenticação JWT, documentação Swagger e testes automatizados.',
                image: '/images/project4.jpg',
                technologies: ['Node.js', 'Express', 'MongoDB', 'Jest'],
                github: 'https://github.com/seu-usuario/rest-api',
                demo: 'https://api-demo.com',
                featured: false
            }
        ],
        certifications: [
            {
                name: 'AWS Certified Developer',
                issuer: 'Amazon Web Services',
                date: '2023',
                credential: 'AWS-DEV-123456'
            },
            {
                name: 'React Developer Certification',
                issuer: 'Meta',
                date: '2022',
                credential: 'META-REACT-789012'
            },
            {
                name: 'MongoDB Developer',
                issuer: 'MongoDB University',
                date: '2021',
                credential: 'MONGODB-DEV-345678'
            }
        ],
        social: {
            github: 'https://github.com/seu-usuario',
            linkedin: 'https://linkedin.com/in/seu-perfil',
            twitter: 'https://twitter.com/seu-usuario',
            instagram: 'https://instagram.com/seu-usuario'
        }
    };

    res.json(portfolioData);
});

// Middleware para 404
app.use((req, res) => {
    res.status(404).sendFile(path.join(__dirname, 'public', '404.html'));
});

// Middleware de tratamento de erros
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
        success: false,
        message: 'Erro interno do servidor'
    });
});

app.listen(PORT, () => {
    console.log(`🚀 Servidor rodando na porta ${PORT}`);
    console.log(`📱 Acesse: http://localhost:${PORT}`);
});
