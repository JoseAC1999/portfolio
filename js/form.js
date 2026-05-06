(function () {
  const form = document.getElementById('contact-form');
  if (!form) return;

  function validateField(control, input) {
    const errorEl = control.querySelector('.contact__error');
    let msg = '';

    if (input.type === 'email') {
      if (!input.value.trim()) {
        msg = 'Este campo es obligatorio';
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim())) {
        msg = 'Introduce un email válido';
      }
    } else if (input.tagName === 'TEXTAREA') {
      if (!input.value.trim()) msg = 'Este campo es obligatorio';
    } else {
      if (!input.value.trim()) msg = 'Este campo es obligatorio';
    }

    if (msg) {
      control.classList.add('has-error');
      errorEl.textContent = msg;
      return false;
    }

    control.classList.remove('has-error');
    errorEl.textContent = '';
    return true;
  }

  form.querySelectorAll('.contact__control').forEach(function (control) {
    const input = control.querySelector('input, textarea');
    if (!input) return;
    input.addEventListener('blur', function () {
      validateField(control, input);
    });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    let valid = true;
    form.querySelectorAll('.contact__control').forEach(function (control) {
      const input = control.querySelector('input, textarea');
      if (input && !validateField(control, input)) valid = false;
    });
    if (valid) {
      form.reset();
      form.querySelectorAll('.contact__control').forEach(function (c) {
        c.classList.remove('has-error');
      });
    }
  });
})();
