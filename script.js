// Portfolio Database - Add your content here
const portfolioItems = [
    // Videos
    {
        id: 'video1',
        title: 'Testimonio Cliente Real Estate',
        description: 'Video testimonial de un cliente satisfecho con su nueva propiedad.',
        category: 'videos',
        type: 'video',
        youtubeId: 'dQw4w9WgXcQ',
        thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg'
    },
    {
        id: 'video2',
        title: 'Sesión de Terapia Online',
        description: 'Descubre cómo funciona nuestra terapia online profesional.',
        category: 'videos',
        type: 'video',
        youtubeId: 'dQw4w9WgXcQ',
        thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg'
    },
    {
        id: 'video3',
        title: 'Consulta Médica Virtual',
        description: 'Conoce nuestro servicio de consultas médicas virtuales.',
        category: 'videos',
        type: 'video',
        youtubeId: 'dQw4w9WgXcQ',
        thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg'
    },
    
    // Websites
    {
        id: 'website1',
        title: 'E-commerce Moderno',
        description: 'Tienda online con diseño responsive y checkout optimizado.',
        category: 'websites',
        type: 'website',
        url: 'https://example.com',
        thumbnail: 'https://via.placeholder.com/600x400/667eea/ffffff?text=E-commerce+Moderno',
        preview: 'https://via.placeholder.com/1200x800/667eea/ffffff?text=Website+Preview'
    },
    {
        id: 'website2',
        title: 'Portfolio Creativo',
        description: 'Sitio web para artista con galería interactiva y animaciones.',
        category: 'websites',
        type: 'website',
        url: 'https://example.com',
        thumbnail: 'https://via.placeholder.com/600x400/764ba2/ffffff?text=Portfolio+Creativo',
        preview: 'https://via.placeholder.com/1200x800/764ba2/ffffff?text=Creative+Portfolio'
    },
    
    // Landing Pages
    {
        id: 'landing1',
        title: 'Landing Page SaaS',
        description: 'Página de conversión optimizada para software como servicio.',
        category: 'landing',
        type: 'website',
        url: 'https://example.com',
        thumbnail: 'https://via.placeholder.com/600x400/4facfe/ffffff?text=Landing+SaaS',
        preview: 'https://via.placeholder.com/1200x800/4facfe/ffffff?text=SaaS+Landing'
    },
    {
        id: 'landing2',
        title: 'Landing E-commerce',
        description: 'Página de producto con formularios de conversión optimizados.',
        category: 'landing',
        type: 'website',
        url: 'https://example.com',
        thumbnail: 'https://via.placeholder.com/600x400/00f2fe/ffffff?text=Landing+E-commerce',
        preview: 'https://via.placeholder.com/1200x800/00f2fe/ffffff?text=E-commerce+Landing'
    },
    
    // Designs
    {
        id: 'design1',
        title: 'Diseño de App Móvil',
        description: 'Interfaz de usuario para aplicación de fitness con UX optimizada.',
        category: 'designs',
        type: 'design',
        thumbnail: 'https://via.placeholder.com/600x400/f093fb/ffffff?text=Mobile+App+Design',
        preview: 'https://via.placeholder.com/800x600/f093fb/ffffff?text=Mobile+App+UI'
    },
    {
        id: 'design2',
        title: 'Dashboard Analytics',
        description: 'Dashboard de analytics con visualizaciones de datos interactivas.',
        category: 'designs',
        type: 'design',
        thumbnail: 'https://via.placeholder.com/600x400/f5576c/ffffff?text=Analytics+Dashboard',
        preview: 'https://via.placeholder.com/1200x800/f5576c/ffffff?text=Analytics+Dashboard+Design'
    },
    
    // Logos
    {
        id: 'logo1',
        title: 'Logo Restaurante',
        description: 'Identidad visual moderna para restaurante gourmet.',
        category: 'logos',
        type: 'logo',
        thumbnail: 'https://via.placeholder.com/600x400/ff6b6b/ffffff?text=Restaurant+Logo',
        preview: 'https://via.placeholder.com/400x400/ff6b6b/ffffff?text=LOGO'
    },
    {
        id: 'logo2',
        title: 'Logo Tech Startup',
        description: 'Identidad corporativa para startup tecnológica innovadora.',
        category: 'logos',
        type: 'logo',
        thumbnail: 'https://via.placeholder.com/600x400/4ecdc4/ffffff?text=Tech+Logo',
        preview: 'https://via.placeholder.com/400x400/4ecdc4/ffffff?text=TECH'
    },
    
    // Metrics
    {
        id: 'metrics1',
        title: 'Campaña Facebook Ads',
        description: 'Resultados de campaña publicitaria con ROI del 400%.',
        category: 'metrics',
        type: 'metrics',
        thumbnail: 'https://via.placeholder.com/600x400/45b7d1/ffffff?text=Facebook+Ads+Results',
        metrics: {
            reach: '2.5M',
            clicks: '45K',
            conversions: '1.2K',
            roi: '400%'
        }
    },
    {
        id: 'metrics2',
        title: 'Campaña Google Ads',
        description: 'Estrategia SEM que generó 300% más leads calificados.',
        category: 'metrics',
        type: 'metrics',
        thumbnail: 'https://via.placeholder.com/600x400/96ceb4/ffffff?text=Google+Ads+Results',
        metrics: {
            impressions: '1.8M',
            clicks: '32K',
            leads: '850',
            cpl: '$25'
        }
    }
];

