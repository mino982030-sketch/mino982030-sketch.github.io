/* آية اليوم: تدوير يومي بين أربع آيات، والنص من بيانات التطبيق نفسها */
(function(){
  var el=document.getElementById('ayah-t'), ref=document.getElementById('ayah-r');
  var data=document.getElementById('ayat-data');
  if(!el||!ref||!data) return;
  var list=JSON.parse(data.textContent);
  var idx=Math.floor(Date.now()/864e5)%list.length;
  el.textContent=list[idx].t;
  ref.innerHTML=list[idx].r;
})();
