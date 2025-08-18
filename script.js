// Sam's Signature Experts - Mobile Car Detailing Website JavaScript

// Testimonials data
const testimonials = [
    {
        text: "We are very happy with the service! Our car has never been this clean—better than the day we bought it. Great job, Sam. Would definitely recommend and come back again.",
        author: "Kapil Verma",
        rating: 5
    },
    {
        text: "My car looks brand new inside! They paid attention to every detail, from the spotless interior to the flawless shine. Couldn't be happier with the results.",
        author: "Manisha Bassi",
        rating: 5
    },
    {
        text: "The level of communication was top-notch, and they were super flexible with scheduling. The results exceeded expectations. Fantastic experience!",
        author: "K. B.",
        rating: 5
    },
    {
        text: "Absolutely over exceeded my expectations. Impeccable detailing. The price was more than reasonable for the showroom-quality results. 100% recommended.",
        author: "Harman",
        rating: 5
    },
    {
        text: "If you want your car to look better than the dealership, Sam's Signature Experts is the way to go. Highly recommend!",
        author: "Nova Scotia",
        rating: 5
    },
    {
        text: "Incredible service. Outstanding job by Sam. 100% recommendable – you won't regret it.",
        author: "Harry Singh",
        rating: 5
    },
    {
        text: "We're very happy with the service! Affordable, professional, and left our car spotless. Would definitely come back.",
        author: "Ravinder Pal",
        rating: 5
    },
    {
        text: "Sam detailed my interior like it was his own. He truly cared about making sure I was satisfied. Prompt, fair, and professional.",
        author: "Luke Loewen",
        rating: 5
    },
    {
        text: "I searched on Google and found this gem. My car looks brand new – total game changer. I'll be recommending to all my friends and family.",
        author: "Jaskaranpreet Singh",
        rating: 5
    },
    {
        text: "Car was really dirty and smelled awful – now it looks and smells brand new. Super impressed with the results. Highly recommend!",
        author: "Arvalet Auto",
        rating: 5
    },
    {
        text: "Feels like a brand-new car! Couldn't be happier with the incredible work by Sam Detailing Experts.",
        author: "Mateusz Kochmański",
        rating: 5
    },
    {
        text: "Fantastic detailing job! My car looks absolutely incredible.",
        author: "Gursave Singh919",
        rating: 5
    },
    {
        text: "Got interior detailing done on an older car—great work from Pyush and team! I'm really happy with the result.",
        author: "Minhazur Rahman",
        rating: 5
    },
    {
        text: "Very kind and professional. Recently had my car cleaned and I definitely recommend their service.",
        author: "Tara K",
        rating: 5
    },
    {
        text: "Had a great experience. Their attention to detail and professionalism was top notch. I'll definitely be going back.",
        author: "Laitan Fagbuyi",
        rating: 5
    },
    {
        text: "My 4-year-old car looks like it's brand new. They did a really good job!",
        author: "Marcia Gutierrez",
        rating: 5
    },
    {
        text: "Excellent work done. It honestly feels like I bought a brand-new car.",
        author: "Akashdeep Singh",
        rating: 5
    },
    {
        text: "Great job. My car looks new now – thank you!",
        author: "Buck F",
        rating: 5
    },
    {
        text: "Very professional in their approach. Highly recommended.",
        author: "Jaya Verma",
        rating: 5
    }
];

    // State management
    let stats = { cars: 0, clients: 0, miles: 0 };
    let isModalOpen = false;
    let isMobileMenuOpen = false;

    // DOM manipulation functions
    function toggleMobileMenu() {
        isMobileMenuOpen = !isMobileMenuOpen;
        const mobileNav = document.getElementById('mobileNav');
        if (isMobileMenuOpen) {
            mobileNav.classList.add('show');
        } else {
            mobileNav.classList.remove('show');
        }
    }

    function closeMobileMenu() {
        isMobileMenuOpen = false;
        const mobileNav = document.getElementById('mobileNav');
        mobileNav.classList.remove('show');
    }

