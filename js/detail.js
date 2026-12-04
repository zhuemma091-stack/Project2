const themeBtn = document.querySelector('#themeBtn');

themeBtn.addEventListener('click', function () {
    const root = document.documentElement;
    const isLight = root.getAttribute('data-bs-theme') === 'light';

    if (isLight) {
        root.setAttribute('data-bs-theme', 'dark');
        themeBtn.textContent = "Light mode";
        themeBtn.setAttribute('aria-pressed', true)

    } else {
        root.setAttribute('data-bs-theme', 'light');
        themeBtn.textContent = "Dark mode";
        themeBtn.setAttribute('aria-pressed', false)
    }


})


const accordion = document.getElementById('accordionExpandCollapse')
const toggleBtn = document.getElementById('btnAccordionToggleAll')

if (accordion && toggleBtn) {
    const items = accordion.querySelectorAll('.accordion-item')
    const groupName = 'accordionExpandCollapse'

    toggleBtn.addEventListener('click', () => {
        const expand = toggleBtn.getAttribute('aria-expanded') !== 'true'

        for (const item of items) {
            if (expand) {
                item.removeAttribute('name')
                item.open = true
            } else {
                item.open = false
                item.setAttribute('name', groupName)
            }
        }

        toggleBtn.setAttribute('aria-expanded', String(expand))
        toggleBtn.textContent = expand ? 'Collapse all' : 'Expand all'
    })
}