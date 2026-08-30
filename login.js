// --- Elements ---
const signInForm = document.getElementById('signInForm');
const signUpForm = document.getElementById('signUpForm');
const forgotPasswordForm = document.getElementById('forgotPasswordForm');
const resetPasswordForm = document.getElementById('resetPasswordForm');

const toSignUpLink = document.getElementById('toSignUp');
const toSignInLinks = document.querySelectorAll('.toSignIn');
const toForgotPasswordLink = document.getElementById('toForgotPassword');

const loginFormElement = document.getElementById('loginFormElement');
const emailInput = document.getElementById('signin-email');
const passwordInput = document.getElementById('signin-password');
const errorMessage = document.getElementById('login-error');

// --- View Switching Helper ---
function showView(viewToShow) {
  [signInForm, signUpForm, forgotPasswordForm, resetPasswordForm].forEach(view => {
    view.classList.add('hidden');
  });
  viewToShow.classList.remove('hidden');
  if (errorMessage) errorMessage.style.display = 'none';
}

// --- Navigation Listeners ---
toSignUpLink.addEventListener('click', (e) => {
  e.preventDefault();
  showView(signUpForm);
});

toSignInLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    showView(signInForm);
  });
});

toForgotPasswordLink.addEventListener('click', (e) => {
  e.preventDefault();
  showView(forgotPasswordForm);
});

// --- Password Visibility Toggle ---
const togglePasswordButtons = document.querySelectorAll('.toggle-password');

togglePasswordButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const wrapper = button.closest('.password-wrapper');
    const passwordInput = wrapper.querySelector('input');
    const eyeOpen = button.querySelector('.eye-open');
    const eyeOff = button.querySelector('.eye-off');

    if (passwordInput.type === 'password') {
      passwordInput.type = 'text';
      eyeOpen.classList.add('hidden');
      eyeOff.classList.remove('hidden');
    } else {
      passwordInput.type = 'password';
      eyeOpen.classList.remove('hidden');
      eyeOff.classList.add('hidden');
    }
  });
});

// --- JSON Authentication Logic ---
loginFormElement.addEventListener('submit', async (e) => {
  e.preventDefault();

  const enteredEmail = emailInput.value.trim();
  const enteredPassword = passwordInput.value;

  try {
    const response = await fetch('login.json');
    if (!response.ok) {
      throw new Error('Failed to load login.json');
    }

    const users = await response.json();
    const matchedUser = users.find(
      (user) => user.email === enteredEmail && user.password === enteredPassword
    );

    if (matchedUser) {
      errorMessage.style.display = 'none';
      alert(`Welcome back, ${matchedUser.name}! Login successful.`);
      loginFormElement.reset();
    } else {
      showError('Invalid email or password.');
    }
  } catch (err) {
    console.error(err);
    showError('Error connecting to user database.');
  }
});

function showError(msg) {
  if (errorMessage) {
    errorMessage.textContent = msg;
    errorMessage.style.display = 'block';
  } else {
    alert(msg);
  }
}

// --- Dummy Form Submissions ---
document.getElementById('forgotFormElement').addEventListener('submit', (e) => {
  e.preventDefault();
  alert('Password reset link sent to your email.');
  showView(resetPasswordForm);
});

document.getElementById('resetFormElement').addEventListener('submit', (e) => {
  e.preventDefault();
  alert('Password updated successfully. Please sign in.');
  showView(signInForm);
});

document.getElementById('registerFormElement').addEventListener('submit', (e) => {
  e.preventDefault();
  alert('Account created successfully! Please sign in.');
  showView(signInForm);
});