function openBookingModal() {
    isModalOpen = true;
    const modal = document.getElementById('bookingModal');
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeBookingModal() {
    isModalOpen = false;
    const modal = document.getElementById('bookingModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Stats counter animation (scroll-activated)
let statsAnimated = false;

function animateStats() {
    const targets = { cars: 400, clients: 100, miles: 500 };
    const duration = 2000;
    const increment = 50;

    const timer = setInterval(() => {
        stats.cars = stats.cars < targets.cars ? Math.min(stats.cars + Math.ceil(targets.cars / increment), targets.cars) : stats.cars;
        stats.clients = stats.clients < targets.clients ? Math.min(stats.clients + Math.ceil(targets.clients / increment), targets.clients) : stats.clients;
        stats.miles = stats.miles < targets.miles ? Math.min(stats.miles + Math.ceil(targets.miles / increment), targets.miles) : stats.miles;

        document.getElementById('carsDetailed').textContent = stats.cars + '+';
        document.getElementById('clientsSatisfied').textContent = stats.clients + '%';
        document.getElementById('milesMoved').textContent = stats.miles + '+';

        if (stats.cars >= targets.cars && stats.clients >= targets.clients && stats.miles >= targets.miles) {
            clearInterval(timer);
        }
    }, duration / increment);
}

// Scroll-triggered stats observer
const statsObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !statsAnimated) {
            animateStats();
            statsAnimated = true;
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

// Start observing stats section when DOM loads
document.addEventListener('DOMContentLoaded', function () {
    const statsSection = document.getElementById('statsSection');
    if (statsSection) {
        statsObserver.observe(statsSection);
    }
});

// Smooth scrolling for navigation links
function addSmoothScrolling() {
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
}

// Close modal when clicking outside
function addModalEventListeners() {
    const modal = document.getElementById('bookingModal');
    
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            closeBookingModal();
        }
    });
    
    // Close modal with escape key
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && isModalOpen) {
            closeBookingModal();
        }
    });
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Generate dynamic content
    generateServicesGrid();
    generateTestimonials();
    
    // Add event listeners
    addSmoothScrolling();
    addModalEventListeners();
    
    // Start animations
    setTimeout(animateStats, 1000);
    
    // Handle form submissions
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            // Form will submit normally to the action URL
            console.log('Contact form submitted');
        });
    }
});

// Handle window resize for responsive behavior
window.addEventListener('resize', function() {
    if (window.innerWidth > 1024 && isMobileMenuOpen) {
        closeMobileMenu();
    }
});

// Intersection Observer for animations on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for scroll animations
document.addEventListener('DOMContentLoaded', function() {
    const animatedElements = document.querySelectorAll('.feature-card, .gallery-card, .service-card');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

  function openBookingModal() {
    document.getElementById('calendly-modal').style.display = 'flex';
  }

  function closeBookingModal() {
    document.getElementById('calendly-modal').style.display = 'none';
  }

  document.addEventListener('DOMContentLoaded', function() {
    // generateServicesGrid(); ← comment this temporarily
    generateTestimonials();
});

document.querySelector('.book-now').addEventListener('click', () => {
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = 'https://assets.calendly.com/assets/external/widget.css';
  document.head.appendChild(link);
});

// Testimonials auto-scroll
function startTestimonialsAutoScroll() {
    const scroller = document.getElementById("testimonialsScroll");
    let scrollInterval;

    function start() {
        stop();
        scrollInterval = setInterval(() => {
            scroller.scrollBy({ left: 1, behavior: "smooth" });
            if (scroller.scrollLeft + scroller.clientWidth >= scroller.scrollWidth) {
                scroller.scrollTo({ left: 0, behavior: "smooth" });
            }
        }, 70); // lower = faster
    }

    function stop() {
        if (scrollInterval) clearInterval(scrollInterval);
    }

    // stop when user interacts
    scroller.addEventListener("touchstart", stop);
    scroller.addEventListener("mousedown", stop);

    // restart when they release
    scroller.addEventListener("touchend", start);
    scroller.addEventListener("mouseup", start);

    start();
}

// Keep your existing generator
function generateTestimonials() {
    const testimonialsScroll = document.getElementById('testimonialsScroll');
    const doubledTestimonials = [...testimonials, ...testimonials];
    
    testimonialsScroll.innerHTML = '';
    
    doubledTestimonials.forEach((testimonial) => {
        const testimonialCard = document.createElement('div');
        testimonialCard.className = 'testimonial-card';
        
        testimonialCard.innerHTML = `
            <div class="testimonial-rating">⭐️⭐️⭐️⭐️⭐️</div>
            <p class="testimonial-text">"${testimonial.text}"</p>
            <div class="testimonial-author">– ${testimonial.author}</div>
        `;
        
        testimonialsScroll.appendChild(testimonialCard);
    });
}

// Init
document.addEventListener("DOMContentLoaded", () => {
    generateTestimonials();
    startTestimonialsAutoScroll();
});
