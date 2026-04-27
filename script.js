// script.js – same functionality as before, adapted slightly for new IDs
document.addEventListener('DOMContentLoaded', () => {
  // ---------- COUNTDOWN TIMER ----------
  // Set to 5 days from now for demo
  const endDate = new Date();
  endDate.setDate(endDate.getDate() + 5);
  
  function updateCountdown() {
    const now = new Date().getTime();
    const distance = endDate.getTime() - now;
    
    if (distance < 0) {
      document.getElementById('days').innerText = '00';
      document.getElementById('hours').innerText = '00';
      document.getElementById('minutes').innerText = '00';
      document.getElementById('seconds').innerText = '00';
      return;
    }
    
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);
    
    document.getElementById('days').innerText = days.toString().padStart(2, '0');
    document.getElementById('hours').innerText = hours.toString().padStart(2, '0');
    document.getElementById('minutes').innerText = minutes.toString().padStart(2, '0');
    document.getElementById('seconds').innerText = seconds.toString().padStart(2, '0');
  }
  
  updateCountdown();
  setInterval(updateCountdown, 1000);
  
  // ---------- FADE-UP ANIMATIONS ON SCROLL ----------
  const fadeElems = document.querySelectorAll('.fade-up');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.15 });
  
  fadeElems.forEach(el => observer.observe(el));
  
  // ---------- HORIZONTAL GALLERY ARROW CONTROLS ----------
  const track = document.getElementById('galleryTrack');
  const prevBtn = document.getElementById('galleryPrev');
  const nextBtn = document.getElementById('galleryNext');
  
  if (track && prevBtn && nextBtn) {
    const scrollAmount = 300;
    prevBtn.addEventListener('click', () => {
      track.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    });
    nextBtn.addEventListener('click', () => {
      track.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    });
  }
  
  // ---------- MOBILE NAVIGATION TOGGLE ----------
  const toggle = document.getElementById('navToggle');
  const navLinks = document.querySelector('.nav__links');
  if (toggle && navLinks) {
    toggle.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });
    // Close menu when a link is clicked
    document.querySelectorAll('.nav__links a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
      });
    });
  }
  
  // ---------- ENQUIRY FORM SUBMISSION ----------
  const form = document.getElementById('enquiryForm');
  const successMsg = document.getElementById('enquirySuccess');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      // Demo: show success message
      if (successMsg) {
        successMsg.style.display = 'block';
      }
      form.reset();
      // Hide success after 6 seconds
      setTimeout(() => {
        if (successMsg) successMsg.style.display = 'none';
      }, 6000);
    });
  }
});