AOS.init({ duration: 1000 });


const burger = document.querySelector('.burger');
const nav = document.querySelector('.nav');
burger.addEventListener('click', () => {
  burger.classList.toggle('active');
  nav.classList.toggle('active');
});


window.addEventListener('scroll', () => {
  const header = document.getElementById('header');
  header.classList.toggle('scrolled', window.scrollY > 50);
});

const scrollTop = document.getElementById('scroll-top');
window.addEventListener('scroll', () => {
  scrollTop.style.display = window.scrollY > 200 ? 'block' : 'none';
});
scrollTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

const form = document.getElementById('booking-form');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const fields = ['location', 'checkin', 'checkout', 'guests', 'password'];
  let valid = true;
  fields.forEach(id => {
    const input = document.getElementById(id);
    if (!input.checkValidity()) {
      valid = false;
      input.style.border = '1px solid red';
    } else {
      input.style.border = 'none';
    }
  });
  if (valid) alert('ფორმა წარმატებით გაიგზავნა!');
});

const togglePassword = document.getElementById('toggle-password');
const password = document.getElementById('password');
togglePassword.addEventListener('click', () => {
  const type = password.getAttribute('type') === 'password' ? 'text' : 'password';
  password.setAttribute('type', type);
  togglePassword.textContent = type === 'password' ? '👁️' : '🙈';
});

async function fetchHotels() {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/photos?_limit=4');
    const data = await response.json();
    const grid = document.getElementById('hotels-grid');
    data.forEach(photo => {
      const card = document.createElement('div');
      card.classList.add('hotel-card');
      card.innerHTML = `
        <img src="${photo.thumbnailUrl}" alt="${photo.title}">
        <h3>${photo.title}</h3>
        <p>ფასი: $100/ღამე</p>
        <button>დაჯავშნა</button>
      `;
      grid.appendChild(card);
    });
  } catch (error) {
    console.error('API Error:', error);
  }
}
fetchHotels();

async function fetchTestimonials() {
  try {
    const response = await fetch('https://randomuser.me/api/?results=3');
    const { results } = await response.json();
    const grid = document.getElementById('testimonials-grid');
    results.forEach(user => {
      const testimonial = document.createElement('div');
      testimonial.classList.add('testimonial');
      testimonial.innerHTML = `
        <img src="${user.picture.medium}" alt="${user.name.first}">
        <p>"შესანიშნავი სერვისი!" - ${user.name.first} ${user.name.last}</p>
      `;
      grid.appendChild(testimonial);
    });
  } catch (error) {
    console.error('API Error:', error);
  }
}
fetchTestimonials();


const cookiesNotification = document.getElementById('cookies-notification');
const acceptCookies = document.getElementById('accept-cookies');
if (localStorage.getItem('cookiesAccepted') !== 'true') {
  cookiesNotification.style.display = 'block';
}
acceptCookies.addEventListener('click', () => {
  localStorage.setItem('cookiesAccepted', 'true');
  cookiesNotification.style.display = 'none';
});