const panels = document.querySelectorAll('.panel');
const mobileQuery = window.matchMedia('(max-width: 768px)');

const clearActivePanels = () => {
    panels.forEach(panel => panel.classList.remove('active'));
};

const activatePanel = panel => {
    if (mobileQuery.matches) return;

    clearActivePanels();
    panel.classList.add('active');
};

panels.forEach(panel => {
    panel.setAttribute('tabindex', '0');

    panel.addEventListener('click', () => activatePanel(panel));

    panel.addEventListener('keydown', event => {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            activatePanel(panel);
        }
    });
});

const syncActiveState = () => {
    if (mobileQuery.matches) {
        clearActivePanels();
    } else if (!document.querySelector('.panel.active') && panels[0]) {
        panels[0].classList.add('active');
    }
};

mobileQuery.addEventListener('change', syncActiveState);
syncActiveState();
