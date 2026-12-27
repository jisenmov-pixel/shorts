const CONTACT_EMAIL = 'jisenmov@gmail.com';
if (CONTACT_EMAIL) {
  const all = s => document.querySelectorAll(s);
  all('[data-contact]').forEach(a => { a.href = 'mailto:' + CONTACT_EMAIL; a.removeAttribute('role'); a.removeAttribute('aria-disabled'); });
  all('[data-contact-text]').forEach(a => a.textContent = CONTACT_EMAIL);
  all('[data-contact-on]').forEach(e => e.hidden = false);
  all('[data-contact-note]').forEach(e => e.hidden = true);
}
