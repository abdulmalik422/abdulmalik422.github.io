// Mobile Menu Toggle
function toggleMenu() {
    const navLinks = document.getElementById('navLinks');
    navLinks.classList.toggle('active');
}

// Navbar scroll effect and active section highlighting
window.addEventListener('scroll', function() {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    // Update active navigation link based on scroll position
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a');
    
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
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }
    });
});

// Close mobile menu when clicking a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', function() {
        document.getElementById('navLinks').classList.remove('active');
    });
});

// Testimonials Slider
let currentSlide = 0;
let autoplayInterval;
let isAutoplayPaused = false;

function showSlide(index) {
    const wrapper = document.getElementById('testimonialsWrapper');
    const dots = document.querySelectorAll('.dot');
    const totalSlides = dots.length;

    if (index >= totalSlides) {
        currentSlide = 0;
    } else if (index < 0) {
        currentSlide = totalSlides - 1;
    } else {
        currentSlide = index;
    }

    wrapper.style.transform = `translateX(-${currentSlide * 100}%)`;

    dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === currentSlide);
    });
}

function changeSlide(direction) {
    showSlide(currentSlide + direction);
}

function goToSlide(index) {
    showSlide(index);
}

function startAutoplay() {
    autoplayInterval = setInterval(() => {
        if (!isAutoplayPaused) {
            changeSlide(1);
        }
    }, 5000);
}

function toggleAutoplay() {
    const pauseBtn = document.getElementById('pauseBtn');
    isAutoplayPaused = !isAutoplayPaused;
    pauseBtn.textContent = isAutoplayPaused ? 'Resume Auto-play' : 'Pause Auto-play';
}

// Start autoplay when page loads
startAutoplay();

