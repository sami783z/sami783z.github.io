// Navigation mobile, retour en haut et disponibilité des documents.
const burger = document.querySelector('#nav-burger');
const menu = document.querySelector('#nav-menu');
function closeMenu(){menu.classList.remove('open');burger.classList.remove('active');burger.setAttribute('aria-expanded','false');burger.setAttribute('aria-label','Ouvrir le menu');}
burger.addEventListener('click',()=>{const open=menu.classList.toggle('open');burger.classList.toggle('active',open);burger.setAttribute('aria-expanded',String(open));burger.setAttribute('aria-label',open?'Fermer le menu':'Ouvrir le menu');});
menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
const back=document.querySelector('#back-to-top');const header=document.querySelector('#header');
function scrollState(){back.hidden=window.scrollY<300;header.classList.toggle('scrolled',window.scrollY>10);}
window.addEventListener('scroll',scrollState,{passive:true});scrollState();back.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));
// Les boutons PDF apparaissent dès que les vrais fichiers sont déposés dans documents/.
// Utiliser un serveur local (PHP ou Live Server) pour la vérification des fichiers.
if (location.protocol !== 'file:') {
  document.querySelectorAll('a[data-file]').forEach(async link => {
    try {
      const response = await fetch(link.dataset.file, {method:'HEAD', cache:'no-store'});
      if (response.ok && /pdf|octet-stream/i.test(response.headers.get('content-type') || '')) {
        link.hidden = false;
        link.parentElement.querySelector('.file-note').hidden = true;
      }
    } catch (e) { /* Conserver l'indication de fichier manquant. */ }
  });
}
