//TESTIMONIAL SCROLL
const slider = document.getElementById('testimonial-scroll');
const originalTrack = slider.querySelector('.testimonials-content-slide');
const cloneTrack = originalTrack.cloneNode(true);
cloneTrack.setAttribute('aria-hidden', 'true'); 
slider.appendChild(cloneTrack);