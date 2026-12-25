// F7 값의 줄을 고르면 옆 그림이 바뀐다. 이 파일이 없어도 모든 글과 첫 그림은 보인다.
const rows = [...document.querySelectorAll('.pick > a')];
const choose = a => rows.forEach(b => b.parentElement.classList.toggle('on', a === b));
rows.forEach((a, i) => {
  a.addEventListener('click', e => { e.preventDefault(); choose(a); });
  a.addEventListener('mouseenter', () => choose(a));
  a.addEventListener('focus', () => choose(a));
  a.addEventListener('keydown', e => {
    const next = rows[i + ({ ArrowUp: -1, ArrowDown: 1 }[e.key] || NaN)];
    if (next) { e.preventDefault(); next.focus(); }
  });
});