// DOM Elements
const portfolioGrid = document.getElementById('portfolioGrid');
const modal = document.getElementById('portfolioModal');
const modalBody = document.getElementById('modalBody');
const closeBtn = document.querySelector('.close');
const filterButtons = document.querySelectorAll('.filter-btn');

// Current filter
let currentFilter = 'all';

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderPortfolio(portfolioItems);
    setupEventListeners();
});

// Setup Event Listeners
function setupEventListeners() {
    // Filter buttons
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active state
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Filter portfolio items
            currentFilter = btn.dataset.category;
            const filteredItems = currentFilter === 'all' 
                ? portfolioItems 
                : portfolioItems.filter(item => item.category === currentFilter);
            
            renderPortfolio(filteredItems);
        });
    });

    // Close modal
    closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    // Close modal with ESC key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
    });
}

// Render Portfolio
function renderPortfolio(itemsToRender) {
    if (itemsToRender.length === 0) {
        portfolioGrid.innerHTML = '<div class="loading">No hay contenido en esta categoría</div>';
        return;
    }

    portfolioGrid.innerHTML = itemsToRender.map(item => `
        <div class="portfolio-card" data-item-id="${item.id}" data-item-type="${item.type}">
            <div class="portfolio-thumbnail">
                <img src="${item.thumbnail}" alt="${item.title}" loading="lazy">
                <div class="content-type-icon">
                    ${getContentTypeIcon(item.type)}
                </div>
                ${item.type === 'video' ? `
                    <div class="play-button">
                        <svg viewBox="0 0 24 24">
                            <path d="M8 5v14l11-7z"/>
                        </svg>
                    </div>
                ` : ''}
            </div>
            <div class="portfolio-info">
                <span class="portfolio-category">${getCategoryName(item.category)}</span>
                <h3 class="portfolio-title">${item.title}</h3>
                <p class="portfolio-description">${item.description}</p>
            </div>
        </div>
    `).join('');

    // Add click listeners to portfolio cards
    document.querySelectorAll('.portfolio-card').forEach(card => {
        card.addEventListener('click', () => {
            const itemId = card.dataset.itemId;
            const itemType = card.dataset.itemType;
            openModal(itemId, itemType);
        });
    });
}

// Open Modal
function openModal(itemId, itemType) {
    const item = portfolioItems.find(i => i.id === itemId);
    if (!item) return;

    let modalContent = '';
    
    switch (itemType) {
        case 'video':
            modalContent = `
                <div class="video-wrapper">
                    <iframe src="https://www.youtube.com/embed/${item.youtubeId}?autoplay=1&rel=0" frameborder="0" allowfullscreen></iframe>
                </div>
            `;
            break;
        case 'website':
            modalContent = `
                <div class="website-preview-modal">
                    <img src="${item.preview}" alt="${item.title}">
                </div>
            `;
            break;
        case 'design':
            modalContent = `
                <div class="website-preview-modal">
                    <img src="${item.preview}" alt="${item.title}">
                </div>
            `;
            break;
        case 'logo':
            modalContent = `
                <div class="logo-preview-modal">
                    <img src="${item.preview}" alt="${item.title}">
                </div>
            `;
            break;
        case 'metrics':
            modalContent = `
                <div class="metrics-preview-modal">
                    <h3>${item.title}</h3>
                    <p>${item.description}</p>
                    <div class="metrics-grid">
                        ${Object.entries(item.metrics).map(([key, value]) => `
                            <div class="metric-item">
                                <div class="metric-value">${value}</div>
                                <div class="metric-label">${getMetricLabel(key)}</div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
            break;
    }
    
    modalBody.innerHTML = modalContent;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close Modal
function closeModal() {
    modal.classList.remove('active');
    modalBody.innerHTML = '';
    document.body.style.overflow = 'auto';
}

// Get Category Name
function getCategoryName(category) {
    const names = {
        'videos': 'Videos',
        'websites': 'Páginas Web',
        'landing': 'Landing Pages',
        'designs': 'Diseños',
        'logos': 'Logos',
        'metrics': 'Métricas Ads'
    };
    return names[category] || category;
}

// Get Content Type Icon
function getContentTypeIcon(type) {
    const icons = {
        'video': '▶',
        'website': '🌐',
        'design': '🎨',
        'logo': '🏷️',
        'metrics': '📊'
    };
    return icons[type] || '📄';
}

// Get Metric Label
function getMetricLabel(key) {
    const labels = {
        'reach': 'Alcance',
        'clicks': 'Clics',
        'conversions': 'Conversiones',
        'roi': 'ROI',
        'impressions': 'Impresiones',
        'leads': 'Leads',
        'cpl': 'CPL'
    };
    return labels[key] || key;
}

// Smooth Scroll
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

// Add scroll animation
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe portfolio cards
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        document.querySelectorAll('.portfolio-card').forEach(card => {
            observer.observe(card);
        });
    }, 100);
});

