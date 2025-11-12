// ===============================
// PORTFOLIO INSTAGRAM-STYLE
// Hind Aazaoui - 2024
// ===============================

// Données des projets
const projects = [
    {
        title: 'bozar.rooftop',
        avatar: 'https://ui-avatars.com/api/?name=Bozar&background=8b5cf6&color=fff&size=64',
        images: [
            'https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?w=1200&h=1200&fit=crop',
            'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&h=1200&fit=crop',
            'https://images.unsplash.com/photo-1559028012-481c04fa702d?w=1200&h=1200&fit=crop'
        ],
        description: `
            <h3>Bozar Rooftop Platform</h3>
            <p>Plateforme innovante connectant les créateurs du monde entier. Ce projet met l'accent sur une interface minimaliste qui valorise la typographie et offre une expérience utilisateur exceptionnelle.</p>
            <p>Le design s'inspire de l'architecture moderne et des espaces créatifs collaboratifs. Chaque élément a été pensé pour faciliter la découverte et l'interaction entre les utilisateurs.</p>
            <div class="project-details">
                <div class="detail-item">
                    <div class="detail-label">Client</div>
                    <div class="detail-value">Bozar Creative Studios</div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">Année</div>
                    <div class="detail-value">2024</div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">Rôle</div>
                    <div class="detail-value">Lead UX/UI Designer</div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">Technologies</div>
                    <div class="tags">
                        <span class="tag">Figma</span>
                        <span class="tag">React</span>
                        <span class="tag">TypeScript</span>
                        <span class="tag">Tailwind</span>
                    </div>
                </div>
            </div>
        `,
        link: 'https://www.instagram.com/bozar.rooftop/'
    },
    {
        title: 'mobile.design',
        avatar: 'https://ui-avatars.com/api/?name=Mobile&background=ec4899&color=fff&size=64',
        images: [
            'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=1200&h=1200&fit=crop',
            'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=1200&h=1200&fit=crop',
            'https://images.unsplash.com/photo-1551817958-d9d86fb29431?w=1200&h=1200&fit=crop'
        ],
        description: `
            <h3>Mobile Design System</h3>
            <p>Application mobile moderne conçue avec un focus particulier sur l'accessibilité et la navigation intuitive. Ce projet repousse les limites du design mobile contemporain.</p>
            <p>L'interface a été optimisée pour une utilisation d'une seule main tout en maintenant une hiérarchie visuelle claire et efficace.</p>
            <div class="project-details">
                <div class="detail-item">
                    <div class="detail-label">Client</div>
                    <div class="detail-value">TechMobile Inc.</div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">Année</div>
                    <div class="detail-value">2024</div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">Rôle</div>
                    <div class="detail-value">Senior UX Designer</div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">Technologies</div>
                    <div class="tags">
                        <span class="tag">Sketch</span>
                        <span class="tag">Flutter</span>
                        <span class="tag">Dart</span>
                        <span class="tag">Firebase</span>
                    </div>
                </div>
            </div>
        `,
        link: 'https://mobile-design.com'
    },
    {
        title: 'dashboard.analytics',
        avatar: 'https://ui-avatars.com/api/?name=Dashboard&background=ff6b35&color=fff&size=64',
        images: [
            'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&h=1200&fit=crop',
            'https://images.unsplash.com/photo-1543286386-2e659306cd6c?w=1200&h=1200&fit=crop',
            'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=1200&fit=crop'
        ],
        description: `
            <h3>Dashboard Analytics</h3>
            <p>Interface de visualisation de données avancée avec graphiques interactifs et tableaux de bord personnalisables. Ce projet transforme les données complexes en insights visuels clairs.</p>
            <p>Le système permet aux utilisateurs de créer leurs propres vues et de partager leurs analyses en temps réel avec leur équipe.</p>
            <div class="project-details">
                <div class="detail-item">
                    <div class="detail-label">Client</div>
                    <div class="detail-value">DataViz Solutions</div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">Année</div>
                    <div class="detail-value">2024</div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">Rôle</div>
                    <div class="detail-value">Product Designer</div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">Technologies</div>
                    <div class="tags">
                        <span class="tag">Figma</span>
                        <span class="tag">D3.js</span>
                        <span class="tag">Vue.js</span>
                        <span class="tag">Python</span>
                    </div>
                </div>
            </div>
        `,
        link: 'https://dashboard-analytics.com'
    },
    {
        title: 'ecommerce.platform',
        avatar: 'https://ui-avatars.com/api/?name=E-commerce&background=7209b7&color=fff&size=64',
        images: [
            'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=1200&fit=crop',
            'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200&h=1200&fit=crop',
            'https://images.unsplash.com/photo-1557821552-17105176677c?w=1200&h=1200&fit=crop'
        ],
        description: `
            <h3>E-commerce Platform</h3>
            <p>Refonte complète d'une plateforme e-commerce avec intégration de systèmes de paiement modernes et une expérience utilisateur optimisée pour la conversion.</p>
            <p>Le projet inclut un système de recommandations personnalisées basé sur l'IA et un tunnel d'achat simplifié qui a augmenté le taux de conversion de 45%.</p>
            <div class="project-details">
                <div class="detail-item">
                    <div class="detail-label">Client</div>
                    <div class="detail-value">ShopFast Global</div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">Année</div>
                    <div class="detail-value">2024</div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">Rôle</div>
                    <div class="detail-value">Lead Designer & UX Strategist</div>
                </div>
                <div class="detail-item">
                    <div class="detail-label">Technologies</div>
                    <div class="tags">
                        <span class="tag">Figma</span>
                        <span class="tag">Next.js</span>
                        <span class="tag">Stripe</span>
                        <span class="tag">PostgreSQL</span>
                    </div>
                </div>
            </div>
        `,
        link: 'https://ecommerce-platform.com'
    }
];

