// ==================== LOGOUT FUNCTION ==================== //

function handleLogout() {
  if (confirm("Are you sure you want to logout?")) {
    window.location.href = "index.html";
  }
}

// ==================== NAVIGATION ==================== //

function toggleMenu() {
    const navMenu = document.querySelector('.nav-menu');
    navMenu.classList.toggle('active');
    console.log('Menu toggled');
}

// Close menu when link is clicked
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        document.querySelector('.nav-menu').classList.remove('active');
    });
});

// ==================== HERO BUTTONS ==================== //

function exploreIdeas() {
    console.log('Explore Ideas clicked');
    document.getElementById('recommended').scrollIntoView({ behavior: 'smooth' });
}

function howItWorks() {
    console.log('How It Works clicked');
    showModal(
        'How It Works',
        'Our platform connects innovative startup ideas with potential investors. Browse through vetted startups, review their details, and invest in the ones that align with your portfolio. You can track your investments, schedule meetings, and stay updated with progress.'
    );
}

// ==================== STAT BUTTONS ==================== //

function viewIdeas() {
    console.log('View Ideas clicked');
    showModal(
        'Promising Startups',
        'You have 12 promising startups in your recommendation list. These startups have been carefully selected based on your investment preferences and portfolio interests.'
    );
}

function viewPortfolio() {
    console.log('View Portfolio clicked');
    showModal(
        'Your Portfolio',
        'Your current portfolio shows $230,000 invested across multiple startups. You have a diverse mix of tech, sustainability, health, and fintech investments. Average ROI is 18.5%.'
    );
}

function viewSchedule() {
    console.log('View Schedule clicked');
    showModal(
        'Upcoming Meetings',
        'You have 3 upcoming meetings scheduled:\n\n1. TechInnovate - March 15, 2024 at 10:00 AM\n2. EcoCharge - March 16, 2024 at 2:00 PM\n3. HealthNest - March 18, 2024 at 3:30 PM'
    );
}

// ==================== CATEGORY FILTERING ==================== //

function filterByCategory(category) {
    console.log('Filtering by category:', category);

    // Update active tab
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');

    // Filter cards
    const cards = document.querySelectorAll('.startup-card');
    cards.forEach(card => {
        if (category === 'all') {
            card.style.display = 'block';
        } else {
            const cardCategory = card.getAttribute('data-category');
            card.style.display = cardCategory === category ? 'block' : 'none';
        }
    });
}

// ==================== CARD ACTIONS ==================== //

function viewDetails(startupName) {
    console.log('View Details clicked for:', startupName);

    const startupData = {
        'TechInnovate': {
            description: 'AI-powered education platform transforming online learning.',
            details: 'TechInnovate offers personalized AI tutoring, real-time progress tracking, and adaptive learning paths. Founded in 2022, they have served 50,000+ students.'
        },
        'EcoCharge': {
            description: 'Sustainable EV charging stations with renewable energy.',
            details: 'EcoCharge operates 200+ charging stations powered by solar panels. They focus on making EV charging accessible and environmentally friendly across urban areas.'
        },
        'HealthNest': {
            description: 'Personalized health and wellness app for preventive care.',
            details: 'HealthNest uses AI to provide personalized health recommendations, medication reminders, and connects users with healthcare professionals for consultation.'
        }
    };

    const data = startupData[startupName] || { description: 'Startup details', details: 'Loading details...' };
    showModal(startupName, `${data.description}\n\n${data.details}`);
}

function investNow(startupName) {
    console.log('Invest Now clicked for:', startupName);
    showModal(
        `Invest in ${startupName}`,
        `Ready to invest in ${startupName}? You can choose your investment amount and investment terms.\n\nMinimum investment: $5,000\nExpected return: 15-25% annually`
    );
}

function viewAll() {
    console.log('View All Startups clicked');
    window.location.href = 'student.html';
}

// ==================== MODAL FUNCTIONS ==================== //

function showModal(title, message) {
    const modal = document.getElementById('modal');
    const modalTitle = document.getElementById('modalTitle');
    const modalMessage = document.getElementById('modalMessage');

    modalTitle.textContent = title;
    modalMessage.textContent = message;
    modal.style.display = 'block';

    console.log('Modal opened:', title);
}

function closeModal() {
    const modal = document.getElementById('modal');
    modal.style.display = 'none';
    console.log('Modal closed');
}

function confirmAction() {
    console.log('Confirm action clicked');
    alert('Action confirmed! Processing your request...');
    closeModal();
}

// Close modal when clicking outside of it
window.onclick = function(event) {
    const modal = document.getElementById('modal');
    if (event.target === modal) {
        closeModal();
    }
}

// Close modal with Escape key
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeModal();
    }
});

// ==================== INITIALIZATION ==================== //

// Array of random Google images for hero banner
const heroImages = [
    'https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&h=600&fit=crop',
    'https://images.unsplash.com/photo-1552664730-d307cb884970?w=1200&h=600&fit=crop',
    'https://images.unsplash.com/photo-1518070695728-2835edd6afb2?w=1200&h=600&fit=crop',
    'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1200&h=600&fit=crop',
    'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1200&h=600&fit=crop',
    'https://images.unsplash.com/photo-1618477388954-0922f82eff11?w=1200&h=600&fit=crop'
];

// Function to change hero background image randomly
function changeHeroImage() {
    const heroSection = document.getElementById('heroSection');
    if (heroSection) {
        const randomImage = heroImages[Math.floor(Math.random() * heroImages.length)];
        heroSection.style.backgroundImage = `linear-gradient(135deg, rgba(255, 245, 230, 0.9) 0%, rgba(255, 240, 217, 0.9) 100%), url('${randomImage}')`;
        console.log('Hero background image updated:', randomImage);
    }
}

// Change hero image on page load
window.addEventListener('load', () => {
    changeHeroImage();
    console.log('Page loaded - hero image set');
});

// Change hero image every 10 seconds
setInterval(changeHeroImage, 10000);

console.log('InvestorHome page loaded successfully');
console.log('All buttons and functions are ready');

function viewDetails(name){
  alert("Viewing details for " + name);
}

function investNow(name){
  alert("Investing in " + name);
}

function viewAll(){
  alert("Viewing all startups");
}
