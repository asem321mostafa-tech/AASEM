// بيانات منتجات تجريبية (غيرها حسب ما تحب)
const products = [
  { id:1, name:'أرز 5 كجم', price:180, img:'' },
  { id:2, name:'سكر 1 كجم', price:25, img:'' },
  { id:3, name:'زيت 1 لتر', price:60, img:'' },
  { id:4, name:'شاي 200 جم', price:40, img:'' },
  { id:5, name:'عدس 1 كجم', price:30, img:'' },
];

// عناصر DOM
const productsEl = document.getElementById('products');
const cartCountEl = document.getElementById('cart-count');
const cartBtn = document.getElementById('cart-btn');
const cartModal = document.getElementById('cart-modal');
const cartItemsEl = document.getElementById('cart-items');
const clearCartBtn = document.getElementById('clear-cart');
const closeCartBtn = document.getElementById('close-cart');
const checkoutBtn = document.getElementById('checkout');
const cartTotalEl = document.getElementById('cart-total');

// إدارة السلة في localStorage
function getCart(){
  return JSON.parse(localStorage.getItem('cart') || '[]');
}
function saveCart(cart){
  localStorage.setItem('cart', JSON.stringify(cart));
}
function updateCartCount(){
  const cart = getCart();
  const count = cart.reduce((s,i)=> s + i.qty, 0);
  cartCountEl.innerText = count;
}

// عرض المنتجات
function renderProducts(){
  productsEl.innerHTML = products.map(p=>`
    <article class="card">
      <img src="${p.img || 'https://via.placeholder.com/400x200?text=صورة'}" alt="${p.name}">
      <div>
        <h3>${p.name}</h3>
        <p class="price">${p.price} ج.م</p>
        <button class="add" data-id="${p.id}">أضف إلى السلة</button>
      </div>
    </article>
  `).join('');
}

// إضافة منتج للسلة
function addToCart(id){
  const cart = getCart();
  const item = cart.find(i=>i.id===id);
  if(item) item.qty += 1;
  else cart.push({id, qty:1});
  saveCart(cart);
  updateCartCount();
  renderCart();
}

// عرض محتوى السلة
function renderCart(){
  const cart = getCart();
  if(cart.length === 0){
    cartItemsEl.innerHTML = '<li>السلة فارغة</li>';
    cartTotalEl.innerText = 'الإجمالي: 0 ج.م';
    return;
  }
  let total = 0;
  cartItemsEl.innerHTML = cart.map(ci=>{
    const p = products.find(x=>x.id===ci.id);
    const sub = p.price * ci.qty;
    total += sub;
    return `<li data-id="${ci.id}">
      <div>${p.name} × ${ci.qty}</div>
      <div>
        <span>${sub} ج.م</span>
        <button class="inc" data-id="${ci.id}">+</button>
        <button class="dec" data-id="${ci.id}">−</button>
        <button class="rem" data-id="${ci.id}">حذف</button>
      </div>
    </li>`;
  }).join('');
  cartTotalEl.innerText = 'الإجمالي: ' + total + ' ج.م';
}

// أحداث (تفويض)
productsEl.addEventListener('click', e=>{
  const btn = e.target.closest('button.add');
  if(!btn) return;
  const id = Number(btn.dataset.id);
  addToCart(id);
});

cartItemsEl.addEventListener('click', e=>{
  const inc = e.target.closest('button.inc');
  const dec = e.target.closest('button.dec');
  const rem = e.target.closest('button.rem');
  const cart = getCart();

  if(inc){
    const id = Number(inc.dataset.id);
    const it = cart.find(i=>i.id===id);
    if(it){ it.qty += 1; saveCart(cart); renderCart(); updateCartCount(); }
  } else if(dec){
    const id = Number(dec.dataset.id);
    const it = cart.find(i=>i.id===id);
    if(it){
      it.qty -= 1;
      if(it.qty <= 0) {
        const idx = cart.findIndex(x=>x.id===id);
        cart.splice(idx,1);
      }
      saveCart(cart); renderCart(); updateCartCount();
    }
  } else if(rem){
    const id = Number(rem.dataset.id);
    const idx = cart.findIndex(x=>x.id===id);
    if(idx>=0){ cart.splice(idx,1); saveCart(cart); renderCart(); updateCartCount(); }
  }
});

// أزرار السلة
cartBtn.addEventListener('click', ()=> cartModal.classList.toggle('hidden'));
closeCartBtn.addEventListener('click', ()=> cartModal.classList.add('hidden'));
clearCartBtn.addEventListener('click', ()=>{
  saveCart([]); renderCart(); updateCartCount();
});
checkoutBtn.addEventListener('click', ()=>{
  alert('ميزة الدفع غير مفعلة في النسخة التجريبية.');
});

// تهيئة الصفحة
renderProducts();
updateCartCount();
renderCart();