// Variables globales
let currentSlide = 0;
let currentProject = null;

// Elements DOM
const modal = document.getElementById('projectModal');
const closeModalBtn = document.getElementById('closeModal');
const carouselTrack = document.getElementById('carouselTrack');
const indicators = document.getElementById('indicators');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const modalAvatar = document.getElementById('modalAvatar');
const modalTitle = document.getElementById('modalTitle');
const modalDescription = document.getElementById('modalDescription');
const modalLink = document.getElementById('modalLink');

// ===============================
// FONCTIONS MODAL & CAROUSEL
// ===============================

// Ouvrir le modal
function openModal(projectIndex) {
    currentProject = projects[projectIndex];
    currentSlide = 0;

    // Remplir le carrousel
    carouselTrack.innerHTML = '';
    indicators.innerHTML = '';
    
    currentProject.images.forEach((image, index) => {
        // Créer slide
        const slide = document.createElement('div');
        slide.className = 'carousel-slide';
        slide.innerHTML = `<img src="${image}" alt="${currentProject.title} - Image ${index + 1}">`;
        carouselTrack.appendChild(slide);

        // Créer indicateur
        const indicator = document.createElement('div');
        indicator.className = `indicator ${index === 0 ? 'active' : ''}`;
        indicator.addEventListener('click', () => goToSlide(index));
        indicators.appendChild(indicator);
    });

    // Remplir les infos
    modalAvatar.src = currentProject.avatar;
    modalTitle.textContent = currentProject.title;
    modalDescription.innerHTML = currentProject.description;
    modalLink.href = currentProject.link;

    // Afficher le modal
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Fermer le modal
function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

// Aller à une slide
function goToSlide(index) {
    if (!currentProject) return;
    
    currentSlide = index;
    const offset = -currentSlide * 100;
    carouselTrack.style.transform = `translateX(${offset}%)`;

    // Mettre à jour les indicateurs
    const allIndicators = indicators.querySelectorAll('.indicator');
    allIndicators.forEach((ind, i) => {
        ind.classList.toggle('active', i === currentSlide);
    });
}

// Slide suivante
function nextSlide() {
    if (!currentProject) return;
    currentSlide = (currentSlide + 1) % currentProject.images.length;
    goToSlide(currentSlide);
}

// Slide précédente
function prevSlide() {
    if (!currentProject) return;
    currentSlide = (currentSlide - 1 + currentProject.images.length) % currentProject.images.length;
    goToSlide(currentSlide);
}

// ===============================
// EVENT LISTENERS
// ===============================

// Attendre que le DOM soit chargé
document.addEventListener('DOMContentLoaded', () => {
    // Ouvrir les projets
    document.querySelectorAll('.project-trigger').forEach((trigger) => {
        trigger.addEventListener('click', (e) => {
            e.preventDefault();
            const card = trigger.closest('.card');
            const projectIndex = parseInt(card.dataset.project);
            openModal(projectIndex);
        });
    });

    // Fermer le modal
    closeModalBtn.addEventListener('click', closeModal);

    // Navigation carrousel
    prevBtn.addEventListener('click', prevSlide);
    nextBtn.addEventListener('click', nextSlide);

    // Fermer en cliquant en dehors
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Navigation au clavier
    document.addEventListener('keydown', (e) => {
        if (!modal.classList.contains('active')) return;
        
        if (e.key === 'Escape') closeModal();
        if (e.key === 'ArrowLeft') prevSlide();
        if (e.key === 'ArrowRight') nextSlide();
    });

    // ===============================
    // TABS
    // ===============================
    const tabs = document.querySelectorAll('.tab');
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
        });
    });

    // ===============================
    // STORIES
    // ===============================
    const storyItems = document.querySelectorAll('.story-item');
    storyItems.forEach(story => {
        story.addEventListener('click', () => {
            story.classList.add('viewed');
            story.querySelector('.story-ring').classList.add('viewed');
        });
    });

    // ===============================
    // LIKE BUTTON
    // ===============================
    const likeButtons = document.querySelectorAll('.action-btn');
    likeButtons.forEach((btn, index) => {
        if (index % 4 === 0) {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const svg = btn.querySelector('svg');
                if (svg.style.fill === 'rgb(237, 73, 86)') {
                    svg.style.fill = 'none';
                } else {
                    svg.style.fill = '#ed4956';
                }
            });
        }
    });
});
