// Theme (dark/light) with localStorage
const themeToggle = document.getElementById('theme-toggle');
const docEl = document.documentElement;
const savedTheme = localStorage.getItem('theme') || (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
if(savedTheme === 'dark') docEl.setAttribute('data-theme','dark');
themeToggle.addEventListener('click', () => {
  const isDark = docEl.getAttribute('data-theme') === 'dark';
  docEl.setAttribute('data-theme', isDark ? 'light' : 'dark');
  localStorage.setItem('theme', isDark ? 'light' : 'dark');
  themeToggle.setAttribute('aria-pressed', String(!isDark));
});

// Lightbox & Gallery (accessible)
const thumbs = document.querySelectorAll('.thumb');
const lightbox = document.getElementById('lightbox');
const lbImg = document.getElementById('lb-img');
const lbClose = document.getElementById('lb-close');

thumbs.forEach(t => {
  t.addEventListener('click', () => {
    const src = t.dataset.full;
    const alt = t.querySelector('img').alt || '';
    lbImg.src = src;
    lbImg.alt = alt;
    lightbox.setAttribute('aria-hidden','false');
    lbClose.focus();
  });
});

lbClose.addEventListener('click', closeLB);
lightbox.addEventListener('click', e => {
  if(e.target === lightbox) closeLB();
});
document.addEventListener('keydown', e => {
  if(e.key === 'Escape' && lightbox.getAttribute('aria-hidden') === 'false') closeLB();
});

function closeLB(){
  lightbox.setAttribute('aria-hidden','true');
  lbImg.src = '';
}

// Favorite (localStorage)
const favButtons = document.querySelectorAll('.fav');
const FAV_KEY = 'portfolio_favs';
const loadFavs = () => JSON.parse(localStorage.getItem(FAV_KEY) || '[]');
let favs = loadFavs();
favButtons.forEach(btn => {
  const id = btn.dataset.id;
  if(favs.includes(id)) {
    btn.setAttribute('aria-pressed','true');
  }
  btn.addEventListener('click', () => {
    const pressed = btn.getAttribute('aria-pressed') === 'true';
    if(pressed){
      favs = favs.filter(x => x !== id);
      btn.setAttribute('aria-pressed','false');
    } else {
      favs.push(id);
      btn.setAttribute('aria-pressed','true');
    }
    localStorage.setItem(FAV_KEY, JSON.stringify(favs));
  });
});

// Simple form validation with friendly message
const form = document.getElementById('contact');
const formError = document.getElementById('form-error');
form.addEventListener('submit', e => {
  if(!form.checkValidity()){
    e.preventDefault();
    // find first invalid control for focus
    const firstInvalid = form.querySelector(':invalid');
    formError.textContent = 'Vui lòng kiểm tra thông tin trước khi gửi.';
    firstInvalid.focus();
  } else {
    // simulate success (in real site you'd send to server)
    e.preventDefault();
    formError.textContent = 'Cảm ơn! Thông tin đã được ghi nhận (demo).';
    form.reset();
  }
});
