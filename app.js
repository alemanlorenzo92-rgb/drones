(() => {
  const menuToggle = document.getElementById('menuToggle');
  const mainNav = document.getElementById('mainNav');
  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
      const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!expanded));
      mainNav.classList.toggle('open', !expanded);
    });
    mainNav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
      mainNav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    }));
  }
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -25px 0px' });
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('visible'));
  }
  const modelInterest = document.getElementById('modelInterest');
  document.querySelectorAll('[data-model]').forEach((button) => {
    button.addEventListener('click', () => {
      if (modelInterest) modelInterest.value = button.dataset.model;
      document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' });
      window.setTimeout(() => document.querySelector('[name="nombre"]')?.focus({ preventScroll: true }), 700);
    });
  });
  const form = document.getElementById('leadForm');
  if (!form) return;
  const steps = [...form.querySelectorAll('.form-step')];
  const nextButton = document.getElementById('nextButton');
  const backButton = document.getElementById('backButton');
  const progress = document.getElementById('formProgress');
  const indicator = document.getElementById('stepIndicator');
  const formSuccess = document.getElementById('formSuccess');
  const resetForm = document.getElementById('resetForm');
  let step = 1;
  const renderStep = () => {
    steps.forEach((node) => node.classList.toggle('active', Number(node.dataset.step) === step));
    progress.style.width = (step / steps.length * 100) + '%';
    indicator.innerHTML = String(step).padStart(2, '0') + ' <i>/ 03</i>';
    backButton.disabled = step === 1;
    nextButton.innerHTML = step === steps.length ? 'Finalizar consulta <span>↗</span>' : 'Continuar <span>→</span>';
  };
  const validateCurrentStep = () => {
    const current = steps[step - 1];
    const required = current.querySelectorAll('[required]');
    for (const field of required) {
      if (field.type === 'radio') continue;
      if (!field.checkValidity()) {
        field.reportValidity();
        field.focus();
        return false;
      }
    }
    if (step === 3 && !current.querySelector('input[name="objetivo"]:checked')) {
      window.alert('Elegí el objetivo principal de tu consulta para continuar.');
      return false;
    }
    return true;
  };
  nextButton.addEventListener('click', () => {
    if (!validateCurrentStep()) return;
    if (step < steps.length) {
      step += 1;
      renderStep();
    } else {
      form.hidden = true;
      document.querySelector('.form-heading').hidden = true;
      document.querySelector('.form-progress').hidden = true;
      formSuccess.hidden = false;
    }
  });
  backButton.addEventListener('click', () => {
    if (step > 1) {
      step -= 1;
      renderStep();
    }
  });
  resetForm?.addEventListener('click', () => {
    form.reset();
    step = 1;
    renderStep();
    form.hidden = false;
    document.querySelector('.form-heading').hidden = false;
    document.querySelector('.form-progress').hidden = false;
    formSuccess.hidden = true;
  });
  document.getElementById('year').textContent = new Date().getFullYear();
  renderStep();
})();