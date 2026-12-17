const cards = [...document.querySelectorAll('.gallery figure')];
const buttons = document.querySelectorAll('.controls button');
const mobile = matchMedia('(max-width:760px)');
let current = 0;
function show(page) {
  const size = mobile.matches ? 1 : 3;
  const pages = Math.ceil(cards.length / size);
  current = (page + pages) % pages;
  cards.forEach((card,i) => card.hidden = Math.floor(i/size) !== current);
  document.querySelector('.controls span').textContent = (current + 1) + ' / ' + pages;
}
buttons[0].onclick = () => show(current-1);
buttons[1].onclick = () => show(current+1);
mobile.addEventListener('change', () => show(0));
show(0);
