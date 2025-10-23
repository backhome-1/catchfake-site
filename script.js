// Intersection Observer for scroll animations
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
        }
    });
}, {
    threshold: 0.1
});

document.querySelectorAll('section, .grid > div').forEach((el) => {
    observer.observe(el);
});
// Smooth scrolling only for #mission link
document.querySelector('a[href="#mission"]').addEventListener('click', function(e) {
    e.preventDefault();
    document.querySelector('#mission').scrollIntoView({
        behavior: 'smooth'
    });
});
