
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    
    const scrollPosition = window.scrollY;
    
    if (scrollPosition > 100) {
        header.classList.add('sticky');
    } else {
        header.classList.remove('sticky');
    }
});

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {

        if (this.getAttribute('href').length > 1) { 
            e.preventDefault(); 

            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

const newsletterForm = document.querySelector('.footer-newsletter form');

if (newsletterForm) {
    newsletterForm.addEventListener('submit', function(e) { 
        
        const emailInput = this.querySelector('input[type="email"]');
        const emailValue = emailInput.value.trim();

        if (emailValue) {
            alert(`Terima kasih! Email '${emailValue}' telah mengirim pesan.`);
            emailInput.value = ''; 
        } else {
            alert('Mohon masukkan alamat email Anda.');
        }
    });
}