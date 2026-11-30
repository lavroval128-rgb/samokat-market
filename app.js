'use strict';

const icons = {
  bag:'<path d="M5 8h14l1 12H4L5 8Z"/><path d="M8.5 9V6a3.5 3.5 0 0 1 7 0v3"/>',
  pin:'<path d="M20 10c0 5.6-8 11.4-8 11.4S4 15.6 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/>',
  chevron:'<path d="m6 9 6 6 6-6"/>',back:'<path d="m14.5 5-7 7 7 7"/>',
  clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5.5l3.5 2"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
  search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4.5 4.5"/>',
  sliders:'<path d="M3 7h4m4 0h10M3 17h10m4 0h4"/><circle cx="9" cy="7" r="2"/><circle cx="15" cy="17" r="2"/>',
  sort:'<path d="M5 6h15M5 12h10M5 18h5"/>',grid:'<rect x="3" y="3" width="7" height="7" rx="1.4"/><rect x="14" y="3" width="7" height="7" rx="1.4"/><rect x="3" y="14" width="7" height="7" rx="1.4"/><rect x="14" y="14" width="7" height="7" rx="1.4"/>',
  apple:'<path d="M12 8c-2-5-8-3-8 2.5C4 16 8 21 11 19.5c.7-.4 1.3-.4 2 0 3 1.5 7-3.5 7-9C20 5 14 4 12 8Z"/><path d="M12 8c0-3 1.5-5 4-6"/>',
  milk:'<path d="M8 2h8v4l2 4v11H6V10l2-4V2Z"/><path d="M8 6h8M7 11h10m-7 4h4"/>',
  bread:'<path d="M5 13a4 4 0 0 1-1-7c2-1.5 4-1 6-3 4-2 9 0 10 3 2 1 2.5 5-.5 7v6a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-6Z"/><path d="m9 8 1-2m3 3 2-4"/>',
  dish:'<path d="M3 17h18M5 16a7 7 0 0 1 14 0M10.5 6h3M12 6v2M4 20h16"/>',
  jar:'<path d="M7 3h10v3H7zM7 7l-1 3v9a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2v-9l-1-3"/><path d="M6 12h12v5H6"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',
  check:'<path d="m4.5 12 5 5 10-11"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.6 2.6 0 1 1 4.2 2c-1.2.8-1.7 1.4-1.7 3M12 17h.01"/>'
};
function icon(name) {
  return '<svg class="icon" aria-hidden="true" viewBox="0 0 24 24">'+icons[name]+'</svg>';
}
document.querySelectorAll('[data-symbol]').forEach(node => node.innerHTML=icon(node.dataset.symbol));