// Form submission
function handleSubmit(event) {
    event.preventDefault();
    const form = event.target;
    const name = form.name.value;
    const email = form.email.value;
    const subject = form.subject.value;
    const message = form.message.value;

    trackPortfolioEvent('contact_form_submit', { subject: subject });
    
    // Create mailto link
    const mailtoLink = `mailto:abdulmalik422@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`)}`;
    
    // Open email client
    window.location.href = mailtoLink;
    
    // Show confirmation
    alert('Opening your email client...');
    form.reset();
}

// Smooth scroll for anchor links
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

// Portfolio Showcase Tabs
function switchShowcaseTab(tabName, buttonEl) {
    document.querySelectorAll('.showcase-tab').forEach(tab => {
        tab.classList.remove('active');
        tab.setAttribute('aria-selected', 'false');
    });
    document.querySelectorAll('.showcase-panel').forEach(panel => {
        panel.classList.remove('active');
    });

    if (buttonEl) {
        buttonEl.classList.add('active');
        buttonEl.setAttribute('aria-selected', 'true');
    }
    const targetPanel = document.getElementById('showcase-' + tabName);
    if (targetPanel) {
        targetPanel.classList.add('active');
    }
    trackPortfolioEvent('showcase_tab_switch', { tab_name: tabName });
}

function navigateToShowcaseTab(tabName) {
    const tabBtn = document.querySelector(`.showcase-tab[data-tab="${tabName}"]`);
    switchShowcaseTab(tabName, tabBtn);

    const showcaseSection = document.getElementById('projects');
    if (showcaseSection) {
        showcaseSection.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

document.querySelectorAll('.stat-card.clickable').forEach(card => {
    card.addEventListener('keydown', function(event) {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            card.click();
        }
    });
});

// Showcase Modal Data
const showcaseProjects = {
    kaneen: {
        title: 'Kaneen E-Commerce Platform',
        description: 'Custom Magento 2 modules and REST/GraphQL APIs engineered for seamless integrations with internal ERP/inventory systems and third-party services on a high-traffic e-commerce platform.',
        tech: ['Magento 2', 'GraphQL', 'REST API', 'PHP', 'MySQL'],
        highlights: [
            'Architected custom Magento 2 extensions and service contracts',
            'Built GraphQL and REST API endpoints for external system sync',
            'Optimized checkout and catalog performance at scale'
        ],
        link: 'https://kaneen.com/',
        linkText: 'Visit Live Site'
    },
    gulahmed: {
        title: 'Gul Ahmed E-Commerce',
        description: 'End-to-end e-commerce solution for a leading fashion retail brand, delivering custom theme development, Core Web Vitals optimization, and reliable payment gateway integrations.',
        tech: ['Magento', 'PHP', 'MySQL', 'PWA', 'JavaScript'],
        highlights: [
            'Custom responsive theme and storefront UX enhancements',
            'Integrated local and international payment gateways',
            'Database query tuning and full-page caching optimization'
        ],
        link: 'https://www.gulahmedshop.com/',
        linkText: 'Visit Live Site'
    },
    enterprise: {
        title: 'Enterprise E-Commerce Solutions',
        description: 'Multiple enterprise-level e-commerce platforms built on Adobe Commerce Cloud with high-availability architecture, CI/CD pipelines, and third-party API integrations.',
        tech: ['Adobe Commerce', 'Google Cloud', 'Docker', 'DevOps', 'APIs'],
        highlights: [
            'Multi-store and multi-currency Adobe Commerce deployments',
            'Automated deployment workflows and cloud infrastructure tuning',
            'Third-party logistics, CRM, and payment integrations'
        ],
        link: '#contact',
        linkText: 'Contact for Details'
    }
};

const showcaseCertificates = {
    webdev: {
        issuer: 'Professional Certification',
        title: 'Certified Web Developer',
        recipient: 'Abdul Malik',
        subtitle: 'Full-Stack Web Engineering',
        description: 'Recognizes proficiency in modern frontend and backend web development, responsive UI architecture, RESTful APIs, and database-driven applications.'
    },
    pmec: {
        issuer: 'Engineering Credential',
        title: 'PMEC Certification',
        recipient: 'Abdul Malik',
        subtitle: 'Software & Systems Architecture',
        description: 'Validates engineering practices in software architecture, scalable system design, and structured project delivery.'
    },
    php: {
        issuer: 'Backend Specialization',
        title: 'PHP Programming Mastery',
        recipient: 'Abdul Malik',
        subtitle: 'OOP, MVC & Enterprise PHP',
        description: 'Demonstrates advanced command of object-oriented PHP, MVC frameworks (Laravel, CodeIgniter), security best practices, and high-performance backend engineering.'
    },
    gcloud: {
        issuer: 'Google Cloud',
        title: 'Professional Certified Architect',
        recipient: 'Abdul Malik',
        subtitle: 'Cloud Architecture & DevOps',
        description: 'Validates expertise in designing, developing, and managing robust, secure, scalable, highly available, and dynamic solutions on Google Cloud Platform.'
    },
    sce: {
        issuer: 'Saudi Council of Engineers',
        title: 'Software Engineer Registration',
        recipient: 'Abdul Malik',
        subtitle: 'Accredited Engineering Credential',
        description: 'Official professional software engineering registration with the Saudi Council of Engineers.'
    },
    gcpskills: {
        issuer: 'Google Cloud',
        title: 'GCP Compute & Resource Skill Badges',
        recipient: 'Abdul Malik',
        subtitle: 'Monitor & Manage Google Cloud Resources • Compute Fundamentals',
        description: 'Hands-on Google Cloud skill badges validating Compute Engine provisioning, Cloud Monitoring, logging, and IAM operations.'
    },
    magento: {
        issuer: 'E-Commerce Architecture',
        title: 'Magento Foundation & Agile Certified',
        recipient: 'Abdul Malik',
        subtitle: 'Magento 2 Architecture & Agile Delivery',
        description: 'Validates core Magento 2 platform architecture, modular extension design, and Agile sprint delivery practices.'
    }
};

function openProjectModal(projectId) {
    const project = showcaseProjects[projectId];
    if (!project) return;
    trackPortfolioEvent('project_modal_open', { project_id: projectId, project_title: project.title });

    const isExternal = project.link.startsWith('http');
    const body = document.getElementById('showcaseModalBody');
    body.innerHTML = `
        <h3 class="modal-project-title">${project.title}</h3>
        <p class="modal-project-desc">${project.description}</p>
        <div class="project-tech" style="margin-bottom: 1.25rem;">
            ${project.tech.map(t => `<span class="tech-badge">${t}</span>`).join('')}
        </div>
        <ul class="modal-project-highlights">
            ${project.highlights.map(h => `<li>${h}</li>`).join('')}
        </ul>
        <a href="${project.link}" ${isExternal ? 'target="_blank" rel="noopener noreferrer"' : 'onclick="closeShowcaseModal()"'} class="btn btn-primary">
            ${project.linkText}
        </a>
    `;
    openShowcaseModal();
}

function openCertificateModal(certId) {
    const cert = showcaseCertificates[certId];
    if (!cert) return;
    trackPortfolioEvent('certificate_modal_open', { certificate_id: certId, certificate_title: cert.title });

    const body = document.getElementById('showcaseModalBody');
    body.innerHTML = `
        <div class="modal-certificate-full">
            <div class="certificate-issuer">${cert.issuer}</div>
            <h3 class="certificate-title">${cert.title}</h3>
            <p class="certificate-recipient">This certificate is proudly awarded to <strong>${cert.recipient}</strong></p>
            <p class="modal-certificate-desc">${cert.description}</p>
            <div class="certificate-footer-meta" style="justify-content: center; gap: 1rem;">
                <span>${cert.subtitle}</span>
                <span class="certificate-seal">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>
                </span>
            </div>
        </div>
    `;
    openShowcaseModal();
}

function openShowcaseModal() {
    const modal = document.getElementById('showcaseModal');
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
}

function closeShowcaseModal() {
    const modal = document.getElementById('showcaseModal');
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
}

function handleModalBackdropClick(event) {
    if (event.target.id === 'showcaseModal') {
        closeShowcaseModal();
    }
}

document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeShowcaseModal();
    }
});

document.querySelectorAll('.certificate-card').forEach(card => {
    card.addEventListener('keydown', function(event) {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            card.click();
        }
    });
});
