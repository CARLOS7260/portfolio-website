// Portfolio Website JavaScript
class Portfolio {
    constructor() {
        this.init();
    }

    init() {
        this.setupNavigation();
        this.setupScrollEffects();
        this.setupSkillBars();
        this.loadPortfolioData();
        this.setupContactForm();
        this.setupAnimations();
    }

    // Navigation setup
    setupNavigation() {
        const navbar = document.getElementById('navbar');
        const navToggle = document.getElementById('nav-toggle');
        const navMenu = document.getElementById('nav-menu');
        const navLinks = document.querySelectorAll('.nav-link');

        // Mobile menu toggle
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
        });

        // Close mobile menu when clicking on a link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
            });
        });

        // Navbar scroll effect
        window.addEventListener('scroll', () => {
            if (window.scrollY > 100) {
                navbar.style.background = 'rgba(255, 255, 255, 0.98)';
                navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
            } else {
                navbar.style.background = 'rgba(255, 255, 255, 0.95)';
                navbar.style.boxShadow = 'none';
            }
        });

        // Active link highlighting
        this.setupActiveLinks();
    }

    // Setup active navigation links
    setupActiveLinks() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-link');

        window.addEventListener('scroll', () => {
            let current = '';

            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.clientHeight;

                if (window.scrollY >= (sectionTop - 200)) {
                    current = section.getAttribute('id');
                }
            });

            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${current}`) {
                    link.classList.add('active');
                }
            });
        });
    }

    // Scroll effects
    setupScrollEffects() {
        // Smooth scrolling for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

        // Parallax effect for hero section
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const hero = document.querySelector('.hero');
            if (hero) {
                hero.style.transform = `translateY(${scrolled * 0.5}px)`;
            }
        });
    }

    // Skill bars animation
    setupSkillBars() {
        const skillBars = document.querySelectorAll('.skill-progress');

        const animateSkillBars = () => {
            skillBars.forEach(bar => {
                const rect = bar.getBoundingClientRect();
                const isVisible = rect.top < window.innerHeight && rect.bottom > 0;

                if (isVisible && !bar.classList.contains('animated')) {
                    const width = bar.getAttribute('data-width');
                    bar.style.width = width;
                    bar.classList.add('animated');
                }
            });
        };

        window.addEventListener('scroll', animateSkillBars);
        animateSkillBars(); // Run on page load
    }

    // Load portfolio data
    async loadPortfolioData() {
        try {
            const response = await fetch('/api/portfolio');
            const data = await response.json();

            this.renderProjects(data.projects);
            this.renderExperience(data.experience);
        } catch (error) {
            console.error('Error loading portfolio data:', error);
            this.renderFallbackContent();
        }
    }

    // Render projects
    renderProjects(projects) {
        const projectsGrid = document.getElementById('projects-grid');
        if (!projectsGrid) return;

        projectsGrid.innerHTML = projects.map(project => `
      <div class="project-card fade-in-up">
        <img src="${project.image}" alt="${project.title}" class="project-image" loading="lazy">
        <div class="project-content">
          <h3 class="project-title">${project.title}</h3>
          <p class="project-description">${project.description}</p>
          <div class="project-technologies">
            ${project.technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
          </div>
          <div class="project-links">
            ${project.github ? `<a href="${project.github}" target="_blank" rel="noopener" class="btn btn-outline">GitHub</a>` : ''}
            ${project.demo ? `<a href="${project.demo}" target="_blank" rel="noopener" class="btn btn-primary">Demo</a>` : ''}
          </div>
        </div>
      </div>
    `).join('');
    }

    // Render experience
    renderExperience(experience) {
        const timeline = document.getElementById('timeline');
        if (!timeline) return;

        timeline.innerHTML = experience.map((exp, index) => `
      <div class="timeline-item fade-in-up">
        <div class="timeline-dot"></div>
        <div class="timeline-content">
          <div class="timeline-period">${exp.period}</div>
          <h3 class="timeline-title">${exp.position}</h3>
          <div class="timeline-company">${exp.company}</div>
          <p class="timeline-description">${exp.description}</p>
          <div class="timeline-technologies">
            ${exp.technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
          </div>
        </div>
      </div>
    `).join('');
    }

    // Fallback content if API fails
    renderFallbackContent() {
        const projectsGrid = document.getElementById('projects-grid');
        if (projectsGrid) {
            projectsGrid.innerHTML = `
        <div class="project-card fade-in-up">
          <img src="/images/project1.jpg" alt="E-commerce Moderno" class="project-image" loading="lazy">
          <div class="project-content">
            <h3 class="project-title">E-commerce Moderno</h3>
            <p class="project-description">Plataforma de e-commerce completa com carrinho de compras, pagamentos e painel administrativo.</p>
            <div class="project-technologies">
              <span class="tech-tag">React</span>
              <span class="tech-tag">Node.js</span>
              <span class="tech-tag">MongoDB</span>
              <span class="tech-tag">Stripe</span>
            </div>
            <div class="project-links">
              <a href="https://github.com/seu-usuario/ecommerce" target="_blank" rel="noopener" class="btn btn-outline">GitHub</a>
              <a href="https://ecommerce-demo.com" target="_blank" rel="noopener" class="btn btn-primary">Demo</a>
            </div>
          </div>
        </div>
        <div class="project-card fade-in-up">
          <img src="/images/project2.jpg" alt="Dashboard de Analytics" class="project-image" loading="lazy">
          <div class="project-content">
            <h3 class="project-title">Dashboard de Analytics</h3>
            <p class="project-description">Dashboard interativo com gráficos em tempo real para análise de dados empresariais.</p>
            <div class="project-technologies">
              <span class="tech-tag">React</span>
              <span class="tech-tag">Chart.js</span>
              <span class="tech-tag">Node.js</span>
              <span class="tech-tag">MongoDB</span>
            </div>
            <div class="project-links">
              <a href="https://github.com/seu-usuario/analytics" target="_blank" rel="noopener" class="btn btn-outline">GitHub</a>
              <a href="https://analytics-demo.com" target="_blank" rel="noopener" class="btn btn-primary">Demo</a>
            </div>
          </div>
        </div>
        <div class="project-card fade-in-up">
          <img src="/images/project3.jpg" alt="Sistema de Tarefas" class="project-image" loading="lazy">
          <div class="project-content">
            <h3 class="project-title">Sistema de Tarefas</h3>
            <p class="project-description">Aplicação de gerenciamento de tarefas com autenticação e funcionalidades avançadas.</p>
            <div class="project-technologies">
              <span class="tech-tag">React</span>
              <span class="tech-tag">Node.js</span>
              <span class="tech-tag">JWT</span>
              <span class="tech-tag">MongoDB</span>
            </div>
            <div class="project-links">
              <a href="https://github.com/seu-usuario/todoapp" target="_blank" rel="noopener" class="btn btn-outline">GitHub</a>
              <a href="https://todo-demo.com" target="_blank" rel="noopener" class="btn btn-primary">Demo</a>
            </div>
          </div>
        </div>
        <div class="project-card fade-in-up">
          <img src="/images/project4.jpg" alt="API REST Completa" class="project-image" loading="lazy">
          <div class="project-content">
            <h3 class="project-title">API REST Completa</h3>
            <p class="project-description">API robusta com autenticação JWT, documentação Swagger e testes automatizados.</p>
            <div class="project-technologies">
              <span class="tech-tag">Node.js</span>
              <span class="tech-tag">Express</span>
              <span class="tech-tag">MongoDB</span>
              <span class="tech-tag">Jest</span>
            </div>
            <div class="project-links">
              <a href="https://github.com/seu-usuario/rest-api" target="_blank" rel="noopener" class="btn btn-outline">GitHub</a>
              <a href="https://api-demo.com" target="_blank" rel="noopener" class="btn btn-primary">Demo</a>
            </div>
          </div>
        </div>
      `;
        }

        const timeline = document.getElementById('timeline');
        if (timeline) {
            timeline.innerHTML = `
        <div class="timeline-item fade-in-up">
          <div class="timeline-dot"></div>
          <div class="timeline-content">
            <div class="timeline-period">2022 - Presente</div>
            <h3 class="timeline-title">Desenvolvedor Full Stack Sênior</h3>
            <div class="timeline-company">Empresa Tech</div>
            <p class="timeline-description">Desenvolvimento de aplicações web modernas usando React, Node.js e MongoDB. Liderança técnica de equipe de 5 desenvolvedores.</p>
            <div class="timeline-technologies">
              <span class="tech-tag">React</span>
              <span class="tech-tag">Node.js</span>
              <span class="tech-tag">MongoDB</span>
              <span class="tech-tag">AWS</span>
              <span class="tech-tag">Docker</span>
            </div>
          </div>
        </div>
        <div class="timeline-item fade-in-up">
          <div class="timeline-dot"></div>
          <div class="timeline-content">
            <div class="timeline-period">2020 - 2022</div>
            <h3 class="timeline-title">Desenvolvedor Frontend</h3>
            <div class="timeline-company">Startup Inovadora</div>
            <p class="timeline-description">Desenvolvimento de interfaces de usuário responsivas e interativas. Trabalho com React, TypeScript e design systems.</p>
            <div class="timeline-technologies">
              <span class="tech-tag">React</span>
              <span class="tech-tag">TypeScript</span>
              <span class="tech-tag">Styled Components</span>
              <span class="tech-tag">Jest</span>
            </div>
          </div>
        </div>
        <div class="timeline-item fade-in-up">
          <div class="timeline-dot"></div>
          <div class="timeline-content">
            <div class="timeline-period">2019 - 2020</div>
            <h3 class="timeline-title">Desenvolvedor Web</h3>
            <div class="timeline-company">Agência Digital</div>
            <p class="timeline-description">Desenvolvimento de sites e aplicações web para diversos clientes. Foco em performance e SEO.</p>
            <div class="timeline-technologies">
              <span class="tech-tag">HTML</span>
              <span class="tech-tag">CSS</span>
              <span class="tech-tag">JavaScript</span>
              <span class="tech-tag">PHP</span>
              <span class="tech-tag">WordPress</span>
            </div>
          </div>
        </div>
      `;
        }
    }

    // Setup contact form
    setupContactForm() {
        const form = document.getElementById('contact-form');
        if (!form) return;

        form.addEventListener('submit', async (e) => {
            e.preventDefault();

            const formData = new FormData(form);
            const data = {
                name: formData.get('name'),
                email: formData.get('email'),
                subject: formData.get('subject'),
                message: formData.get('message')
            };

            // Basic validation
            if (!data.name || !data.email || !data.subject || !data.message) {
                this.showNotification('Por favor, preencha todos os campos.', 'error');
                return;
            }

            if (!this.isValidEmail(data.email)) {
                this.showNotification('Por favor, insira um email válido.', 'error');
                return;
            }

            // Show loading state
            const submitBtn = form.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Enviando...';
            submitBtn.disabled = true;

            try {
                const response = await fetch('/api/contact', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(data)
                });

                const result = await response.json();

                if (result.success) {
                    this.showNotification(result.message, 'success');
                    form.reset();
                } else {
                    this.showNotification(result.message || 'Erro ao enviar mensagem.', 'error');
                }
            } catch (error) {
                console.error('Error sending message:', error);
                this.showNotification('Erro ao enviar mensagem. Tente novamente mais tarde.', 'error');
            } finally {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }
        });
    }

    // Email validation
    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    // Show notification
    showNotification(message, type = 'info') {
        // Remove existing notifications
        const existingNotifications = document.querySelectorAll('.notification');
        existingNotifications.forEach(notification => notification.remove());

        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
      <div class="notification-content">
        <span class="notification-message">${message}</span>
        <button class="notification-close">&times;</button>
      </div>
    `;

        // Add styles
        notification.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
      color: white;
      padding: 16px 20px;
      border-radius: 8px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
      z-index: 1000;
      max-width: 400px;
      animation: slideInRight 0.3s ease-out;
    `;

        // Add to page
        document.body.appendChild(notification);

        // Close button functionality
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.addEventListener('click', () => {
            notification.remove();
        });

        // Auto remove after 5 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 5000);
    }

    // Setup animations
    setupAnimations() {
        // Intersection Observer for fade-in animations
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in-up');
                }
            });
        }, observerOptions);

        // Observe elements for animation
        const animateElements = document.querySelectorAll('.section-header, .about-content, .skill-category, .project-card, .timeline-item, .contact-content');
        animateElements.forEach(el => observer.observe(el));

        // Add CSS for slideInRight animation
        const style = document.createElement('style');
        style.textContent = `
      @keyframes slideInRight {
        from {
          transform: translateX(100%);
          opacity: 0;
        }
        to {
          transform: translateX(0);
          opacity: 1;
        }
      }
      
      .notification-content {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
      }
      
      .notification-close {
        background: none;
        border: none;
        color: white;
        font-size: 20px;
        cursor: pointer;
        padding: 0;
        width: 24px;
        height: 24px;
        display: flex;
        align-items: center;
        justify-content: center;
      }
    `;
        document.head.appendChild(style);
    }
}

// Initialize portfolio when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new Portfolio();
});

// Service Worker registration for PWA functionality
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('SW registered: ', registration);
            })
            .catch(registrationError => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}

// Performance monitoring
window.addEventListener('load', () => {
    // Log performance metrics
    if ('performance' in window) {
        const perfData = performance.getEntriesByType('navigation')[0];
        console.log('Page load time:', perfData.loadEventEnd - perfData.loadEventStart, 'ms');
    }
});

// Error handling
window.addEventListener('error', (e) => {
    console.error('JavaScript error:', e.error);
});

// Unhandled promise rejection handling
window.addEventListener('unhandledrejection', (e) => {
    console.error('Unhandled promise rejection:', e.reason);
});
