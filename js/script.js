
/* NAVBAR */
const navbarToggle = document.querySelector('.navbar__toggle');
const navbarMenu = document.querySelector('.navbar__menu');

navbarToggle.addEventListener('click', () =>{
  navbarToggle.classList.toggle('active');
  navbarMenu.classList.toggle('active');
})

