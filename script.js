document.addEventListener('DOMContentLoaded', () => {

  // Reveal categories on scroll
  function revealCategories() {
    document.querySelectorAll('.anim-cat').forEach(cat => {
      const rect = cat.getBoundingClientRect();
      if (rect.top < window.innerHeight - 50) {
        cat.classList.add('show');
      }
    });
  }
  window.addEventListener('scroll', revealCategories);
  revealCategories();

  // Category filter functionality with animation and "show" class
  const logos = document.querySelectorAll('.logo-item');
  const types = document.querySelectorAll('input[name="type"]');
  const categoryContainer = document.querySelector('.category-logos');
  let filterType = 'all';

  function updateFilter() {
    categoryContainer.classList.add('filtering');
    setTimeout(() => {
      logos.forEach(li => {
        const t = li.dataset.type;
        const isMatch = filterType === 'all' || t === filterType || t === 'all';
        li.classList.toggle('active', isMatch);
        li.classList.toggle('show', isMatch); // Add or remove .show class
      });
      categoryContainer.classList.remove('filtering');
    }, 200);
  }

  types.forEach(radio => radio.addEventListener('change', () => {
    filterType = document.querySelector('input[name="type"]:checked').value;
    updateFilter();
  }));

  updateFilter(); // Initial load

  // Search functionality
  document.getElementById('search').addEventListener('keypress', e => {
    if (e.key === 'Enter') {
      const q = e.target.value.trim();
      alert(q ? `Searching for: ${q}` : 'Please enter a search term.');
    }
  });

  // Review submission
  document.getElementById('review-form').addEventListener('submit', e => {
    e.preventDefault();
    const msg = document.getElementById('review-input').value.trim();
    const nm = document.getElementById('reviewer-name').value.trim();
    if (msg && nm) {
      const div = document.createElement('div');
      div.className = 'testimonial-card';
      div.innerHTML = `<p>"${msg}"</p><h4>– ${nm}</h4>`;
      document.querySelector('.testimonial-container').prepend(div);
      e.target.reset();
    }
  });

  // Auth Functionality
  window.toggleModal = function(id, show = true) {
    document.getElementById(id).style.display = show ? 'block' : 'none';
  };

  const loginBtn = document.getElementById('loginBtn');
  const signupBtn = document.getElementById('signupBtn');
  const userProfile = document.querySelector('.user-profile');
  const profileName = document.getElementById('profile-name');
  const logoutBtn = document.getElementById('logoutBtn');

  loginBtn.addEventListener('click', () => toggleModal('loginModal'));
  signupBtn.addEventListener('click', () => toggleModal('signupModal'));

  document.getElementById('signupForm').addEventListener('submit', e => {
    e.preventDefault();
    const uname = document.getElementById('signupUsername').value.trim();
    alert(`Account created for ${uname}! Now login.`);
    toggleModal('signupModal', false);
  });

  document.getElementById('loginForm').addEventListener('submit', e => {
    e.preventDefault();
    const uname = document.getElementById('loginUsername').value.trim();
    toggleModal('loginModal', false);
    loginBtn.style.display = 'none';
    signupBtn.style.display = 'none';
    userProfile.classList.remove('hidden');
    profileName.textContent = `Hi, ${uname}`;
  });

  logoutBtn.addEventListener('click', () => {
    userProfile.classList.add('hidden');
    loginBtn.style.display = 'inline-block';
    signupBtn.style.display = 'inline-block';
    alert('Logged out!');
  });

});



