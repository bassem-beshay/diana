/* ==========================================================================
   DIANA SOLIMAN ROFAEL - UI/UX PORTFOLIO JAVASCRIPT
   Features: Theme toggling, project filtering, scroll animation reveal, contact validation
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // 1. PROJECT DATA OBJECTS FOR DETAILED MODALS
    // ==========================================
    const projectsData = {
        bookit: {
            title: "BOOKIT Mobile APP",
            subtitle: "Unified Scheduling and Local Services Booking Platform",
            challenge: "Locating and scheduling appointments with local merchants (clinics, salons, mechanic shops) is traditionally fragmented, leading to double-booked calendars, missed appointments, and tedious phone calls.",
            solution: "Designed a clean, multi-tenant mobile dashboard offering real-time availability tracking, intuitive calendar grids, instant push notifications/reminders, secure checkout, and interactive reviews.",
            research: "Conducted usability interviews with 15 active consumers and 5 local business managers. Discovered that 72% preferred visual calendar confirmation over phone consultations. User personas mapped out a busy remote worker needing instant bookings and a salon owner managing walk-ins.",
            role: "UI/UX Designer (NTI Project)",
            category: "Mobile Application",
            duration: "May 2026 - June 2026",
            tools: "Figma, FigJam",
            tags: ["Figma", "Prototyping", "UI/UX"],
            image: "./assets/bookit.jpg"
        },
        grocery: {
            title: "Grocery Mobile APP",
            subtitle: "Accessible E-commerce Marketplace for Fast Grocery Shopping",
            challenge: "Older demographics and busy users found existing grocery platforms cluttered, hard to navigate, and frustrating at the payment stage, causing high basket abandonment rates.",
            solution: "Created an e-commerce grocery app focusing on high contrast visual accessibility, larger touch targets, a simplified 3-step checkout flow, intelligent search suggestions, and customized recurring subscriptions.",
            research: "Conducted field studies in grocery stores and accessibility testing. Mapped user journeys showing friction points during filters. Built clean interactive Figma wireframes which reduced task completion time by 40% during usability tests.",
            role: "UI/UX Researcher & Designer (NTI Project)",
            category: "Mobile Application",
            duration: "May 2026 - June 2026",
            tools: "Figma, FigJam",
            tags: ["Figma", "User Research", "Design System"],
            image: "./assets/grocery.jpg"
        },
        software: {
            title: "Software Company Website",
            subtitle: "Premium Agency Platform & Interactive Client Portal",
            challenge: "A software engineering agency lacked a clear digital landing page that explained complex cloud services, built authority, and allowed prospective clients to request transparent quotes easily.",
            solution: "Designed a premium corporate website using responsive grid layouts, subtle motion graphics, and interactive dashboard mockups displaying performance metrics, alongside a dynamic quote calculator form.",
            research: "Analyzed competitor positioning and user feedback from technology clients. Optimized layout typography hierarchy to guide scanning eyes directly to agency testimonials and past case studies.",
            role: "Lead UI/UX Designer (NTI Project)",
            category: "Responsive Web / Desktop",
            duration: "May 2026 - June 2026",
            tools: "Figma, FigJam",
            tags: ["Figma", "Responsive Web", "Interaction Design"],
            image: "./assets/software.jpg"
        },
        inseat: {
            title: "InSeat Ticketing & Seating",
            subtitle: "College Graduation Project - In-Venue Booking & ordering",
            challenge: "Stadium visitors and movie theater audiences waste substantial time in queues waiting to buy popcorn or drinks, resulting in missed events, congested walkways, and customer frustration.",
            solution: "Developed an innovative app concept allowing users to reserve tickets with visual seat maps, pre-order concession stands, or request in-seat delivery via beacon geolocation technology.",
            research: "Surveyed 100+ university students. Created interactive low-fidelity layouts and iterated feedback into a premium design system. Implemented high-fidelity micro-interactions simulating the order handoff.",
            role: "UI/UX Designer & Researcher (BIS Graduation Project)",
            category: "Mobile Application",
            duration: "Sept 2023 - June 2024",
            tools: "Figma, FigJam",
            tags: ["Figma", "User Journeys", "Graduation Project"],
            image: "./assets/inseat.jpg"
        }
    };

    // ==========================================
    // 2. DARK / LIGHT THEME TOGGLE
    // ==========================================
    const themeToggleBtn = document.getElementById('theme-toggle');
    const bodyEl = document.body;

    // Check Local Storage for saved theme, default to dark
    const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
    
    if (savedTheme === 'light') {
        bodyEl.classList.remove('dark-theme');
        bodyEl.classList.add('light-theme');
        themeToggleBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
    } else {
        bodyEl.classList.remove('light-theme');
        bodyEl.classList.add('dark-theme');
        themeToggleBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';
    }

    themeToggleBtn.addEventListener('click', () => {
        if (bodyEl.classList.contains('dark-theme')) {
            bodyEl.classList.remove('dark-theme');
            bodyEl.classList.add('light-theme');
            themeToggleBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
            localStorage.setItem('portfolio-theme', 'light');
        } else {
            bodyEl.classList.remove('light-theme');
            bodyEl.classList.add('dark-theme');
            themeToggleBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';
            localStorage.setItem('portfolio-theme', 'dark');
        }
    });

    // ==========================================
    // 3. STICKY NAVBAR & NAVIGATION HIGHLIGHT
    // ==========================================
    const navbar = document.getElementById('navbar');
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        // Sticky Header scroll styling
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Active link indicator update
        let currentSection = "";
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= (sectionTop - 150)) {
                currentSection = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(currentSection)) {
                link.classList.add('active');
            }
        });
    });

    // ==========================================
    // 4. MOBILE DRAWER MENU
    // ==========================================
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const navMenu = document.getElementById('nav-menu');

    mobileMenuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        const isOpen = navMenu.classList.contains('active');
        mobileMenuToggle.innerHTML = isOpen 
            ? '<i class="fa-solid fa-xmark"></i>' 
            : '<i class="fa-solid fa-bars-staggered"></i>';
    });

    // Close mobile menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            mobileMenuToggle.innerHTML = '<i class="fa-solid fa-bars-staggered"></i>';
        });
    });

    // ==========================================
    // 5. MOUSE GLOW CARD EFFECT (CSS Variables)
    // ==========================================
    const cards = document.querySelectorAll('.glass-card');
    cards.forEach(card => {
        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });
    });

    // ==========================================
    // 6. SCROLL REVEAL (Intersection Observer)
    // ==========================================
    const revealElements = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Trigger only once
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // ==========================================
    // 7. PROJECTS CATEGORY FILTERING
    // ==========================================
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Update Active class
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                // Animate filter hide/show
                if (filterValue === 'all' || category === filterValue) {
                    card.style.display = 'flex';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.95)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });

    // ==========================================
    // 8. CASE STUDY MODAL INTERACTION
    // ==========================================
    const modal = document.getElementById('project-modal');
    const modalCloseBtn = document.getElementById('modal-close-btn');
    const modalImg = document.getElementById('modal-img');
    const modalTags = document.getElementById('modal-tags');
    const modalTitle = document.getElementById('modal-title');
    const modalSubtitle = document.getElementById('modal-subtitle');
    const modalChallenge = document.getElementById('modal-challenge');
    const modalSolution = document.getElementById('modal-solution');
    const modalResearch = document.getElementById('modal-research');
    const modalRole = document.getElementById('modal-role');
    const modalCategory = document.getElementById('modal-category');
    const modalDuration = document.getElementById('modal-duration');
    const modalTools = document.getElementById('modal-tools');

    // Open Modal function
    function openModal(projectId) {
        const data = projectsData[projectId];
        if (!data) return;

        // Fill modal content
        modalImg.src = data.image;
        modalImg.alt = data.title;
        modalTitle.textContent = data.title;
        modalSubtitle.textContent = data.subtitle;
        modalChallenge.textContent = data.challenge;
        modalSolution.textContent = data.solution;
        modalResearch.textContent = data.research;
        modalRole.textContent = data.role;
        modalCategory.textContent = data.category;
        modalDuration.textContent = data.duration;
        modalTools.textContent = data.tools;

        // Clear and add tags
        modalTags.innerHTML = '';
        data.tags.forEach(tag => {
            const span = document.createElement('span');
            span.textContent = tag;
            modalTags.appendChild(span);
        });

        // Show Modal
        modal.classList.add('active');
        bodyEl.style.overflow = 'hidden'; // Lock main scroll
    }

    // Close Modal function
    function closeModal() {
        modal.classList.remove('active');
        bodyEl.style.overflow = ''; // Unlock scroll
    }

    // Bind card clicks to open modal
    projectCards.forEach(card => {
        card.addEventListener('click', () => {
            const projectId = card.getAttribute('data-project');
            openModal(projectId);
        });
    });

    // Close modal on close button click
    modalCloseBtn.addEventListener('click', closeModal);

    // Close modal on overlay background click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Close modal with ESC key
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });

    // ==========================================
    // 9. SCROLL TO TOP BUTTON
    // ==========================================
    const scrollTopBtn = document.getElementById('scroll-to-top');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) {
            scrollTopBtn.classList.add('active');
        } else {
            scrollTopBtn.classList.remove('active');
        }
    });

    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // ==========================================
    // 10. CONTACT FORM SUBMISSION
    // ==========================================
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Perform simple check
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const subject = document.getElementById('subject').value.trim();
            const message = document.getElementById('message').value.trim();

            if (!name || !email || !subject || !message) {
                formStatus.textContent = "Please fill in all required fields.";
                formStatus.className = "form-status error";
                return;
            }

            // Simulate form submission
            formStatus.textContent = "Sending message...";
            formStatus.className = "form-status";

            setTimeout(() => {
                formStatus.textContent = "Thank you! Your message has been sent successfully.";
                formStatus.className = "form-status success";
                contactForm.reset();
            }, 1500);
        });
    }

});
