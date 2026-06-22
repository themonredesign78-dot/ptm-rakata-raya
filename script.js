
function toggleMenu(){document.getElementById('menu').classList.toggle('show');}
window.addEventListener('scroll',()=>{
document.getElementById('header').style.background=window.scrollY>50?'#0b1220':'rgba(11,18,32,.85)';
});
