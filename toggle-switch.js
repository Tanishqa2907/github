
const toggleCheckbox = document.getElementById('modeToggle');
const modeText = document.getElementById('modeText');
const body = document.body;


const savedMode = localStorage.getItem('mode');
if (savedMode === 'dark') {
    toggleCheckbox.checked = true;
    body.classList.add('dark-mode');
    modeText.textContent = 'Dark';
} else {
    toggleCheckbox.checked = false;
    body.classList.remove('dark-mode');
    modeText.textContent = 'Light';
}


toggleCheckbox.addEventListener('change', () => {
    body.classList.toggle('dark-mode');
    
    if (body.classList.contains('dark-mode')) {
        localStorage.setItem('mode', 'dark');
        modeText.textContent = 'Dark';
    } else {
        localStorage.setItem('mode', 'light');
        modeText.textContent = 'Light';
    }
});

if (!savedMode && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    toggleCheckbox.checked = true;
    body.classList.add('dark-mode');
    modeText.textContent = 'Dark';
    localStorage.setItem('mode', 'dark');
}
