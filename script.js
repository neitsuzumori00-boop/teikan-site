const isPublicSite = location.hostname === 'neitsuzumori00-boop.github.io';
const publicGardens = new Set(['shousei', 'suiei']);
const gardenPages = {
  "shousei": "shosei",
  "hakuei": "garden-white",
  "hiki": "garden-red",
  "suiei": "garden-green",
  "tasogare": "garden-dusk",
  "yuuran": "garden-indigo"
};
const worlds = {
  shousei:{name:'宵星',latin:'SHOSEI',num:'01',theme:'預ける',description:'人々の記憶が星となって輝く箱庭。星の図書館では、いつかまた触れたい記憶を星にして預けることができる。',keywords:['記憶','預ける','図書館'],note:'星の図書館で、記憶を預ける。',color:'#89dce6',logo:'shosei-symbol-color.webp'},
  hakuei:{name:'白詠',latin:'HAKUEI',num:'03',theme:'祈る',description:'願いを抱えて女神へ祈り、その願いに伴う代償を示される箱庭。',keywords:['祈り','代償','女神'],note:'願いの重さを、女神の天秤が量る。',color:'#d7ddff',logo:'hakuei-symbol-color.webp'},
  hiki:{name:'緋契',latin:'HIKEI',num:'04',theme:'誓う',description:'旅人が行き交い、古い品々が新たな持ち主を待つ箱庭。',keywords:['誓い','骨董品','街道'],note:'品物と誓いを交わし、旅へ。',color:'#ff6f91',logo:'hiki-symbol-color.webp'},
  suiei:{name:'翠影',latin:'SUIEI',num:'02',theme:'可能性を纏う',description:'人の内に秘められた可能性を、風が色にして運ぶ箱庭。風の色を纏い、忘れていた夢や好きだったものに再び触れることができる。',keywords:['可能性','風','鏡'],note:'風の色を纏い、あの頃の自分に出会う。',color:'#64d6a7',logo:'suiei-symbol-color.webp'},
  tasogare:{name:'黄昏',latin:'TASOGARE',num:'05',theme:'見送る',description:'残された者が、大切な人との最後のひと時を過ごし、別れを受け止める箱庭。',keywords:['別れ','見送る','心残り'],note:'残された者が、別れの支度をする。',color:'#ffc16f',logo:'tasogare-symbol-color.webp'},
  yuuran:{name:'幽藍',latin:'YURAN',num:'06',theme:'旅立つ',description:'二度と戻れない旅立ちを迎える者が、大切な人や場所と向き合う箱庭。',keywords:['旅立ち','別れ','蝋燭'],note:'これまで自分がいた世界に別れを告げ、その先へ向かう。',color:'#6c83ff',logo:'yuuran-symbol-color.webp'}
};

const panel=document.querySelector('#world-panel');
const tabs=[...document.querySelectorAll('[data-world]')];
for (const tab of tabs) {
  const published = publicGardens.has(tab.dataset.world);
  const status = tab.querySelector('[data-garden-status]');
  status.textContent = published ? '公開中' : '準備中';
  status.classList.toggle('is-published', published);
}
function selectWorld(key,focus=false){
  const w=worlds[key]; if(!w||!panel)return;
  tabs.forEach(t=>t.setAttribute('aria-selected',String(t.dataset.world===key)));
  panel.style.setProperty('--world-color',w.color);
  panel.className=`world-panel ${key}`;
  panel.setAttribute('aria-labelledby',`tab-${key}`);
  const logo = panel.querySelector('.world-symbol img');
  const logoPath = 'assets/' + w.logo;
  if (logo.getAttribute('src') !== logoPath) logo.src = logoPath;
  panel.querySelector('.world-number').textContent=`HAKONIWA ${w.num}`;
  panel.querySelector('[data-world-theme]').textContent=w.theme;
  panel.querySelector('[data-world-name]').innerHTML=`${w.name} <small>${w.latin}</small>`;
  panel.querySelector('[data-world-description]').textContent=w.description;
  panel.querySelector('[data-world-keywords]').innerHTML=w.keywords.map(k=>`<span>${k}</span>`).join('');
  panel.querySelector('[data-world-note]').textContent=w.note;
  const currentAction = panel.querySelector('[data-garden-link]');
  if (isPublicSite && !publicGardens.has(key)) {
    const status = document.createElement('span');
    status.setAttribute('data-garden-link', '');
    status.className = 'button button-ghost';
    status.lang = 'en';
    status.textContent = 'Coming soon';
    currentAction.replaceWith(status);
  } else {
    const link = document.createElement('a');
    link.setAttribute('data-garden-link', '');
    link.className = 'button button-primary';
    link.href = gardenPages[key] + '.html';
    link.textContent = w.name + 'を訪れる';
    if (!publicGardens.has(key)) link.textContent = w.name + 'の開発版を見る';
    currentAction.replaceWith(link);
  }
  if(focus)panel.focus({preventScroll:true});
}
tabs.forEach(tab=>{tab.addEventListener('click',()=>selectWorld(tab.dataset.world));tab.addEventListener('keydown',e=>{const i=tabs.indexOf(tab);if(e.key==='ArrowDown'||e.key==='ArrowRight'){e.preventDefault();tabs[(i+1)%tabs.length].focus()}if(e.key==='ArrowUp'||e.key==='ArrowLeft'){e.preventDefault();tabs[(i-1+tabs.length)%tabs.length].focus()}if(e.key==='Enter'||e.key===' '){e.preventDefault();selectWorld(tab.dataset.world,true)}})});

const menu=document.querySelector('[data-menu]');const nav=document.querySelector('[data-nav]');
menu?.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')==='true';menu.setAttribute('aria-expanded',String(!open));nav.classList.toggle('open',!open)});
nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu?.setAttribute('aria-expanded','false')}));
const header=document.querySelector('[data-header]');addEventListener('scroll',()=>header?.classList.toggle('scrolled',scrollY>40),{passive:true});

const encounters = document.querySelector('[data-encounters]');
if (encounters) {
  const people = Array.from(encounters.children);
  const selection = [];
  while (people.length && selection.length < 4) {
    const index = Math.floor(Math.random() * people.length);
    selection.push(people.splice(index, 1)[0]);
  }
  encounters.replaceChildren(...selection);
}

const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(reduced){document.querySelectorAll('.reveal').forEach(el=>el.classList.add('visible'))}else{
  const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.12});
  document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
}
selectWorld('shousei');

const placeExplorer = document.querySelector('[data-place-explorer]');
if (placeExplorer) {
  const placeTabs = [...placeExplorer.querySelectorAll('[role="tab"]')];
  function selectPlace(tab) {
    for (const item of placeTabs) {
      const selected = item === tab;
      item.setAttribute('aria-selected', String(selected));
      item.tabIndex = selected ? 0 : -1;
      document.getElementById(item.getAttribute('aria-controls')).hidden = !selected;
    }
  }

  placeTabs.forEach((tab, index) => {
    tab.addEventListener('click', () => selectPlace(tab));
    tab.addEventListener('keydown', event => {
      const offsets = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 };
      let next;
      if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = placeTabs.length - 1;
      else if (Object.hasOwn(offsets, event.key)) {
        next = (index + offsets[event.key] + placeTabs.length) % placeTabs.length;
      } else return;
      event.preventDefault();
      selectPlace(placeTabs[next]);
      placeTabs[next].focus();
    });
  });
}
