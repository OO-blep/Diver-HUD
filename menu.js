// 이 파일이 없어도 모든 글을 읽고 줄을 고를 수 있다(그때는 CSS의 :target이 고른 줄을 정한다).
// 여기서는 셋만 한다: 지금 읽는 분류를 노랗게, 줄을 고를 때 화면이 튀지 않게, 위아래 키로 옮기기.
const root = document.documentElement, links = [...document.querySelectorAll('nav a')], parts = links.map(a => document.querySelector(a.hash));
root.classList.add('js');

let held = -1;                                // 눌러서 온 분류. 맨 아래의 짧은 장은 창 위까지 못 올라와도 그 장이 지금 것이다
const mark = () => {
  let now = held;
  if (now < 0) now = Math.max(0, parts.findLastIndex(p => p.getBoundingClientRect().top <= innerHeight / 3));
  if (held < 0 && scrollY > 0 && scrollY + innerHeight >= root.scrollHeight - 2) now = parts.length - 1;
  links.forEach((a, i) => { a.classList.toggle('on', i === now); i === now ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); });
};
const go = () => { held = links.findIndex(a => a.hash === location.hash); mark(); };
for (const e of ['wheel', 'touchmove', 'pointerdown', 'keydown']) addEventListener(e, () => { held = -1; mark(); }, { passive: true, capture: true });
addEventListener('scroll', mark, { passive: true });
addEventListener('resize', mark);
addEventListener('hashchange', go);
go();

const rows = [...document.querySelectorAll('.pick > a')];
const choose = a => rows.forEach(b => b.parentElement.classList.toggle('on', a === b));
rows.forEach((a, i) => {
  if (a.parentElement.matches(':target')) choose(a);
  a.addEventListener('click', e => { e.preventDefault(); choose(a); });
  a.addEventListener('focus', () => { if (a.matches(':focus-visible')) choose(a); });
  a.addEventListener('keydown', e => {
    const next = rows[i + ({ ArrowUp: -1, ArrowDown: 1 }[e.key] || NaN)];
    if (next) { e.preventDefault(); next.focus(); }
  });
});
