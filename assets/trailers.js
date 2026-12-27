document.addEventListener('click',function(e){
  var a=e.target.closest('a.yt');
  if(!a||e.metaKey||e.ctrlKey||e.shiftKey||location.protocol==='file:')return;
  e.preventDefault();
  var f=document.createElement('iframe');
  f.src='https://www.youtube-nocookie.com/embed/'+a.dataset.yt+'?autoplay=1&rel=0';
  f.title=a.querySelector('img').alt;
  f.allow='autoplay; encrypted-media; picture-in-picture';
  f.allowFullscreen=true;
  f.referrerPolicy='strict-origin-when-cross-origin';
  f.className='yt-frame';
  a.replaceWith(f);
});
