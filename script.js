document.addEventListener('DOMContentLoaded', () => {
    const burger = document.querySelector('.burger');
    const mobileMenu = document.querySelector('.mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-nav a');

    if (burger && mobileMenu) {
        burger.addEventListener('click', () => {
            burger.classList.toggle('active');
            mobileMenu.classList.toggle('active');
            document.body.style.overflow = burger.classList.contains('active') ? 'hidden' : '';
        });

        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                burger.classList.remove('active');
                mobileMenu.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }

    const contactForm = document.getElementById('contactForm');
    const formSuccess = document.getElementById('formSuccess');

    if (contactForm && formSuccess) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            contactForm.style.display = 'none';
            formSuccess.style.display = 'block';
            
            setTimeout(() => {
                contactForm.reset();
                contactForm.style.display = 'flex';
                formSuccess.style.display = 'none';
            }, 5000);
        });
    }

    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);

        const heroSection = document.getElementById('hero');
        if (heroSection) {
            const imageColumns = heroSection.querySelectorAll('.image-column');

            imageColumns.forEach((column) => {
                const speedAttr = column.getAttribute('data-speed') || '1';
                const speed = parseFloat(speedAttr);
                const direction = speed >= 0 ? 1 : -1;
                const distance = Math.abs(speed) * 150;

                gsap.fromTo(
                    column,
                    {
                        y: 0,
                    },
                    {
                        y: direction * distance,
                        ease: 'none',
                        scrollTrigger: {
                            trigger: heroSection,
                            start: 'top top',
                            end: 'bottom top',
                            scrub: 0.8,
                        },
                    }
                );
            });
        }

        const fadeElements = document.querySelectorAll('.service-card, .realisation-card, .project-card, .value-card');
        fadeElements.forEach((element) => {
            gsap.from(element, {
                opacity: 0,
                y: 30,
                duration: 0.5,
                ease: 'power1.out',
                scrollTrigger: {
                    trigger: element,
                    start: 'top 90%',
                    end: 'top 70%',
                    toggleActions: 'play none none none',
                }
            });
        });

        const statsNumbers = document.querySelectorAll('.stat-number');
        statsNumbers.forEach((stat) => {
            const endValue = stat.textContent;
            gsap.from(stat, {
                textContent: 0,
                duration: 1.2,
                ease: 'power1.out',
                snap: { textContent: 1 },
                scrollTrigger: {
                    trigger: stat,
                    start: 'top 90%',
                },
                onUpdate: function() {
                    stat.textContent = Math.ceil(this.targets()[0].textContent) + endValue.replace(/[0-9]/g, '');
                }
            });
        });
    }

    const header = document.querySelector('.header');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 100) {
            header.style.padding = '1rem 0';
        } else {
            header.style.padding = '1.5rem 0';
        }

        lastScroll = currentScroll;
    });

    const observerOptions = {
        threshold: 0.05,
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

    const animateElements = document.querySelectorAll('.presentation-item, .benefit-item, .approach-step');
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(el);
    });

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href.length > 1) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // Animation continue de la frise de processus sur la page d'accueil
    const processSteps = document.querySelectorAll('.process-step');
    const processBarFill = document.querySelector('.process-bar-fill');

    if (processSteps.length && processBarFill) {
        const stepCount = processSteps.length;
        const stepDuration = 4000; // 4 secondes par étape (4 x 4s = 16s comme l'animation de la barre)

        let currentIndex = 0;

        const activateStep = (index) => {
            processSteps.forEach((step, i) => {
                if (i === index) {
                    step.classList.add('active');
                } else {
                    step.classList.remove('active');
                }
            });
        };

        // Étape initiale
        activateStep(currentIndex);

        // Passage d'une étape à la suivante en boucle
        setInterval(() => {
            currentIndex = (currentIndex + 1) % stepCount;
            activateStep(currentIndex);
        }, stepDuration);
    }
});
