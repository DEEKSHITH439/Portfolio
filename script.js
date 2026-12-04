(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // 1. Live Bengaluru (Asia/Kolkata) Clock
    const clockEl = document.getElementById('blr-time');
    function updateBengaluruClock() {
        if (!clockEl) return;
        const now = new Date();
        clockEl.textContent = now.toLocaleTimeString('en-IN', {
            timeZone: 'Asia/Kolkata',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: true
        });
    }
    updateBengaluruClock();
    setInterval(updateBengaluruClock, 1000);

    // 2. Mobile Navigation Drawer
    const menuToggle = document.getElementById('menu-toggle');
    const mobileDrawer = document.getElementById('mobile-drawer');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    function setDrawerOpen(isOpen) {
        if (!menuToggle || !mobileDrawer) return;
        menuToggle.setAttribute('aria-expanded', String(isOpen));
        mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
        mobileDrawer.classList.toggle('open', isOpen);
    }

    if (menuToggle && mobileDrawer) {
        menuToggle.addEventListener('click', () => {
            const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
            setDrawerOpen(!isOpen);
        });

        mobileLinks.forEach(link => {
            link.addEventListener('click', () => setDrawerOpen(false));
        });
    }

    // 3. Interactive 3D Tilt & Tap-to-Flip Ability Card
    const abilityCard = document.getElementById('ability-card');
    if (abilityCard) {
        const toggleFlip = (event) => {
            if (event.target.closest('a')) return;
            const flipped = abilityCard.classList.toggle('is-flipped');
            abilityCard.setAttribute('aria-pressed', String(flipped));
        };

        abilityCard.addEventListener('click', toggleFlip);
        abilityCard.addEventListener('keydown', (event) => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                toggleFlip(event);
            }
        });

        if (!prefersReducedMotion) {
            abilityCard.addEventListener('pointermove', (event) => {
                if (event.pointerType !== 'mouse') return;
                const rect = abilityCard.getBoundingClientRect();
                const x = (event.clientX - rect.left) / rect.width - 0.5;
                const y = (event.clientY - rect.top) / rect.height - 0.5;
                abilityCard.style.transform = `rotateX(${(-y * 10).toFixed(2)}deg) rotateY(${(x * 10).toFixed(2)}deg)`;
            });

            abilityCard.addEventListener('pointerleave', () => {
                abilityCard.style.transform = '';
            });
        }
    }

    // 4. Project Domain Filter Tabs
    const filterTabs = document.querySelectorAll('.filter-tab');
    const projectCards = document.querySelectorAll('.project-card');

    filterTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const filter = tab.getAttribute('data-filter');
            filterTabs.forEach(t => {
                const active = t === tab;
                t.classList.toggle('active', active);
                t.setAttribute('aria-selected', String(active));
            });

            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                const show = filter === 'all' || category === filter;
                card.classList.toggle('is-hidden', !show);
            });
        });
    });

    // 5. Project Detail Modals
    const modalButtons = document.querySelectorAll('.btn-modal');
    const modals = document.querySelectorAll('.modal');
    let lastTrigger = null;

    function openModal(modal, trigger) {
        if (!modal) return;
        modal.classList.add('open');
        lastTrigger = trigger || null;
        const closeBtn = modal.querySelector('.modal-close');
        if (closeBtn) closeBtn.focus();
    }

    function closeModal(modal) {
        if (!modal) return;
        modal.classList.remove('open');
        if (lastTrigger) {
            lastTrigger.focus();
            lastTrigger = null;
        }
    }

    modalButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const modalId = btn.getAttribute('data-modal');
            openModal(document.getElementById(modalId), btn);
        });
    });

    modals.forEach(modal => {
        const closeBtn = modal.querySelector('.modal-close');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => closeModal(modal));
        }
        modal.addEventListener('click', (event) => {
            if (event.target === modal) {
                closeModal(modal);
            }
        });
    });

    // Global Escape Key Handler (Modals + Mobile Drawer)
    document.addEventListener('keydown', (event) => {
        if (event.key !== 'Escape') return;
        modals.forEach(modal => {
            if (modal.classList.contains('open')) {
                closeModal(modal);
            }
        });
        if (mobileDrawer && mobileDrawer.classList.contains('open')) {
            setDrawerOpen(false);
            if (menuToggle) menuToggle.focus();
        }
    });

    // 6. Copy Email Button
    const copyBtn = document.getElementById('copy-email-btn');
    const copyText = document.getElementById('copy-email-text');
    if (copyBtn && copyText) {
        copyBtn.addEventListener('click', async () => {
            const email = copyBtn.getAttribute('data-email');
            try {
                await navigator.clipboard.writeText(email);
                const original = copyText.textContent;
                copyText.textContent = 'Copied to clipboard!';
                setTimeout(() => {
                    copyText.textContent = original;
                }, 2000);
            } catch {
                window.location.href = `mailto:${email}`;
            }
        });
    }

    // 7. Scroll Reveal Observer
    const revealEls = document.querySelectorAll('.reveal');
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
        revealEls.forEach(el => el.classList.add('is-visible'));
    } else {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry, idx) => {
                if (entry.isIntersecting) {
                    entry.target.style.transitionDelay = `${Math.min(idx * 45, 220)}ms`;
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });

        revealEls.forEach(el => observer.observe(el));
    }

    // 8. Clean Anchor Navigation (prevent stale URL hashes)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (event) => {
            const targetId = anchor.getAttribute('href');
            if (!targetId || targetId === '#') return;
            const targetEl = document.querySelector(targetId);
            if (!targetEl) return;
            event.preventDefault();
            targetEl.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
            if (anchor.id === 'freelance-inquiry-btn') {
                const nameInput = document.getElementById('contact-name');
                if (nameInput) {
                    setTimeout(() => nameInput.focus({ preventScroll: true }), 350);
                }
            }
            if (window.location.hash) {
                history.replaceState(null, '', window.location.pathname + window.location.search);
            }
        });
    });

    // 9. Contact Form Validation & Duplicate-Submission Guard
    const contactForm = document.getElementById('contact-form');
    const contactSubmit = document.getElementById('contact-submit');
    const formStatus = document.getElementById('form-status');
    if (contactForm && contactSubmit && formStatus) {
        contactForm.addEventListener('submit', (event) => {
            if (!contactForm.checkValidity()) {
                event.preventDefault();
                formStatus.textContent = 'Please fill out all required fields with a valid email.';
                return;
            }
            if (contactSubmit.disabled) {
                event.preventDefault();
                return;
            }
            contactSubmit.disabled = true;
            contactSubmit.textContent = 'Sending...';
            formStatus.textContent = 'Submitting your message...';
        });
    }
})();
