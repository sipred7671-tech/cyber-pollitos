/**
 * CYBER POLLITOS - CONTACT FORM VALIDATION AND EMAIL DRAFT (contact.js)
 * Validates consultation requests and opens a draft in the visitor’s email app.
 */

window.CyberPollitos = window.CyberPollitos || {};

window.CyberPollitos.initContact = () => {
  const form = document.getElementById('contact-form');
  const feedbackEl = document.getElementById('contact-feedback');
  const emailLink = document.getElementById('contact-email-link');
  if (!form || !feedbackEl || !emailLink) return;
  const fields = {
    name: form.querySelector('#contact-name'),
    company: form.querySelector('#contact-company'),
    email: form.querySelector('#contact-email'),
    phone: form.querySelector('#contact-phone'),
    message: form.querySelector('#contact-message'),
  };

  if (Object.values(fields).some((input) => !input)) return;

  const validators = {
    name: (val) => (val.trim().length >= 3 ? '' : 'Ingresa tu nombre completo (mínimo 3 caracteres).'),
    company: (val) => (val.trim().length >= 2 ? '' : 'Indica el nombre de tu empresa u organización.'),
    email: (val) =>
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim()) ? '' : 'Ingresa un correo electrónico corporativo válido.',
    phone: (val) =>
      /^\+?[\d\s()-]+$/.test(val.trim()) && /^\d{8,20}$/.test(val.replace(/\D/g, '')) ? '' : 'Ingresa un número telefónico válido (8 a 20 dígitos).',
    message: (val) =>
      val.trim().length >= 15 ? '' : 'Describe brevemente tu proyecto o necesidad (mínimo 15 caracteres).',
  };

  const setFieldError = (input, errorMsg) => {
    const wrapper = input?.closest('.form-field');
    const errorSpan = wrapper?.querySelector('.form-error');
    if (!wrapper || !errorSpan) return;

    wrapper.classList.toggle('has-error', Boolean(errorMsg));
    input.setAttribute('aria-invalid', String(Boolean(errorMsg)));
    errorSpan.textContent = errorMsg;
  };

  Object.entries(fields).forEach(([key, input]) => {
    input.addEventListener('input', () => {
      if (input.closest('.form-field')?.classList.contains('has-error')) {
        setFieldError(input, validators[key](input.value));
      }
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let isValid = true;

    Object.entries(fields).forEach(([key, input]) => {
      const errorMsg = validators[key](input.value);
      setFieldError(input, errorMsg);
      if (errorMsg) isValid = false;
    });

    feedbackEl.className = 'form-feedback';

    if (!isValid) {
      feedbackEl.classList.add('is-error');
      feedbackEl.textContent = 'Corrige los campos señalados antes de preparar el correo.';
      form.querySelector('[aria-invalid="true"]')?.focus();
      return;
    }

    const subject = encodeURIComponent('Solicitud de consultoría | Cyber Pollitos');
    const body = encodeURIComponent([
      `Nombre: ${fields.name.value.trim()}`,
      `Organización: ${fields.company.value.trim()}`,
      `Correo: ${fields.email.value.trim()}`,
      `Teléfono: ${fields.phone.value.trim()}`,
      '',
      fields.message.value.trim(),
    ].join('\r\n'));

    feedbackEl.classList.add('is-success');
    feedbackEl.textContent = 'Revisa el borrador en tu aplicación de correo y envíalo desde allí. Si la aplicación no se abre, usa el correo de contacto.';
    window.location.href = `${emailLink.href}?subject=${subject}&body=${body}`;
  });

  form.hidden = false;
};
