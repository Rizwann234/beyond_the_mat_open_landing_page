  const form = document.getElementById('waitlist-form');
  const countEl = document.getElementById('count');
  const formBlock = document.getElementById('form-block');
  const confirmBlock = document.getElementById('confirm-block');
  const submitBtn = document.getElementById('submit-btn');

  async function loadCount() {
    try {
      const result = await window.storage.get('waitlist-count', true);
      countEl.textContent = result ? result.value : '0';
    } catch (e) {
      countEl.textContent = '0';
    }
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    submitBtn.disabled = true;
    submitBtn.textContent = 'Joining...';

    const firstName = document.getElementById('first-name').value.trim();
    const lastName = document.getElementById('last-name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const email = document.getElementById('email').value.trim();

    try {
      let current = 0;
      try {
        const result = await window.storage.get('waitlist-count', true);
        current = result ? parseInt(result.value, 10) : 0;
      } catch (e) { current = 0; }

      const newCount = current + 1;
      await window.storage.set('waitlist-count', String(newCount), true);
      await window.storage.set('entry:' + Date.now(), JSON.stringify({ firstName, lastName, phone, email }), true);

      formBlock.style.display = 'none';
      confirmBlock.classList.add('show');
    } catch (err) {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Join the waitlist';
      alert('Something went wrong. Try again.');
    }
  });

  loadCount();
