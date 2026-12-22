(()=>{
 const input=document.querySelector('.finder input'),select=document.querySelector('.finder select'),count=document.querySelector('#resultCount'),more=document.querySelector('#moreStories'),rows=[...document.querySelectorAll('.story')];
 const url=new URL(location.href);
 let limit=10;
 if(input){input.value=url.searchParams.get('q')||'';select.value=url.searchParams.get('topic')||''}
 function render(){
 const query=(input?.value||'').trim().toLowerCase().split(/\s+/),key=select?.value;
 let total=0;
 for(const row of rows){
 const haystack=(row.textContent+' '+row.dataset.search).toLowerCase();
 const match=(!key||row.dataset.keys.split(' ').includes(key))&&query.every(q=>haystack.includes(q));
 row.hidden=!match||++total>limit;
 }
 more.hidden=total<=limit;
 if(count)count.textContent=total?(total>limit?'Showing '+limit+' of ':'')+total+(total===1?' story':' stories'):'No stories found. Try another search or interest.';
 }
 function refresh(){limit=10;for(const [k,v] of [['q',input.value],['topic',select.value]])v?url.searchParams.set(k,v):url.searchParams.delete(k);history.replaceState(null,'',url);render()}
 input?.addEventListener('input',refresh);select?.addEventListener('change',refresh);
 more.onclick=()=>{const seen=rows.filter(r=>!r.hidden);limit+=10;render();rows.find(r=>!r.hidden&&!seen.includes(r))?.focus()};
 render();
})();
