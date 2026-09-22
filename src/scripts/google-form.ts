/**
 * Shared submit handler for the live Google Forms.
 *
 * Preserves the pre-rebuild behaviour (assets/contactus.js, assets/apply.js):
 * preventDefault -> disable button -> POST FormData with mode:'no-cors' ->
 * redirect. One deliberate change: the old code redirected to the success page
 * even when the request rejected, so a genuine network failure looked like a
 * successful submission. It now shows an error with a mailto: fallback instead.
 */

import { attributionSummary } from './attribution';

function enhance(form: HTMLFormElement) {
  const redirect = form.dataset.redirect || '/thanks';
  const status = form.querySelector<HTMLElement>('[data-form-status]');
  const button = form.querySelector<HTMLButtonElement>('button[type="submit"]');
  const original = button?.innerHTML ?? '';

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const data = new FormData(form);

    // Enquiry type has no name attribute, so it is never posted as its own
    // field. Fold it into the existing subject value instead.
    const enquiry = form.querySelector<HTMLSelectElement>('[data-enquiry-type]');
    const subjectField = form.dataset.subjectField;
    if (enquiry?.value && subjectField) {
      const current = String(data.get(subjectField) || '').trim();
      data.set(subjectField, current ? `[${enquiry.value}] ${current}` : `[${enquiry.value}]`);
    }

    // Append attribution to the message body (see attribution.ts).
    const messageField = form.dataset.messageField;
    if (messageField) {
      const summary = attributionSummary();
      if (summary) data.set(messageField, String(data.get(messageField) || '') + summary);
    }

    if (button) {
      button.disabled = true;
      button.setAttribute('aria-busy', 'true');
      button.innerHTML = 'Sending&hellip;';
    }
    if (status) status.textContent = '';

    fetch(form.action, { method: 'POST', body: data, mode: 'no-cors' })
      .then(() => {
        window.location.href = redirect;
      })
      .catch(() => {
        if (button) {
          button.disabled = false;
          button.removeAttribute('aria-busy');
          button.innerHTML = original;
        }
        if (status) {
          status.innerHTML =
            'Your message could not be sent. Please check your connection and try again, or email us directly at <a class="underline" href="mailto:info@microptor.com">info@microptor.com</a>.';
        }
      });
  });
}

document.querySelectorAll<HTMLFormElement>('form[data-google-form]').forEach(enhance);
