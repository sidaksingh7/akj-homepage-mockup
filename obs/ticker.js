// Rotating bottom line, shared by all the AKJ bars. Edit the messages here and every bar changes.
// <b>...</b> is shown in the bar's gold accent colour.
const LINES = [
  'Live Toronto Akhand Keertan Smaagam in loving memory of Maataa Gujar Kaur Jee, Chaar Saahebzaade and Shaheed Soormey <b>(AKJ.Org)</b>',
  'Follow us on Instagram <b>@akjtoronto</b>',
  'Follow us on Twitter <b>@AKJdotOrg</b>',
  'Follow us on Facebook: <b>facebook.com/AkhandKeertanJathaa</b>',
  'Visit <b>www.AKJ.org</b> for recordings, literature, and more',
  'Subscribe to the AKJ.Org YouTube channel: <b>youtube.com/@akjdotorg</b>',
];
const SECONDS = 8;

(() => {
  const p = new URLSearchParams(location.search), el = document.getElementById('msg'), row = el.parentElement;
  const lines = LINES.map(html => ({ html, size: 32 }));
  if (el.dataset.first) lines.unshift({ html: `<b>${el.dataset.first}</b>`, size: 46 });
  el.style.transition = 'opacity .7s ease';

  // Show a line at its full size, or smaller if it is too long for the bar.
  function put(line) {
    if (line.text) el.textContent = line.text; else el.innerHTML = line.html;
    const limit = () => row.getBoundingClientRect().right - parseFloat(getComputedStyle(row).paddingRight) * innerWidth / 1920;
    for (let s = line.size; s > 16; s--) {
      el.style.fontSize = s + 'px';
      if (el.getBoundingClientRect().right <= limit() + 1) break;
    }
  }

  document.fonts.ready.then(() => {
    if (p.get('msg')) return put({ text: p.get('msg'), size: 32 });
    let cur = Math.min(lines.length - 1, Math.max(0, +p.get('show') || 0));
    put(lines[cur]);
    document.fonts.ready.then(() => put(lines[cur]));
    if (p.has('show')) return;
    setInterval(() => {
      el.style.opacity = 0;
      setTimeout(() => { cur = (cur + 1) % lines.length; put(lines[cur]); el.style.opacity = 1; }, 700);
    }, SECONDS * 1000);
  });
})();
