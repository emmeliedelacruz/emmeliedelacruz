document.addEventListener('click',function(e){
  var t=e.target.closest('.clickable-element');
  if(!t||!/^\s*copy/i.test(t.textContent))return;
  var g=t.parentElement,txt='';
  for(var i=0;i<4&&g&&!txt;i++){var ps=[].slice.call(g.querySelectorAll('div')).filter(function(d){return !d.children.length&&d.textContent.length>80});if(ps.length)txt=ps[0].textContent;g=g.parentElement}
  if(txt&&navigator.clipboard){navigator.clipboard.writeText(txt.trim());var o=t.textContent;t.textContent='Copied';setTimeout(function(){t.textContent=o},1500)}
});
(function(){
  var PLUS="M14 6h4v8h8v4h-8v8h-4v-8H6v-4h8z",MINUS="M6 14h20v4H6z";
  function toggle(row){
    var item=row.parentElement,ans=item.querySelector('[data-faq-ans]');if(!ans)return;
    var open=ans.hasAttribute('hidden');
    if(open)ans.removeAttribute('hidden');else ans.setAttribute('hidden','');
    row.setAttribute('aria-expanded',open?'true':'false');
    var p=row.querySelector('svg path');if(p)p.setAttribute('d',open?MINUS:PLUS);
  }
  document.addEventListener('click',function(e){var r=e.target.closest('[data-faq-row]');if(r)toggle(r)});
  document.addEventListener('keydown',function(e){if((e.key==='Enter'||e.key===' ')&&e.target.matches&&e.target.matches('[data-faq-row]')){e.preventDefault();toggle(e.target)}});
})();
document.addEventListener('click',function(e){var b=e.target.closest('[data-href]');if(b){var h=b.getAttribute('data-href');if(b.hasAttribute('data-newtab')){window.open(h,'_blank','noopener');return}if(/^https?:/.test(h)&&h.indexOf(location.host)<0)window.location.href=h;else window.location.href=h}});

function bitbCopy(btn){
  var txt=btn.getAttribute('data-text')||'';
  if(!txt){var id=btn.getAttribute('data-target'),el=id&&(document.getElementById(id)||document.querySelector('.'+id));if(el)txt=el.textContent}
  if(!txt)return;
  var span=btn.querySelector('span'),old=span?span.textContent:'';
  function ok(){btn.classList.add('done');if(span)span.textContent='Copied';setTimeout(function(){btn.classList.remove('done');if(span)span.textContent=old},1500)}
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt.trim()).then(ok)}
  else{var a=document.createElement('textarea');a.value=txt.trim();document.body.appendChild(a);a.select();try{document.execCommand('copy');ok()}catch(e){}document.body.removeChild(a)}
}
