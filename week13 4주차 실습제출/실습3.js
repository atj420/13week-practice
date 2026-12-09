document.body.innerHTML = `
  <style>
    .tab.is-active { font-weight: 700; color: #4338ca; }
    [hidden] { display: none !important; }
  </style>
  <button class="tab is-active" data-tab="a">소개</button>
  <button class="tab" data-tab="b">활동</button>
  <button class="tab" data-tab="c">연락</button>
  <section class="panel" data-panel="a"><p>소개 내용</p><p>안녕하세요 안태준입니다</p></section>
  <section class="panel" data-panel="b" hidden><p>활동 내용</p><p>웹프로그래밍</p></section>
  <section class="panel" data-panel="c" hidden><p>연락 내용</p><p>GitHub: atj420</p></section>
`;

const tabs = document.querySelectorAll('.tab');
const panels = document.querySelectorAll('.panel');

tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    const key = tab.dataset.tab;
    tabs.forEach((t) => t.classList.toggle('is-active', t === tab));
    panels.forEach((p) => { p.hidden = p.dataset.panel !== key; });
  });
});
