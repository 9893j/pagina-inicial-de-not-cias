//Lógica Basica
const hamburguer = document.getElementById('hamburguer');
const menu = document.getElementById('menu');

hamburguer.addEventListener('click', () => {
    menu.classList.toggle('active');
    hamburguer.classList.toggle('active');

    if(menu.classList.contains('active')){
        document.body.style.overflow = 'hidden';
    } else{
        document.body.style.overflow = 'auto';
    }
});