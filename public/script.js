
// ===== Function to dynamically create floating particles =====
function createBioParticles() {
    const particleSystem = document.getElementById('particleSystem'); // Get the container element

    // Number of particles to generate
    const particleCount = 50;

    // Loop to create multiple particles
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div'); // Create a new particle div
        particle.className = 'bio-particle'; // Apply Tailwind particle class
        particle.style.left = Math.random() * 100 + '%'; // Random horizontal position (across the screen width)
        
        // Random animation timing for natural look
        particle.style.animationDelay = Math.random() * 15 + 's'; 
        particle.style.animationDuration = (Math.random() * 10 + 15) + 's';

        // Random color from the array (green, blue, yellow)
        const colors = ['#00ff88', '#00d4ff', '#ffeb3b'];
        const randomColor = colors[Math.floor(Math.random() * colors.length)];
        particle.style.background = randomColor;
        particle.style.boxShadow = `0 0 10px ${randomColor}`; // Glow matching the color

        particleSystem.appendChild(particle); // Add the particle to the system container
    }
}

// ===== Call the function when the page loads =====
createBioParticles();



const header = document.querySelector("header");

// Add scroll event to toggle shadow on header
window.addEventListener('scroll', () => {
    if(window.scrollY > 10) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});


const mobileMenuWrapper = document.createElement("div");
const navListClone = document.querySelector("nav ul").cloneNode(true);
mobileMenuWrapper.classList.add("mobile-nav-wrapper");
mobileMenuWrapper.style.transform = "scaleY(0)";
mobileMenuWrapper.appendChild(navListClone);
document.body.appendChild(mobileMenuWrapper);

const desktopNavLinks = document.querySelectorAll("nav ul li a");
const mobileNavLinks = document.querySelectorAll(".mobile-nav-wrapper ul li a");
const menuIcon = document.querySelector(".menu-toggle");
const lines = document.querySelectorAll(".menu-bar");

// Function to open mobile menu
function openMenu(bars, menu) {
    bars[1].style.opacity = "0";
    bars[0].style.top = "9px";
    bars[0].style.transform = "rotate(45deg)";
    bars[2].style.top = "9px";
    bars[2].style.transform = "rotate(-45deg)";
    menu.style.transform = "scaleY(1)";
}

// Function to close mobile menu
function closeMenu(bars, menu) {
    bars[1].style.opacity = "1";
    bars[0].style.top = "0";
    bars[0].style.transform = "rotate(0deg)";
    bars[2].style.top = "18px";
    bars[2].style.transform = "rotate(0deg)";
    menu.style.transform = "scaleY(0)";
}

// Toggle mobile menu on hamburger click
menuIcon.addEventListener("click", () => {
    menuIcon.classList.toggle("active");
    if (menuIcon.classList.contains("active")) {
        openMenu(lines,mobileMenuWrapper);
    } else {
        closeMenu(lines,mobileMenuWrapper);
    }
});

// Close mobile menu on window resize if desktop view
window.addEventListener("resize", () => {
    if (window.innerWidth > 768 && menuIcon.classList.contains("active")) {
        closeMenu(lines,mobileMenuWrapper);
    }
});


// Flag to prevent auto highlight during click scroll
let isClickScrolling = false;

// Handle nav link clicks for smooth scrolling
function handleNavLinksClick(links) {
    links.forEach(link => {
        link.addEventListener("click", function (e) {
            e.preventDefault();
            isClickScrolling = true;

            // Remove 'active' from all links and add to clicked link
            links.forEach(l => l.classList.remove("active"));
            link.classList.add("active");

            const target = document.querySelector(link.getAttribute("href"));
            target.scrollIntoView({ behavior: "smooth" });

            // Reset click scroll flag after 1s
            setTimeout(() => {
                isClickScrolling = false;
            }, 1000); 
        });
    });
}

// Apply click handling to desktop and mobile links
handleNavLinksClick(desktopNavLinks);
handleNavLinksClick(mobileNavLinks);


// Function to animate counters in the stats section
function animateCounters() {
    const statItems = document.querySelectorAll('.stats-section div h3');

    statItems.forEach(stat => {
        const target = stat.textContent; // Get the target text of the counter
        const isPercentage = target.includes('%');  // Check if the value is a percentage

        let numericTarget;
        if (isPercentage) {
            numericTarget = parseInt(target); // Convert percentage string to number
        } else if (target.includes('M')) {
            numericTarget = parseFloat(target) * 1000000 // Convert millions string to number
        } else if (target.includes('/')) {
            return;   // Skip if format is not numeric (like 24/7)
        } else {
            numericTarget = parseInt(target); // Convert normal number string to number
        }

        let current = 0;    // Initialize current counter
        const increment = numericTarget / 100;    // Calculate increment per step
        
        // Increase current value
        const timer = setInterval(() => {
            current += increment;  // Increase current value
            if (current >= numericTarget) {
                current = numericTarget;
                clearInterval(timer); // Stop the timer when target reached
            }

            if (isPercentage) {
                stat.textContent = Math.floor(current) + '%';  // Update text for percentage
            } else if (target.includes('M')) {
                stat.textContent = (current / 1000000).toFixed(1) + 'M+';  // Update text for millions
            } else {
                stat.textContent = Math.floor(current) + '+'; // Update text for normal numbers
            }
        }, 50); // Run every 50ms
    });
}


