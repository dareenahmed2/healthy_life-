// إذا المستخدم محفوظ بالفعل، نبدأ مباشرة
if (localStorage.getItem("user")) {
  window.location.href = "home.html";
}

let mode = 'login';
const nameField = document.getElementById('name');
const nameHint = document.getElementById('name-hint');
const nameGreeting = document.getElementById('name-greeting');
const errorContainer = document.getElementById('error');
const box = document.querySelector('.login-box');

function setMode(newMode) {
  mode = newMode;
  const toggleText = document.getElementById('toggleText');
  const submitBtn = document.getElementById('submitBtn');

  if (mode === 'register') {
    nameField.style.display = 'block';
    nameField.removeAttribute('aria-hidden');
    nameHint.style.display = 'block';
    nameHint.innerText = 'Just your first name is enough 😊';
    submitBtn.innerText = 'Register';
    toggleText.innerHTML = 'Already have an account? <a href="#" onclick="toggleMode(event)">Login</a>';
  } else {
    nameField.style.display = 'none';
    nameField.setAttribute('aria-hidden', 'true');
    nameHint.style.display = 'none';
    submitBtn.innerText = 'Login';
    toggleText.innerHTML = 'Don\'t have an account? <a href="#" onclick="toggleMode(event)">Sign up</a>';
  }
}

function showError(msg) {
  errorContainer.innerText = msg;
  errorContainer.style.visibility = 'visible';
  box.classList.add('shake');
  setTimeout(() => box.classList.remove('shake'), 300);
}

function clearError() {
  errorContainer.style.visibility = 'hidden';
  errorContainer.innerText = '';
}

function login() {
  clearError();

  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value;
  const userName = nameField.value.trim();

  if (!email || !password || (mode === 'register' && !userName)) {
    showError('Please fill in all required fields 🔥');
    return;
  }

  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!validEmail.test(email)) {
    showError('Please enter a valid email address 📧');
    return;
  }

  if (password.length < 6) {
    showError('Password must be at least 6 characters 🔐');
    return;
  }

  const accounts = JSON.parse(localStorage.getItem('accounts') || '[]');

  if (mode === 'register') {
    if (accounts.some(acc => acc.email === email)) {
      showError('This email is already registered, please login.');
      return;
    }

    const newUser = { email, password, name: userName };
    accounts.push(newUser);
    localStorage.setItem('accounts', JSON.stringify(accounts));
    localStorage.setItem('user', JSON.stringify({ email, name: userName }));
    window.location.href = 'home.html';
  } else {
    const matched = accounts.find(acc => acc.email === email && acc.password === password);
    if (!matched) {
      showError('Email or password incorrect ❌');
      return;
    }

    localStorage.setItem('user', JSON.stringify({ email: matched.email, name: matched.name }));
    window.location.href = 'home.html';
  }
}

function toggleMode(e) {
  e.preventDefault();
  setMode(mode === 'login' ? 'register' : 'login');
}

// Default state
setMode('login');

// message rotation
const messages = [
  'Welcome to Healthy Life 👋',
  'Eat Healthy, Stay Happy! 🥗',
  'Your Health is Your Wealth 💪',
  'Ready to explore health tips? 🌟',
  'Start your journey now! 🚀'
];
let i = 0;
setInterval(() => {
  document.getElementById('welcome-msg').innerText = messages[i];
  i = (i + 1) % messages.length;
}, 3000);

// input handlers
['email', 'password', 'name'].forEach(id => {
  const el = document.getElementById(id);
  el.addEventListener('input', () => {
    clearError();
    if (id === 'name') {
      nameGreeting.innerText = el.value.trim() ? `Hello, ${el.value.trim()}!` : '';
    }
  });
});

// add footer line
const footer = document.createElement('p');
footer.id = 'login-footer';
footer.innerText = 'Healthy Life © 2026 - Stay Active, Stay Healthy';
document.querySelector('.login-box').appendChild(footer);
