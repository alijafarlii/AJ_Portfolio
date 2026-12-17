const $=s=>document.querySelector(s)
let games=[], view='All games'
const wish=new Set(),cart=new Map()
const price=g=>g[3]||g[2],money=n=>'$'+n.toFixed(2)
function render(){
 const visible=games.filter(g=>{
 if(view==='Cart')return cart.has(g)
 if(view==='Wishlist')return wish.has(g)
 return (view==='All games'||view===g[1]||view==='Offers'&&g[3])&&g[0].toLowerCase().includes($('input').value.trim().toLowerCase())
 })
 const sort=$('select').selectedIndex
 if(sort)visible.sort((a,b)=>(price(a)-price(b))*(sort===1?1:-1))
 document.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.view===view))
 $('[data-view=Wishlist]').textContent='♡ Wishlist '+wish.size
 $('[data-view=Cart]').textContent='Cart '+[...cart.values()].reduce((s,n)=>s+n,0)
 $('#heading').textContent=view+' ('+visible.length+')'
 $('main').innerHTML=visible.map(g=>{
 const [name,platform,base,offer,color,mark]=g
 return `<article data-id="${games.indexOf(g)}"><figure aria-hidden=true style="background:linear-gradient(145deg,${color},#080b19)">${mark}</figure>
 <small>${platform}</small><h3>${name}</h3><p>${offer?'<del>'+money(base)+'</del> ':''}${money(price(g))}</p>
 <div class=row><button data-act="save" aria-label="Save ${name}" aria-pressed="${wish.has(g)}">${wish.has(g)?'♥':'♡'}</button>
 ${view==='Cart'?'<button data-act="less" aria-label="Decrease quantity">−</button>'+cart.get(g):''}
 <button class=blue data-act="add">${view==='Cart'?'+':cart.has(g)?'Add again ('+cart.get(g)+')':'Add to cart'}</button></div></article>`
 }).join('')||'<p>No games here. Choose All games to browse.</p>'
 $('#summary').innerHTML=view==='Cart'&&cart.size?'Total '+money([...cart].reduce((s,[g,n])=>s+n*price(g),0))+' <button data-act="order">Place test order</button>':''
}
document.onclick=e=>{
 const {view:v,act}=e.target.dataset
 if(v){view=v;$('input').value='';$('#browse').scrollIntoView()}
 else if(act==='order'){cart.clear();render();$('#summary').textContent='Test order complete. No payment taken.';return}
 else if(act){
 const g=games[e.target.closest('article').dataset.id]
 if(act==='save')wish.has(g)?wish.delete(g):wish.add(g)
 else if(act==='add')cart.set(g,(cart.get(g)||0)+1)
 else cart.get(g)>1?cart.set(g,cart.get(g)-1):cart.delete(g)
 }else return
 render()
}
$('input').oninput=()=>{if(['Wishlist','Cart'].includes(view))view='All games';render()}
$('select').onchange=render
fetch('catalog.json').then(r=>r.json()).then(data=>{games=data;render()}).catch(()=>$('#heading').textContent='Catalog unavailable. Refresh to retry.')
