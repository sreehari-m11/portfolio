const menu = document.getElementById('menu');
const closeMenu = document.getElementById('closeMenu');
const dropdown = document.getElementById('dropdown');

menu.addEventListener('click', () => {
    dropdown.style.display = 'flex';
    menu.style.display = 'none'
    closeMenu.style.display = 'flex'
})

closeMenu.addEventListener('click', () => {
    dropdown.style.display = 'none';
    menu.style.display = 'flex'
    closeMenu.style.display = 'none'
})

dropdown.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => {
        dropdown.style.display = 'none';
        menu.style.display = 'flex'
        closeMenu.style.display = 'none'
    })
})