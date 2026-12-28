// 문의 메일 주소는 여기 한 곳. 따옴표 안에 넣으면 네 페이지의 문의·신청 버튼이 모두 살아난다. 비어 있으면 버튼은 눌리지 않고 '문의 메일 준비 중'이 보인다
const CONTACT_EMAIL = 'jisenmov@gmail.com';
if (CONTACT_EMAIL) {
  const all = s => document.querySelectorAll(s);
  all('[data-contact]').forEach(a => { a.href = 'mailto:' + CONTACT_EMAIL; a.removeAttribute('role'); a.removeAttribute('aria-disabled'); });
  all('[data-contact-text]').forEach(a => a.textContent = CONTACT_EMAIL);
  all('[data-contact-on]').forEach(e => e.hidden = false);
  all('[data-contact-note]').forEach(e => e.hidden = true);
}