const sections = document.querySelectorAll("section");// Flag to ensure counters only run once
let countersStarted = false; // Observe sections and update active link on scroll

// Observe sections and update active link on scroll
function observeSectionsAndSetActive(navContainerSelector, observedLinks, thresholdValue) {
    const observer = new IntersectionObserver(entries => {
        if (isClickScrolling) return;   // Ignore intersection events if user clicked on a nav link (smooth scrolling)

        entries.forEach(entry => {
            if (entry.isIntersecting) {

                if (entry.target.classList.contains('stats-section') && !countersStarted) {
                    animateCounters();
                    countersStarted = true; // Run counters once when stats section is visible
                }

                // Update active link for the section (excluding stats section)
                if (!entry.target.classList.contains('stats-section')) {
                    const activeLink = document.querySelector(
                        `${navContainerSelector} ul li a[href="#${entry.target.id}"]`
                    );
                    if (activeLink) {
                        observedLinks.forEach(link => link.classList.remove("active"));
                        activeLink.classList.add("active");
                    }
                }

            }
        });
    }, { threshold: thresholdValue });
    sections.forEach(section => observer.observe(section));
}

// Start observing sections for header nav
observeSectionsAndSetActive("header",desktopNavLinks, .3);


// Close mobile menu when a mobile nav link is clicked
mobileNavLinks.forEach(el => {
    el.addEventListener("click", () => {
        closeMenu(lines,mobileMenuWrapper);
    });
});

// Adds smooth scrolling behavior when clicking any link inside a section that starts with #
document.querySelectorAll('section a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(anchor.getAttribute("href"));
        target.scrollIntoView({ behavior: "smooth" });
    });
});


const featureCards = document.querySelectorAll(".feature-card");

const featureHeading = document.querySelector(".feature-title");
const featureEmoji = document.querySelector(".feature-icon");
const featureText = document.querySelector(".feature-description");

const benefitOneHeading = document.querySelector(".benefit-item-1 h3");
const benefitOneText = document.querySelector(".benefit-item-1 p");
const benefitTwoHeading = document.querySelector(".benefit-item-2 h3");
const benefitTwoText = document.querySelector(".benefit-item-2 p");
const benefitThreeHeading = document.querySelector(".benefit-item-3 h3");
const benefitThreeText = document.querySelector(".benefit-item-3 p");
const benefitFourHeading = document.querySelector(".benefit-item-4 h3");
const benefitFourText = document.querySelector(".benefit-item-4 p");

const ctaButton = document.querySelector(".feature-button");

// Load feature card data from JSON
function loadCardData(cardNumber) {
    fetch("data.json")
        .then(response => response.json())
        .then(data => {
            const card = data[cardNumber];

            // Update feature display content
            featureHeading.textContent = card.title;
            featureEmoji.textContent = card.photo;
            featureText.textContent = card.description;

            benefitOneHeading.textContent = card.features[0].title;
            benefitOneText.textContent = card.features[0].description;
            benefitTwoHeading.textContent = card.features[1].title;
            benefitTwoText.textContent = card.features[1].description;
            benefitThreeHeading.textContent = card.features[2].title;
            benefitThreeText.textContent = card.features[2].description;
            benefitFourHeading.textContent = card.features[3].title;
            benefitFourText.textContent = card.features[3].description;

            ctaButton.textContent = card.button.text;
        })
        .catch(error => console.error("Error loading data:", error));
}

// Load active card data on page load
const activeCard = document.querySelector(".feature-card.active");
if (activeCard) {
    const cardNumber = parseInt(activeCard.dataset.number);
    loadCardData(cardNumber);
}

// Handle click on feature cards
featureCards.forEach(card => {
    card.addEventListener("click", () => {
        featureCards.forEach(c => c.classList.remove("active"));
        card.classList.add("active");

        const cardNumber = parseInt(card.dataset.number);
        loadCardData(cardNumber);
    });
});



// Contact Form Submission Handling

const btnsub = document.querySelector("form button");
const form = document.querySelector("form");
const inputs = document.querySelectorAll("form input, form textarea");

async function sendmessage() {
    // Promise that resolves after 2 seconds
    await new Promise(resolve => setTimeout(resolve, 2000));
}

// Function to toggle the button state (enabled/disabled and change text)
function toggleButton(state) {
    btnsub.disabled = state; // true → disable button, false → enable button
    btnsub.textContent = state ? 'Sending....' : '🌱 Send Message';
}

// Add click event listener to the button
btnsub.addEventListener("click", async () => {

    // Check if all input fields are filled
    const allFilled = [...inputs].every(el => el.value.trim() !== "");
    if (!allFilled) return; // Stop execution if any field is empty

    // Set button to "sending" state
    toggleButton(true);

    // Wait for the "send" operation (2-second simulation)
    await sendmessage();

    // Reset button to original state
    toggleButton(false);

    // Clear all input fields
    form.reset();

    // Show success alert
    alert(`🌿 Message sent successfully! We'll sprout back to you soon.`);
});


// Prevent default anchor behavior for footer links
document.querySelectorAll('footer a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
    });
});

