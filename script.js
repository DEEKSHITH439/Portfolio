// Modal functionality
const modals = document.querySelectorAll('.modal');
const exploreButtons = document.querySelectorAll('.btn-explore');
const closeButtons = document.querySelectorAll('.close');

let activeTrigger = null;

function openModal(modal, triggerButton) {
    if (!modal) return;
    modal.style.display = 'flex';
    if (triggerButton) {
        triggerButton.setAttribute('aria-expanded', 'true');
        activeTrigger = triggerButton;
    }
}

function closeModal(modal) {
    if (!modal) return;
    modal.style.display = 'none';
    if (activeTrigger) {
        activeTrigger.setAttribute('aria-expanded', 'false');
        activeTrigger.focus();
        activeTrigger = null;
    }
}

// Initialize aria-expanded on modal trigger buttons
exploreButtons.forEach(button => {
    button.setAttribute('aria-expanded', 'false');
    button.addEventListener('click', () => {
        const modalId = button.getAttribute('data-modal');
        const modal = document.getElementById(modalId);
        openModal(modal, button);
    });
});

// Close modal on close button click
closeButtons.forEach(button => {
    button.addEventListener('click', () => {
        const modal = button.closest('.modal');
        closeModal(modal);
    });
});

// Close modal when clicking outside
window.addEventListener('click', (event) => {
    if (event.target.classList.contains('modal')) {
        closeModal(event.target);
    }
});

// Close open modal on Escape key
document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        modals.forEach(modal => {
            if (modal.style.display === 'flex') {
                closeModal(modal);
            }
        });
    }
});
