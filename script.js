// Garden data - in a real application, this would come from an API or database
const gardensData = [
    {
        id: 1,
        name: "Japanese Zen Garden",
        type: "japanese",
        description: "A serene Zen garden featuring carefully raked gravel, stone arrangements, and minimalist planting to promote meditation and tranquility.",
        image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2094&q=80",
        location: "Kyoto, Japan",
        features: ["Raked gravel patterns", "Stone arrangements", "Moss gardens", "Water basins"]
    },
    {
        id: 2,
        name: "English Cottage Garden",
        type: "english",
        description: "A charming cottage garden with a mix of flowers, herbs, and vegetables growing together in a seemingly informal but carefully designed layout.",
        image: "https://images.unsplash.com/photo-1503596476-1c12a8ba09a9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2148&q=80",
        location: "Cotswolds, England",
        features: ["Mixed planting", "Climbing roses", "Herb borders", "Stone pathways"]
    },
    {
        id: 3,
        name: "Modern Minimalist Garden",
        type: "modern",
        description: "A contemporary garden design with clean lines, geometric shapes, and a restrained plant palette for a sophisticated outdoor space.",
        image: "https://images.unsplash.com/photo-1564352961568-4cbb0acb0e90?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2134&q=80",
        location: "Los Angeles, USA",
        features: ["Geometric design", "Drought-tolerant plants", "Concrete features", "Minimalist water feature"]
    },
    {
        id: 4,
        name: "Tropical Paradise Garden",
        type: "tropical",
        description: "A lush tropical garden filled with exotic plants, vibrant flowers, and water features that create a resort-like atmosphere.",
        image: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2132&q=80",
        location: "Bali, Indonesia",
        features: ["Palm trees", "Orchids", "Waterfall", "Tropical flowers"]
    },
    {
        id: 5,
        name: "Mediterranean Garden",
        type: "modern",
        description: "A sun-loving garden inspired by Mediterranean landscapes, featuring drought-resistant plants, terracotta pots, and gravel pathways.",
        image: "https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2064&q=80",
        location: "Santorini, Greece",
        features: ["Olive trees", "Lavender", "Terracotta pots", "Gravel pathways"]
    },
    {
        id: 6,
        name: "Traditional Japanese Garden",
        type: "japanese",
        description: "A classic Japanese garden with a koi pond, stone lanterns, carefully pruned trees, and a tea house for traditional ceremonies.",
        image: "https://images.unsplash.com/photo-1551963831-b3b1ca40c98e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2127&q=80",
        location: "Tokyo, Japan",
        features: ["Koi pond", "Stone lanterns", "Maple trees", "Tea house"]
    },
    {
        id: 7,
        name: "Formal English Garden",
        type: "english",
        description: "A symmetrical garden design with geometrically shaped beds, clipped hedges, and a central focal point like a fountain or statue.",
        image: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2131&q=80",
        location: "London, UK",
        features: ["Symmetrical design", "Clipped hedges", "Stone fountain", "Rose arches"]
    },
    {
        id: 8,
        name: "Tropical Rainforest Garden",
        type: "tropical",
        description: "A dense, layered garden that mimics a rainforest ecosystem with canopy trees, understory plants, and rich biodiversity.",
        image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
        location: "Costa Rica",
        features: ["Canopy trees", "Epiphytes", "Water features", "Rich biodiversity"]
    }
];

// DOM elements
const gardensGrid = document.querySelector('.gardens-grid');
const filterButtons = document.querySelectorAll('.filter-btn');
const modal = document.getElementById('gardenModal');
const closeModal = document.querySelector('.close-modal');
const modalBody = document.querySelector('.modal-body');
const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.nav-menu');
const contactForm = document.getElementById('contactForm');

// Initialize the page
document.addEventListener('DOMContentLoaded', () => {
    // Load gardens on page load
    loadGardens(gardensData);
    
    // Initialize event listeners
    initEventListeners();
    
    // Initialize filter functionality
    initFilterFunctionality();
});

// Load gardens into the grid
function loadGardens(gardens) {
    gardensGrid.innerHTML = '';
    
    gardens.forEach(garden => {
        const gardenCard = document.createElement('div');
        gardenCard.className = 'garden-card';
        gardenCard.setAttribute('data-type', garden.type);
        
        gardenCard.innerHTML = `
            <img src="${garden.image}" alt="${garden.name}" class="garden-img">
            <div class="garden-info">
                <span class="garden-tag">${garden.type.charAt(0).toUpperCase() + garden.type.slice(1)}</span>
                <h3>${garden.name}</h3>
                <p>${garden.location}</p>
                <p class="garden-description">${garden.description.substring(0, 100)}...</p>
            </div>
        `;
        
        // Add click event to show garden details
        gardenCard.addEventListener('click', () => showGardenDetails(garden));
        
        gardensGrid.appendChild(gardenCard);
    });
}

// Show garden details in modal
function showGardenDetails(garden) {
    modalBody.innerHTML = `
        <img src="${garden.image}" alt="${garden.name}" class="modal-img">
        <div class="modal-details">
            <span class="modal-tag">${garden.type.charAt(0).toUpperCase() + garden.type.slice(1)} Garden</span>
            <h2>${garden.name}</h2>
            <p><strong>Location:</strong> ${garden.location}</p>
            <p>${garden.description}</p>
            <h3>Key Features:</h3>
            <ul>
                ${garden.features.map(feature => `<li>${feature}</li>`).join('')}
            </ul>
        </div>
    `;
    
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden'; // Prevent scrolling behind modal
}

// Filter gardens by type
function filterGardens(filterType) {
    if (filterType === 'all') {
        loadGardens(gardensData);
    } else {
        const filteredGardens = gardensData.filter(garden => garden.type === filterType);
        loadGardens(filteredGardens);
    }
}

// Initialize filter functionality
function initFilterFunctionality() {
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            button.classList.add('active');
            
            // Filter gardens
            const filterType = button.getAttribute('data-filter');
            filterGardens(filterType);
        });
    });
}

// Initialize event listeners
function initEventListeners() {
    // Close modal when clicking the X
    closeModal.addEventListener('click', () => {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    });
    
    // Close modal when clicking outside of it
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
    
    // Mobile menu toggle
    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
    
    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });
    
    // Contact form submission
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get form values
            const name = contactForm.querySelector('input[type="text"]').value;
            const email = contactForm.querySelector('input[type="email"]').value;
            const message = contactForm.querySelector('textarea').value;
            
            // In a real application, you would send this data to a server
            console.log('Form submitted:', { name, email, message });
            
            // Show success message
            alert('Thank you for your message! We will get back to you soon.');
            
            // Reset form
            contactForm.reset();
        });
    }
    
    // Add smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 80; // Account for fixed navbar
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Add some interactivity to garden cards
document.addEventListener('DOMContentLoaded', () => {
    // Add hover effect to garden cards with a slight delay
    const gardenCards = document.querySelectorAll('.garden-card');
    
    gardenCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transition = 'transform 0.3s ease';
        });
    });
    
    // Add scroll animation to sections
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
    
    // Observe sections for animation
    document.querySelectorAll('section').forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(section);
    });
});