const byId = id => document.getElementById(id);
const itemsById = new Map(products.map(p=>[p.id,p]));
const recipesById = new Map(recipes.map(r=>[r.id,r]));
const money = value => new Intl.NumberFormat('ru-RU',{maximumFractionDigits:0}).format(value)+' ₽';
const packageSize = p => p.size+' '+p.unit;
const unitValue = p => p.price * 1000 / p.size;
const unitPrice = p => money(unitValue(p))+'/'+(p.unit==='мл'?'л':'кг');
const key = 'samokat-market-v1';
const reasons = ['Условия доставки','Замена товара','Вопрос об учебном заказе'];
function readState() {
  try {
    const s=JSON.parse(localStorage.getItem(key) || '{}') || {};
    const cart={};
    for (const [id,qty] of Object.entries(s.cart || {})) {
      if (itemsById.has(id) && Number.isInteger(qty) && qty>0) cart[id]=Math.min(99,qty);
    }
    const history=Array.isArray(s.history)?s.history.filter(e=>e && Number.isSafeInteger(e.date) && e.date>0 && e.date<8640000000000000 && ['order','support'].includes(e.type) && (e.type==='order'?Number.isSafeInteger(e.total) && e.total>=0:reasons.includes(e.reason))).slice(0,30):[];
    return {zone:zones.some(z=>z.id===s.zone)?s.zone:zones[0].id,cart,history};
  } catch { return {zone:zones[0].id,cart:{},history:[]}; }
}
let state=readState();
const filters={category:'all',query:'',sort:'default',sugar:false,lactose:false,stock:false};
const filterNames={...dietLabels,stock:'Только в наличии'};
const modal=byId('panel');
const stack=[];
let noticeTimer;
function saveState(){try{localStorage.setItem(key,JSON.stringify(state));}catch{/* Сессия продолжает работать без хранения. */}}
const activeZone = () => zones.find(z=>z.id===state.zone);
const available = id => Boolean(activeZone().time) && !activeZone().absent.includes(id);
const cartLines = () => Object.entries(state.cart).filter(([,n])=>n>0).map(([id,qty])=>({p:itemsById.get(id),qty}));
const subtotal = () => cartLines().reduce((sum,line)=>sum+line.p.price*line.qty,0);
const activeFilters = () => Object.keys(filterNames).filter(id=>filters[id]);
function normalize(value){return value.toLocaleLowerCase('ru').replaceAll('ё','е').trim();}
function counted(n,single,few,many){return n+' '+(n%10===1 && n%100!==11?single:n%10>=2 && n%10<=4 && !(n%100>=12 && n%100<=14)?few:many);}
function flash(text){const el=byId('notice');el.textContent=text;el.classList.add('show');clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>el.classList.remove('show'),1700);}
function button(action,text,className='ghost-btn',extras=''){return '<button class="'+className+'" data-action="'+action+'" '+extras+'>'+text+'</button>';}
function qtyControl(p){
  const qty=state.cart[p.id]||0;
  if(!qty) return button('add',icon('plus'),'add-btn','data-id="'+p.id+'" aria-label="Добавить '+p.name+'" '+(!available(p.id)?'disabled':''));
  return '<div class="stepper">'+button('minus',icon('minus'),'','data-id="'+p.id+'" aria-label="Уменьшить количество товара '+p.name+'"')+'<output aria-label="Количество">'+qty+'</output>'+button('add',icon('plus'),'','data-id="'+p.id+'" aria-label="Увеличить количество товара '+p.name+'" '+(!available(p.id)||qty>=99?'disabled':''))+'</div>';
}
function filteredProducts(){
  const query=normalize(filters.query);
  const list=products.filter(p=>(filters.category==='all'||p.cat===filters.category) &&
    (!query||normalize([p.name,p.brand||'',p.ingredients].join(' ')).includes(query)) &&
    (!filters.stock||available(p.id)) &&
    Object.keys(dietLabels).every(tag=>!filters[tag]||p.tags?.includes(tag)));
  if(filters.sort==='unit')list.sort((a,b)=>Number(a.unit==='мл')-Number(b.unit==='мл')||unitValue(a)-unitValue(b));
  if(filters.sort==='low')list.sort((a,b)=>a.price-b.price);
  if(filters.sort==='high')list.sort((a,b)=>b.price-a.price);
  return list;
}
function renderProducts(){
  const list=filteredProducts();
  byId('result-count').textContent=counted(list.length,'товар','товара','товаров');
  byId('categories').innerHTML=categories.map(c=>button('category',icon(c.icon)+c.name,'pill','data-id="'+c.id+'" aria-pressed="'+(filters.category===c.id)+'"')).join('');
  byId('filter-count').textContent=activeFilters().length||'';
  byId('active-tags').innerHTML=activeFilters().map(id=>button('remove-filter',filterNames[id]+' ×','active-tag','data-id="'+id+'" aria-label="Снять фильтр '+filterNames[id]+'"')).join('');
  const sample=list.map(p=>'<article class="product-card">'+
    button('product','<img src="assets/'+p.id+'.webp" alt="" loading="lazy" width="362" height="362">'+(!available(p.id)?'<span class="unavailable">Недоступно</span>':''),'product-cover','data-id="'+p.id+'" aria-label="Открыть товар '+p.name+'"')+
    '<div class="product-info"><div class="price-line"><strong class="item-price">'+money(p.price)+'</strong>'+qtyControl(p)+'</div>'+
    button('product',p.name,'product-title','data-id="'+p.id+'"')+'<div class="unit-line">'+packageSize(p)+' · '+unitPrice(p)+'</div></div></article>').join('');
  const empty='<div class="empty"><strong>Товары не найдены</strong><p>Измените запрос или снимите фильтры.</p>'+button('reset','Сбросить поиск и фильтры')+'</div>';
  byId('products').innerHTML=(filters.sort==='unit' && list.length?'<p class="small-note" style="grid-column:1/-1">Сначала товары с ценой за килограмм, затем за литр. В каждой группе цена растёт.</p>':'')+(sample||empty);
}
function renderHome(){
  const z=activeZone();
  byId('address-short').textContent=z.address;
  byId('delivery-facts').innerHTML=z.time?'<span>'+z.time+'</span><span>Доставка '+money(z.fee)+'</span><span>Заказ от '+money(z.minimum)+'</span>':'<span class="bad">Вне зоны доставки</span>';
  byId('basket-count').textContent=Object.values(state.cart).reduce((n,q)=>n+q,0);
  renderProducts();
}
byId('recipe-list').innerHTML=recipes.map(r=>button('recipe','<img src="assets/'+r.image+'.webp" loading="lazy" alt="" width="600" height="330"><strong>'+r.title+'</strong><small>'+r.time+' · '+r.portions+'</small>','recipe-card','data-id="'+r.id+'"')).join('');
function current(){return stack[stack.length-1];}
function navigate(type,extra={}){
  if(current())current().scroll=modal.scrollTop;
  stack.push({type,scroll:0,...extra});
  renderPanel();
  if(!modal.open){modal.showModal();document.body.classList.add('has-dialog');}
  focusTitle();
}
function focusTitle(){byId('dialog-title')?.focus({preventScroll:true});modal.scrollTop=current()?.scroll||0;}
function closePanel(){if(modal.open)modal.close();}
function back(){if(stack.length<2){closePanel();return;}stack.pop();renderPanel();focusTitle();}
modal.addEventListener('close',()=>{stack.length=0;document.body.classList.remove('has-dialog');});
modal.addEventListener('click',e=>{
  if(e.target!==modal)return;
  const rect=modal.getBoundingClientRect();
  if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)closePanel();
});
const title = name => '<h2 id="dialog-title" tabindex="-1">'+name+'</h2>';
const helpFoot = () => '<div class="help-foot">'+button('help',icon('help')+'Помощь','dialog-help')+'</div>';
function addressView(){
  return title('Адрес доставки')+'<p class="dialog-intro">Выберите учебный адрес. Условия и остатки зависят от района.</p>'+zones.map(z=>
    button('choose-zone','<span><strong>'+z.address+'</strong><small>'+z.district+'</small><small>'+(z.time?z.time+' · Доставка '+money(z.fee)+' · Заказ от '+money(z.minimum):'За пределами зоны доставки')+'</small></span>'+(z.id===state.zone?icon('check'):''),'zone-row','data-id="'+z.id+'" aria-pressed="'+(z.id===state.zone)+'"')).join('');
}
function filtersView(){
  return title('Фильтры')+'<p class="dialog-intro">Отметки о составе можно проверить по ссылке производителя в карточке товара.</p>'+Object.entries(filterNames).map(([id,label])=>'<label class="check-row"><span>'+label+'</span><input type="checkbox" data-filter="'+id+'" '+(filters[id]?'checked':'')+'></label>').join('')+
    button('close','Показать товары ('+filteredProducts().length+')','primary-btn wide');
}
function productView(p){
  return '<img class="panel-cover detail-cover" src="assets/'+p.id+'.webp" alt=""><p class="eyebrow">'+(p.brand||categories.find(c=>c.id===p.cat).name)+'</p>'+title(p.name)+
    '<p class="unit-big">'+packageSize(p)+' · '+unitPrice(p)+'</p><div class="detail-price"><strong class="item-price">'+money(p.price)+'</strong>'+qtyControl(p)+'</div>'+
    '<p class="'+(available(p.id)?'availability':'availability bad')+'">'+(available(p.id)?'В наличии':'Недоступно')+' · '+activeZone().address+'</p><h3>Состав</h3><p>'+p.ingredients+'</p>'+
    (p.tags?'<div class="tag-line">'+p.tags.map(tag=>'<span>'+dietLabels[tag]+'</span>').join('')+'</div>':'')+'<p class="small-note">'+p.note+'</p>'+
    (p.source?'<p style="margin-top:8px"><a class="source" href="'+p.source+'" target="_blank" rel="noopener noreferrer">Карточка производителя</a></p>':'')+
    button('cart','Перейти в корзину','ghost-btn wide');
}
function recipeView(v){
  const r=recipesById.get(v.id);
  if(!v.picks)v.picks=r.items.map(x=>available(x.choices[0])?x.choices[0]:'');
  const selected=v.picks.map(id=>itemsById.get(id));
  const complete=selected.every(p=>p && available(p.id));
  const total=selected.reduce((sum,p)=>sum+(p?p.price:0),0);
  const rows=r.items.map((g,i)=>{
    const primary=itemsById.get(g.choices[0]),p=selected[i];
    const pick=g.choices.length>1?'<select aria-label="'+g.label+' для рецепта" data-pick="'+i+'">'+(!p?'<option value="">Выберите замену</option>':'')+
      g.choices.map(id=>'<option value="'+id+'" '+(p?.id===id?'selected':'')+' '+(!available(id)?'disabled':'')+'>'+itemsById.get(id).name+(!available(id)?' — нет в наличии':'')+'</option>').join('')+'</select>':
      '<p>'+primary.name+'</p>';
    const product=p||primary;
    return '<div class="ingredient-row"><img src="assets/'+product.id+'.webp" alt=""><div class="ingredient-info"><strong>'+g.label+'</strong><small>Для блюда '+g.portion+'</small>'+
      (!available(primary.id)?'<small class="bad">'+primary.name+' — нет в наличии</small>':'')+pick+
      button('product',(p?'Упаковка '+packageSize(p)+' · '+money(p.price):'Открыть карточку продукта'),'text-btn','data-id="'+product.id+'"')+'</div></div>';
  }).join('');
  return '<img class="panel-cover" src="assets/'+r.image+'.webp" alt=""><p class="eyebrow">'+r.time+' · '+r.portions+'</p>'+title(r.title)+'<p class="dialog-intro">'+r.intro+'</p><h3>Что понадобится</h3><p class="small-note">В корзину добавляется по одной полной упаковке каждого выбранного продукта.</p>'+rows+
    (activeZone().time?'':'<p class="message-box">Адрес вне зоны доставки. '+button('address','Выбрать адрес','text-btn')+'</p>')+
    button('add-recipe',complete?'Добавить набор · '+money(total):'Выберите доступные продукты','primary-btn wide',!complete?'disabled':'')+
    '<h3>Как приготовить</h3><ol class="details-steps">'+r.steps.map(s=>'<li>'+s+'</li>').join('')+'</ol>';
}
function deliverySummary(){const z=activeZone();return '<div class="delivery-summary"><strong>'+z.address+'</strong><span>'+(z.time?z.time+' · Доставка '+money(z.fee)+' · Заказ от '+money(z.minimum):'Вне зоны доставки')+'</span><br>'+button('address','Изменить адрес','text-btn')+'</div>';}
function cartIssue(){
  const z=activeZone();if(!cartLines().length)return 'Корзина пуста.';
  if(!z.time)return 'Адрес вне зоны доставки. Выберите другой адрес.';
  if(cartLines().some(line=>!available(line.p.id)))return 'Удалите недоступные позиции или выберите другой адрес.';
  if(subtotal()<z.minimum)return 'До минимальной суммы заказа ещё '+money(z.minimum-subtotal())+'.';
  return '';
}
function totals(){
  const z=activeZone(),sum=subtotal();
  return '<div class="total-row"><span>Товары</span><span>'+money(sum)+'</span></div><div class="total-row"><span>Доставка</span><span>'+(z.time?money(z.fee):'Недоступна')+'</span></div><div class="total-row final"><span>Итого</span><span>'+(z.time?money(sum+z.fee):'—')+'</span></div>';
}
function cartView(){
  const lines=cartLines();if(!lines.length)return title('Корзина')+'<div class="empty"><strong>Здесь пока пусто</strong><p>Выберите продукты в каталоге или добавьте набор из рецепта.</p>'+button('catalog','Открыть каталог','primary-btn')+'</div>';
  const rows=lines.map(({p,qty})=>'<div class="cart-row"><img src="assets/'+p.id+'.webp" alt=""><div class="cart-meta">'+button('product',p.name,'name-button','data-id="'+p.id+'"')+'<small>'+packageSize(p)+' · '+money(p.price)+' за упаковку</small>'+(!available(p.id)?'<small class="bad">Недоступно по этому адресу</small>':'')+'<div class="cart-qty">'+qtyControl(p)+'<strong>'+money(p.price*qty)+'</strong></div></div></div>').join('');
  const issue=cartIssue();
  return title('Корзина')+deliverySummary()+rows+'<div class="group-card">'+totals()+'</div>'+(issue?'<p class="message-box">'+issue+'</p>':'')+button('checkout','Перейти к оформлению','primary-btn wide',issue?'disabled':'')+button('catalog','Продолжить покупки','ghost-btn wide');
}
function checkoutView(){
  const issue=cartIssue();
  return title('Оформление заказа')+'<p class="dialog-intro">Проверьте продукты и условия учебного заказа.</p>'+deliverySummary()+'<h3>Ваши покупки</h3>'+cartLines().map(({p,qty})=>'<div class="total-row"><span>'+p.name+' × '+qty+'</span><span>'+money(p.price*qty)+'</span></div>').join('')+'<div class="group-card">'+totals()+'</div><p class="small-note">Демонстрационный заказ сохраняется в этом браузере. Оплата и выезд курьера не предусмотрены.</p>'+(issue?'<p class="message-box">'+issue+'</p>':'')+button('place','Подтвердить учебный заказ','primary-btn wide',issue?'disabled':'');
}
const dateText = t => new Intl.DateTimeFormat('ru-RU',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}).format(new Date(t));
const eventNumber = e => (e.type==='order'?'З-':'П-')+e.date.toString(36).toUpperCase();
function successView(v){const e=v.event;return '<span class="success-icon">'+icon('check')+'</span>'+title(e.type==='order'?'Учебный заказ оформлен':'Учебное обращение создано')+'<p class="dialog-intro">№ '+eventNumber(e)+' · '+dateText(e.date)+'</p><div class="group-card">'+(e.type==='order'?'Сумма с доставкой <strong>'+money(e.total)+'</strong>.':'Тема обращения — '+e.reason+'.')+'</div><p class="small-note">Запись сохранена на этом устройстве.</p>'+button('history','Посмотреть историю','ghost-btn wide')+button('catalog','Вернуться в каталог','primary-btn wide');}
function helpView(){return title('Помощь')+'<p class="dialog-intro">Ответы для покупателей учебной витрины.</p><div class="faq">'+faq.map(([q,a])=>'<details><summary>'+q+'</summary><p>'+a+'</p></details>').join('')+'</div>'+button('support','Создать учебное обращение','ghost-btn wide')+button('history','История на устройстве','ghost-btn wide');}
function supportView(){return title('Учебное обращение')+'<p class="dialog-intro">Выберите тему для демонстрации работы поддержки. Запись появится в локальной истории.</p><label for="reason">Тема обращения</label><select id="reason" class="select-field">'+reasons.map(r=>'<option>'+r+'</option>').join('')+'</select>'+button('submit-support','Сохранить обращение','primary-btn wide');}
function historyView(){return title('История на устройстве')+'<p class="dialog-intro">Последние 30 учебных заказов и обращений в этом браузере.</p>'+(state.history.length?state.history.map(e=>'<div class="history-row"><div><strong>'+(e.type==='order'?'Заказ':'Обращение')+' № '+eventNumber(e)+'</strong><small>'+dateText(e.date)+'</small></div><span>'+(e.type==='order'?money(e.total):e.reason)+'</span></div>').join(''):'<p class="group-card">Пока нет заказов и обращений.</p>');}
function renderPanel(){
  const v=current();if(!v)return;
  const views={address:addressView,filters:filtersView,product:()=>productView(itemsById.get(v.id)),recipe:()=>recipeView(v),cart:cartView,checkout:checkoutView,help:helpView,support:supportView,history:historyView,success:()=>successView(v)};
  byId('dialog-back').hidden=stack.length<2;
  byId('panel-content').innerHTML=views[v.type]()+(!['help','support','history'].includes(v.type)?helpFoot():'');
}
function refresh(){
  const pos=modal.scrollTop, element=document.activeElement;
  const action=element?.dataset?.action,id=element?.dataset?.id;
  renderHome();if(modal.open){renderPanel();modal.scrollTop=pos;}
  if(action){
    const region=modal.open?modal:document;
    const same=Array.from(region.querySelectorAll('button[data-action]')).find(b=>b.dataset.action===action && b.dataset.id===id && !b.disabled);
    if(same)same.focus({preventScroll:true});
    else if(id && (action==='add'||action==='minus'))region.querySelector('button[data-id="'+id+'"]:not(:disabled)')?.focus({preventScroll:true});
  }
}
function changeQty(id,delta){
  if(!itemsById.has(id) || (delta>0 && !available(id)))return;
  const n=Math.min(99,Math.max(0,(state.cart[id]||0)+delta));if(n)state.cart[id]=n;else delete state.cart[id];
  saveState();refresh();if(!modal.open)flash(n?'В корзине: '+itemsById.get(id).name+' × '+n:'Товар удалён');
}
function chooseZone(id){
  if(!zones.some(z=>z.id===id))return;
  state.zone=id;saveState();
  for(const v of stack.filter(s=>s.type==='recipe' && s.picks))v.picks=v.picks.map(p=>p && available(p)?p:'');
  renderHome();back();
}
function addRecipe(){
  const v=current(),r=recipesById.get(v.id);
  if(!r||!v.picks||!v.picks.every((id,i)=>r.items[i].choices.includes(id)&&available(id)))return;
  const needed={};v.picks.forEach(id=>needed[id]=(needed[id]||0)+1);
  if(Object.entries(needed).some(([id,qty])=>(state.cart[id]||0)+qty>99)){
    const msg=document.createElement('p');msg.className='message-box';msg.setAttribute('role','alert');msg.textContent='В корзине может быть до 99 упаковок одной позиции.';byId('panel-content').querySelector('[data-action="add-recipe"]').replaceWith(msg);return;
  }
  for(const [id,qty] of Object.entries(needed))state.cart[id]=(state.cart[id]||0)+qty;
  saveState();renderHome();navigate('cart');
}
function recordEvent(values){
  const date=Math.max(Date.now(),(state.history[0]?.date||0)+1);
  const event={...values,date};state.history.unshift(event);state.history=state.history.slice(0,30);saveState();renderHome();
  stack.length=0;navigate('success',{event});
}
function resetFilters(){
  Object.assign(filters,{category:'all',query:'',sugar:false,lactose:false,stock:false,sort:'default'});
  byId('search').value='';byId('order').value='default';renderProducts();
}
document.addEventListener('click',e=>{
  const btn=e.target.closest('button[data-action]');if(!btn||btn.disabled)return;
  const {action,id}=btn.dataset;
  switch(action){
    case 'close':closePanel();break;
    case 'back':back();break;
    case 'category':filters.category=id;renderProducts();byId('categories').querySelector('[aria-pressed="true"]').focus({preventScroll:true});break;
    case 'filters':case 'address':case 'cart':case 'help':case 'history':case 'support':navigate(action);break;
    case 'product':case 'recipe':navigate(action,{id});break;
    case 'choose-zone':chooseZone(id);break;
    case 'add':changeQty(id,1);break;
    case 'minus':changeQty(id,-1);break;
    case 'add-recipe':addRecipe();break;
    case 'remove-filter':filters[id]=false;renderProducts();byId('filter-button').focus({preventScroll:true});break;
    case 'reset':resetFilters();byId('search').focus({preventScroll:true});break;
    case 'catalog':closePanel();location.hash='catalog';byId('catalog').scrollIntoView();break;
    case 'checkout':if(!cartIssue())navigate('checkout');break;
    case 'place':if(!cartIssue()){const total=subtotal()+activeZone().fee;state.cart={};recordEvent({type:'order',total});}break;
    case 'submit-support':{const reason=byId('reason').value;if(reasons.includes(reason))recordEvent({type:'support',reason});break;}
  }
});
document.addEventListener('change',e=>{
  const el=e.target;
  if(el.id==='order'){filters.sort=el.value;renderProducts();}
  if(el.dataset.filter){
    filters[el.dataset.filter]=el.checked;renderProducts();
    const btn=byId('panel-content').querySelector('[data-action="close"]');btn.textContent='Показать товары ('+filteredProducts().length+')';
  }
  if(el.dataset.pick!==undefined){
    const v=current(),i=Number(el.dataset.pick),r=recipesById.get(v.id);
    if(!r.items[i].choices.includes(el.value)||!available(el.value))return;
    v.picks[i]=el.value;const pos=modal.scrollTop;renderPanel();
    modal.querySelector('[data-pick="'+i+'"]').focus({preventScroll:true});modal.scrollTop=pos;
  }
});
byId('search').addEventListener('input',e=>{filters.query=e.target.value;renderProducts();});
window.addEventListener('storage',e=>{
  if(e.key!==key)return;
  state=readState();
  for(const v of stack.filter(s=>s.type==='recipe' && s.picks))v.picks=v.picks.map(id=>id && available(id)?id:'');
  refresh();
});
renderHome();
