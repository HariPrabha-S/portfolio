document.addEventListener('DOMContentLoaded', () => {
    // Typing Animation
    const typingText = document.getElementById('typing-text');
    const roles = ['AI & Data Science Student', 'AI & Full-Stack Developer', 'RAG & LLM Developer', 'Machine Learning Enthusiast'];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeSpeed = 100;

    function type() {
        const currentRole = roles[roleIndex];

        if (isDeleting) {
            typingText.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
            typeSpeed = 50;
        } else {
            typingText.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
            typeSpeed = 100;
        }

        if (!isDeleting && charIndex === currentRole.length) {
            isDeleting = true;
            typeSpeed = 2000; // Pause at end
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            typeSpeed = 500;
        }

        setTimeout(type, typeSpeed);
    }

    type();

    // Sticky Navbar and Scroll Progress
    const navbar = document.getElementById('navbar');
    const scrollProgress = document.getElementById('scroll-progress');
    const backToTop = document.getElementById('back-to-top');

    window.addEventListener('scroll', () => {
        const scrollPercent = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
        scrollProgress.style.width = scrollPercent + '%';

        if (window.scrollY > 50) {
            navbar.classList.add('sticky');
        } else {
            navbar.classList.remove('sticky');
        }

        if (backToTop) {
            if (window.scrollY > 500) {
                backToTop.classList.add('show');
            } else {
                backToTop.classList.remove('show');
            }
        }
    });

    // Intersection Observer for Reveal Animations
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

    // Project Details Data
    const projectData = {
        'disaster-response': {
            title: 'AI-Based Disaster Response Management System',
            role: 'AI & Full-Stack Developer',
            description: 'Developing an AI-driven disaster response system for resource allocation and relief coordination. Combines an XGBoost predictive pipeline with a FastAPI backend, PostgreSQL persistence, and a React dashboard.',
            tech: ['Python', 'FastAPI', 'PostgreSQL', 'React', 'XGBoost']
        },
        'rag-placement': {
            title: 'AI Placement Preparation Assistant using RAG',
            role: 'AI Developer',
            description: 'Developed a context-aware placement preparation assistant using semantic search, vector retrieval, and LLMs. Built with FastAPI, LangChain, Ollama, ChromaDB, and Sentence Transformers for accurate document-grounded guidance.',
            tech: ['Python', 'FastAPI', 'LangChain', 'Ollama', 'ChromaDB', 'Sentence Transformers']
        },
        'library-management': {
            title: 'Library Management System – Official College Project',
            role: 'Full-Stack Developer',
            description: 'Developing an official college library management system for efficient library operations, book circulation, and faculty/student resource access.',
            tech: ['React', 'Node.js', 'MySQL']
        },
        'personal-finance': {
            title: 'Personal Finance Analyzer',
            role: 'Full-Stack Developer',
            description: 'Developed a personal finance application featuring expense tracking, spending prediction, MySQL storage, and a rule-based AI assistant to help users monitor and plan budgets.',
            tech: ['Node.js', 'HTML', 'CSS', 'JavaScript', 'MySQL']
        },
        'leave-tracking': {
            title: 'Smart Leave Tracking System',
            role: 'Full-Stack Developer',
            description: 'A system designed to automate undergraduate and organizational leave applications, featuring real-time status tracking, approvals, and attendance monitoring.',
            tech: ['Python', 'PHP', 'MySQL']
        },
        'asset-management': {
            title: 'Asset Management System',
            role: 'Backend Developer',
            description: 'An organizational tool for tracking, assigning, and managing physical and digital assets efficiently across departments.',
            tech: ['PHP', 'SQL']
        }
    };

    // Modal Handling
    const modal = document.getElementById('project-modal');
    const modalBody = document.getElementById('modal-body');
    const closeModal = document.querySelector('.close-modal');

    document.querySelectorAll('.view-details').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const card = e.target.closest('.project-card');
            const projectId = card.getAttribute('data-project');
            const data = projectData[projectId];
            if (!data) return;

            modalBody.innerHTML = `
                <h2>${data.title}</h2>
                <p class="project-status-tag">${data.role}</p>
                <p>${data.description}</p>
                <div class="tech-tags">
                    ${data.tech.map(t => `<span>${t}</span>`).join('')}
                </div>
            `;
            modal.style.display = 'block';
            document.body.style.overflow = 'hidden';
        });
    });

    closeModal.addEventListener('click', () => {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    });

    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });

    // Back to top click
    if (backToTop) {
        backToTop.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // Mobile Menu Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        menuToggle.classList.toggle('active');
    });

    // Close mobile menu on link click
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            menuToggle.classList.remove('active');
        });
    });

    // Active link highlighting on scroll
    const sections = document.querySelectorAll('section');
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= sectionTop - 150) {
                current = section.getAttribute('id');
            }
        });

        document.querySelectorAll('.nav-links a').forEach(a => {
            a.classList.remove('active');
            if (current && a.getAttribute('href') === `#${current}`) {
                a.classList.add('active');
            }
        });
    });
});
