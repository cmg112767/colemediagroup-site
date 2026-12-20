(function(){
  var btn=document.querySelector('.menu-btn'),menu=document.getElementById('menu');
  if(btn&&menu){btn.addEventListener('click',function(){var o=menu.classList.toggle('open');btn.setAttribute('aria-expanded',o)});
    menu.addEventListener('click',function(e){if(e.target.tagName==='A'){menu.classList.remove('open');btn.setAttribute('aria-expanded',false)}})}

  var m=document.getElementById('modal'),f=document.getElementById('modal-f'),t=document.getElementById('modal-t');
  function close(){m.classList.remove('on');f.innerHTML='';document.body.style.overflow=''}
  document.getElementById('modal-x').addEventListener('click',close);
  m.addEventListener('click',function(e){if(e.target===m)close()});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')close()});

  document.addEventListener('click',function(e){
    var a=e.target.closest('[data-video],[data-vimeo],[data-link]');if(!a)return;
    if(a.dataset.link){a.href=a.dataset.link;a.target='_blank';a.rel='noopener';return}
    e.preventDefault();
    t.textContent=a.dataset.title||'';
    if(a.dataset.vimeo){f.innerHTML='<iframe src="https://player.vimeo.com/video/'+a.dataset.vimeo+'?autoplay=1" allow="autoplay; fullscreen" allowfullscreen title="'+(a.dataset.title||'Video')+'"></iframe>'}
    else{var v=document.createElement('video');v.src=a.dataset.video;v.controls=true;v.autoplay=true;v.playsInline=true;f.innerHTML='';f.appendChild(v)}
    m.classList.add('on');document.body.style.overflow='hidden';
  });

  // pause the hero background video for people who prefer less motion or on small screens
  var bg=document.querySelector('.hero-bg video');
  if(bg&&(matchMedia('(prefers-reduced-motion: reduce)').matches||innerWidth<760)){bg.removeAttribute('autoplay');bg.pause()}
})();
