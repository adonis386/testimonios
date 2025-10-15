// Video Database - Add your videos here
const videos = [
    {
        id: 'video1',
        title: 'Testimonio Cliente Real Estate',
        description: 'Video testimonial de un cliente satisfecho con su nueva propiedad.',
        category: 'realtors',
        youtubeId: 'dQw4w9WgXcQ', // Replace with actual YouTube video ID
        thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg'
    },
    {
        id: 'video2',
        title: 'Sesión de Terapia Online',
        description: 'Descubre cómo funciona nuestra terapia online profesional.',
        category: 'terapeutas',
        youtubeId: 'dQw4w9WgXcQ', // Replace with actual YouTube video ID
        thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg'
    },
    {
        id: 'video3',
        title: 'Consulta Médica Virtual',
        description: 'Conoce nuestro servicio de consultas médicas virtuales.',
        category: 'doctores',
        youtubeId: 'dQw4w9WgXcQ', // Replace with actual YouTube video ID
        thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg'
    },
    {
        id: 'video4',
        title: 'Testimonio Negocio Local',
        description: 'Cómo nuestro cliente aumentó sus ventas un 300%.',
        category: 'negocios',
        youtubeId: 'dQw4w9WgXcQ', // Replace with actual YouTube video ID
        thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg'
    },
    {
        id: 'video5',
        title: 'Rutina de Ejercicio en Casa',
        description: 'Ejercicios profesionales para mantenerte en forma.',
        category: 'salud',
        youtubeId: 'dQw4w9WgXcQ', // Replace with actual YouTube video ID
        thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg'
    },
    {
        id: 'video6',
        title: 'Propiedad Exclusiva en la Playa',
        description: 'Tour virtual de una increíble propiedad frente al mar.',
        category: 'realtors',
        youtubeId: 'dQw4w9WgXcQ', // Replace with actual YouTube video ID
        thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg'
    },
    {
        id: 'video7',
        title: 'Terapia de Parejas',
        description: 'Servicios profesionales de terapia de parejas.',
        category: 'terapeutas',
        youtubeId: 'dQw4w9WgXcQ', // Replace with actual YouTube video ID
        thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg'
    },
    {
        id: 'video8',
        title: 'Especialista en Cardiología',
        description: 'Conoce a nuestro equipo de especialistas.',
        category: 'doctores',
        youtubeId: 'dQw4w9WgXcQ', // Replace with actual YouTube video ID
        thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg'
    },
    {
        id: 'video9',
        title: 'Estrategia de Marketing Digital',
        description: 'Cómo creamos estrategias que generan resultados.',
        category: 'negocios',
        youtubeId: 'dQw4w9WgXcQ', // Replace with actual YouTube video ID
        thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg'
    }
];

// DOM Elements
const videoGrid = document.getElementById('videoGrid');
const modal = document.getElementById('videoModal');
const videoFrame = document.getElementById('videoFrame');
const closeBtn = document.querySelector('.close');
const filterButtons = document.querySelectorAll('.filter-btn');

// Current filter
let currentFilter = 'all';

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderVideos(videos);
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
            
            // Filter videos
            currentFilter = btn.dataset.category;
            const filteredVideos = currentFilter === 'all' 
                ? videos 
                : videos.filter(v => v.category === currentFilter);
            
            renderVideos(filteredVideos);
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

// Render Videos
function renderVideos(videosToRender) {
    if (videosToRender.length === 0) {
        videoGrid.innerHTML = '<div class="loading">No hay videos en esta categoría</div>';
        return;
    }

    videoGrid.innerHTML = videosToRender.map(video => `
        <div class="video-card" data-video-id="${video.youtubeId}">
            <div class="video-thumbnail">
                <img src="${video.thumbnail}" alt="${video.title}" loading="lazy">
                <div class="play-button">
                    <svg viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z"/>
                    </svg>
                </div>
            </div>
            <div class="video-info">
                <span class="video-category">${getCategoryName(video.category)}</span>
                <h3 class="video-title">${video.title}</h3>
                <p class="video-description">${video.description}</p>
            </div>
        </div>
    `).join('');

    // Add click listeners to video cards
    document.querySelectorAll('.video-card').forEach(card => {
        card.addEventListener('click', () => {
            const videoId = card.dataset.videoId;
            openModal(videoId);
        });
    });
}

// Open Modal
function openModal(videoId) {
    videoFrame.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close Modal
function closeModal() {
    modal.classList.remove('active');
    videoFrame.src = '';
    document.body.style.overflow = 'auto';
}

// Get Category Name
function getCategoryName(category) {
    const names = {
        'realtors': 'Realtors',
        'terapeutas': 'Terapeutas',
        'doctores': 'Doctores',
        'negocios': 'Negocios',
        'salud': 'Salud & Bienestar'
    };
    return names[category] || category;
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

// Observe video cards
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        document.querySelectorAll('.video-card').forEach(card => {
            observer.observe(card);
        });
    }, 100);
});

