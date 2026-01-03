let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menuIcon.onclick = () => {
    // Check karein ke icon click ho raha hai
    console.log("Menu clicked"); 
    menuIcon.classList.toggle('bx-x'); 
    navbar.classList.toggle('active');
};

// Jab scroll karein toh menu band ho jaye
window.onscroll = () => {
    menuIcon.classList.remove('bx-x');
    navbar.classList.remove('active');
};