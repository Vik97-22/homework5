
document.addEventListener('DOMContentLoaded', function() {
    const burger = document.getElementById('burger');
    const navbar = document.getElementById('navbar');
    
   
    function toggleMenu() {
        burger.classList.toggle('active');
        navbar.classList.toggle('active');
        
        
        if (navbar.classList.contains('active')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    }
    
   
    burger.addEventListener('click', toggleMenu);
    
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
           
            if (navbar.classList.contains('active')) {
                toggleMenu();
            }
        });
    });
    
    
    document.addEventListener('click', function(event) {
        const isClickInsideNavbar = navbar.contains(event.target);
        const isClickOnBurger = burger.contains(event.target);
        
        if (!isClickInsideNavbar && !isClickOnBurger && navbar.classList.contains('active')) {
            toggleMenu();
        }
    });
    

    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && navbar.classList.contains('active')) {
            toggleMenu();
        }
    });
    

    window.addEventListener('resize', function() {
        if (window.innerWidth > 768) {
           
            burger.classList.remove('active');
            navbar.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
});
