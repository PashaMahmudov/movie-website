 const showRegisterBtn = document.getElementById('show-register');
    const showLoginBtn = document.getElementById('show-login');
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    const backToLoginText = document.getElementById('back-to-login-text');

    showRegisterBtn.addEventListener('click', () => {
      loginForm.classList.add('hidden');
      registerForm.classList.remove('hidden');
      backToLoginText.classList.remove('hidden');
      showRegisterBtn.parentElement.classList.add('hidden');
    });

    showLoginBtn.addEventListener('click', () => {
      loginForm.classList.remove('hidden');
      registerForm.classList.add('hidden');
      backToLoginText.classList.add('hidden');
      showRegisterBtn.parentElement.classList.remove('hidden');
    });

    // Optional: add submit handlers
    loginForm.addEventListener('submit', e => {
      e.preventDefault();
      alert('Logged in!');
    });

    registerForm.addEventListener('submit', e => {
      e.preventDefault();
      alert('Registered!');
    });